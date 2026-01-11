
import React, { useState } from 'react';
import { HISTORICAL_TAX_DATA } from '../services/taxRateService';
import { TaxYear, TaxpayerStatus, IncomeSource } from '../types';

const TaxCalculator: React.FC = () => {
  const [incomeSource, setIncomeSource] = useState<IncomeSource>('salary');
  const [taxYear, setTaxYear] = useState<TaxYear>('2025-26');
  const [compareYear, setCompareYear] = useState<TaxYear>('2024-25');
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [amount, setAmount] = useState<number>(0);
  const [status, setStatus] = useState<TaxpayerStatus>('filer');
  const [propertyRole, setPropertyRole] = useState<'seller' | 'buyer'>('seller');
  const [results, setResults] = useState<any[]>([]);

  const sources = [
    { id: 'salary', label: 'Salary', icon: '💼', sec: 'Sec 149' },
    { id: 'business', label: 'Business', icon: '🏪', sec: 'Normal Regime' },
    { id: 'rent', label: 'Rent', icon: '🏠', sec: 'Sec 155' },
    { id: 'agriculture', label: 'Agriculture', icon: '🚜', sec: 'Provincial' },
    { id: 'other', label: 'Other Sources', icon: '💰', sec: 'Sec 113' },
    { id: 'property_transfer', label: 'Transfer', icon: '📝', sec: 'Sec 236C/K' },
  ];

  const calculateForYear = (year: TaxYear) => {
    const data = HISTORICAL_TAX_DATA[year];
    const annualIncome = amount * (incomeSource === 'rent' || incomeSource === 'salary' ? 12 : 1);
    
    let slabs = data.salarySlabs;
    if (incomeSource === 'business' || incomeSource === 'other') slabs = data.nonSalariedSlabs;
    if (incomeSource === 'rent') slabs = data.rentSlabs;
    if (incomeSource === 'agriculture') slabs = data.agriSlabs;

    if (incomeSource !== 'property_transfer') {
      let tax = 0;
      const slabIndex = slabs.findIndex(s => annualIncome > s.min && (s.max === null || annualIncome <= s.max));
      const slab = slabs[slabIndex];
      
      if (slab) {
        tax = slab.fixed + (annualIncome - slab.min) * slab.rate;
      }

      // 9% Surcharge for high earners in latest year
      let surcharge = 0;
      if (year === '2025-26' && annualIncome > 10000000) {
        surcharge = tax * 0.09;
        tax += surcharge;
      }

      return {
        type: incomeSource,
        annualTax: tax,
        surcharge,
        monthlyTax: tax / 12,
        netMonthly: (annualIncome / 12) - (tax / 12),
        year: year,
        slabLabel: slab ? `${(slab.rate * 100).toFixed(0)}% Bracket` : 'Exempt'
      };
    } else {
      const roleData = propertyRole === 'seller' ? data.propertyRates.seller : data.propertyRates.buyer;
      const slabs = roleData[status];
      const slabIndex = slabs.findIndex(s => amount > s.min && (s.max === null || amount <= s.max));
      const slab = slabIndex !== -1 ? slabs[slabIndex] : slabs[0];
      const taxAmount = amount * slab.rate;

      return {
        type: 'property_transfer',
        taxAmount,
        rate: slab.rate * 100,
        role: propertyRole,
        status,
        year: year
      };
    }
  };

  const handleCalculate = () => {
    const mainResult = calculateForYear(taxYear);
    const calculatedResults = [mainResult];
    if (isComparing) calculatedResults.push(calculateForYear(compareYear));
    setResults(calculatedResults);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl relative overflow-hidden">
        {/* Source Selector Grid */}
        <div className="mb-12">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-6 text-center">Select Income Source for Audit</label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {sources.map(s => (
              <button
                key={s.id}
                onClick={() => { setIncomeSource(s.id as IncomeSource); setResults([]); }}
                className={`p-5 rounded-3xl flex flex-col items-center gap-3 transition-all border-2 ${
                  incomeSource === s.id 
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl shadow-emerald-100' 
                    : 'bg-slate-50 border-transparent text-slate-400 hover:bg-white hover:border-slate-100'
                }`}
              >
                <span className="text-2xl">{s.icon}</span>
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase tracking-tight">{s.label}</p>
                  <p className={`text-[8px] font-bold ${incomeSource === s.id ? 'text-emerald-200' : 'text-slate-300'}`}>{s.sec}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                {incomeSource === 'rent' ? 'Monthly Rental Income' : 
                 incomeSource === 'agriculture' ? 'Annual Crop/Land Revenue' :
                 incomeSource === 'salary' ? 'Monthly Gross Salary' : 'Annual Income / Transaction Value'}
              </label>
              <div className="relative group">
                 <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-200 group-focus-within:text-emerald-500 transition-colors">Rs.</span>
                 <input
                  type="number"
                  value={amount || ''}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border-b-4 border-slate-100 rounded-t-3xl py-10 pl-24 pr-8 text-5xl font-black focus:bg-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-100"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Audit Year</label>
                <select 
                  value={taxYear}
                  onChange={(e) => { setTaxYear(e.target.value as TaxYear); setResults([]); }}
                  className="w-full bg-white border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold text-slate-700 focus:border-emerald-500 outline-none transition-all appearance-none"
                >
                  {Object.keys(HISTORICAL_TAX_DATA).map(yr => <option key={yr} value={yr}>Tax Year {yr}</option>)}
                </select>
              </div>
              <div className="space-y-3 flex flex-col justify-end">
                <button 
                  onClick={() => { setIsComparing(!isComparing); setResults([]); }}
                  className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${isComparing ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}
                >
                  {isComparing ? '✓ Comparison Active' : '+ Compare with another year'}
                </button>
              </div>
            </div>
            
            {isComparing && (
               <div className="space-y-3 animate-fadeIn">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Comparison Target Year</label>
                <select 
                  value={compareYear}
                  onChange={(e) => { setCompareYear(e.target.value as TaxYear); setResults([]); }}
                  className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-2xl py-4 px-6 font-bold text-emerald-900 focus:border-emerald-500 outline-none transition-all appearance-none"
                >
                  {Object.keys(HISTORICAL_TAX_DATA).filter(yr => yr !== taxYear).map(yr => <option key={yr} value={yr}>Tax Year {yr}</option>)}
                </select>
              </div>
            )}
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between">
            <div className="space-y-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Taxpayer Status</p>
                <div className="flex gap-2 mt-3">
                  {(['filer', 'nonFiler'] as TaxpayerStatus[]).map(s => (
                    <button 
                      key={s}
                      onClick={() => { setStatus(s); setResults([]); }}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${status === s ? 'bg-white text-slate-900' : 'bg-white/5 text-white/40 hover:text-white'}`}
                    >
                      {s === 'filer' ? 'Active Filer' : 'Non-Filer'}
                    </button>
                  ))}
                </div>
              </div>
              
              {incomeSource === 'property_transfer' && (
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Transaction Role</p>
                  <div className="flex gap-2 mt-3">
                    {['seller', 'buyer'].map(r => (
                      <button 
                        key={r}
                        onClick={() => { setPropertyRole(r as any); setResults([]); }}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${propertyRole === r ? 'bg-white text-slate-900' : 'bg-white/5 text-white/40 hover:text-white'}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleCalculate}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-black py-6 rounded-2xl shadow-xl shadow-emerald-500/20 transition-all transform active:scale-95 uppercase tracking-widest text-xs mt-8"
            >
              Run Audit Calculation
            </button>
          </div>
        </div>
      </div>

      {results.length > 0 && (
        <div className={`grid gap-8 ${isComparing ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} animate-fadeIn`}>
          {results.map((res, idx) => (
            <div key={idx} className={`bg-white rounded-[3rem] p-10 border-2 ${idx === 0 ? 'border-slate-900' : 'border-emerald-500'} shadow-2xl relative`}>
              <div className="flex justify-between items-start mb-10">
                <span className={`text-[10px] font-black uppercase px-4 py-2 rounded-xl text-white ${idx === 0 ? 'bg-slate-900' : 'bg-emerald-500'}`}>
                  TY {res.year}
                </span>
                {idx === 0 && isComparing && results[1] && (
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Policy Impact</p>
                    <span className={`text-xs font-black px-3 py-1 rounded-lg ${
                      (res.annualTax || res.taxAmount) > (results[1].annualTax || results[1].taxAmount) ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {((res.annualTax || res.taxAmount) - (results[1].annualTax || results[1].taxAmount)).toLocaleString(undefined, { signDisplay: 'always' })} Total Variance
                    </span>
                  </div>
                )}
              </div>

              {res.type === 'property_transfer' ? (
                <div className="space-y-6">
                  <div className="p-8 bg-slate-900 rounded-[2rem] text-white">
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-1">Effective Withholding Rate: {res.rate}%</p>
                    <p className="text-5xl font-black">Rs. {res.taxAmount.toLocaleString()}</p>
                    <p className="text-[10px] font-black text-emerald-400 uppercase mt-4">Required Advance Tax Payment</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 relative overflow-hidden group">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Calculated Annual Tax</p>
                      <p className="text-5xl font-black text-slate-900">Rs. {res.annualTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-1 rounded uppercase tracking-widest">{res.slabLabel}</span>
                        {res.surcharge > 0 && <span className="text-[9px] font-black bg-red-100 text-red-600 px-2 py-1 rounded uppercase tracking-widest">9% Surcharge Incl.</span>}
                      </div>
                    </div>
                    <div className="p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100">
                      <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Effective Monthly Deduction</p>
                      <p className="text-4xl font-black text-emerald-700">Rs. {res.monthlyTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaxCalculator;