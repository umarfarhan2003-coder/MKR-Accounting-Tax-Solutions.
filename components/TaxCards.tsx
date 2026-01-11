
import React, { useState } from 'react';
import { HISTORICAL_TAX_DATA } from '../services/taxRateService';
import { TaxYear, PropertySlab } from '../types';

const TaxCards: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<TaxYear>('2025-26');
  const data = HISTORICAL_TAX_DATA[selectedYear];

  const getSlabValue = (slabs: PropertySlab[], amount: number) => {
    const slab = slabs.find(s => amount >= s.min && (s.max === null || amount <= s.max));
    return slab ? (slab.rate * 100).toFixed(1) + '%' : 'N/A';
  };

  const renderPropertyTable = (title: string, rates: { filer: PropertySlab[], lateFiler: PropertySlab[], nonFiler: PropertySlab[] }) => {
    const allThresholds = Array.from(new Set([
      ...rates.filer.map(s => s.min),
      ...rates.lateFiler.map(s => s.min),
      ...rates.nonFiler.map(s => s.min)
    ])).sort((a, b) => a - b);

    return (
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 mb-8 overflow-hidden relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
            {title}
          </h3>
          <span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">THRESHOLD MATRIX {selectedYear}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-4 font-bold text-slate-400 text-[10px] uppercase">Amount Bracket</th>
                <th className="py-4 font-bold text-emerald-600 text-[10px] uppercase text-center bg-emerald-50/30 rounded-t-xl">Filer</th>
                <th className="py-4 font-bold text-orange-600 text-[10px] uppercase text-center bg-orange-50/30 rounded-t-xl">Late Filer</th>
                <th className="py-4 font-bold text-red-600 text-[10px] uppercase text-center bg-red-50/30 rounded-t-xl">Non-Filer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {allThresholds.map((min, idx) => {
                const nextMin = allThresholds[idx + 1];
                const label = nextMin 
                  ? `Rs. ${(min/1000000).toFixed(0)}M — Rs. ${(nextMin/1000000).toFixed(0)}M` 
                  : `Above Rs. ${(min/1000000).toFixed(0)}M`;
                
                return (
                  <tr key={min} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-6 font-bold text-slate-700 text-sm">{label}</td>
                    <td className="py-6 text-xl font-black text-emerald-600 text-center bg-emerald-50/10">{getSlabValue(rates.filer, min + 1)}</td>
                    <td className="py-6 text-xl font-black text-orange-600 text-center bg-orange-50/10">{getSlabValue(rates.lateFiler, min + 1)}</td>
                    <td className="py-6 text-xl font-black text-red-600 text-center bg-red-50/10">{getSlabValue(rates.nonFiler, min + 1)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto px-4 md:px-0">
      {/* Year Selection Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Audit Rate Directory</h2>
          <p className="text-slate-500 text-sm font-medium">Finance Act Benchmarks & Historical Policy Context</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
          {(Object.keys(HISTORICAL_TAX_DATA) as TaxYear[]).map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-6 py-3 rounded-xl text-xs font-black tracking-widest uppercase transition-all ${
                selectedYear === yr 
                  ? 'bg-white text-emerald-600 shadow-md' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* NEW: Policy Highlights Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1">
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-2">Budget Context</p>
            <h3 className="text-3xl font-black tracking-tight mb-4">TY {selectedYear.split('-')[1]} Law Changes</h3>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Significant amendments introduced in the Finance Act for the {selectedYear} tax cycle. These changes directly impact the effective tax rates shown below.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.policyNotes?.map((note, i) => (
              <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group">
                <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-black text-[10px] shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  {i + 1}
                </div>
                <p className="text-[11px] font-bold text-slate-300 leading-normal">{note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      {renderPropertyTable("Seller Advance Tax (Sec 236C)", data.propertyRates.seller)}
      {renderPropertyTable("Buyer Advance Tax (Sec 236K)", data.propertyRates.buyer)}

      {/* Salary Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mt-8">
        <div className="bg-slate-900 p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold">Salaried Individuals (Sec 149)</h3>
            <p className="text-slate-400 text-xs mt-1">Progressive income tax brackets for Tax Year {selectedYear.split('-')[1]}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg uppercase font-black border border-emerald-500/30">Official Audited Copy</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-black tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-8 py-5">Annual Income Threshold (PKR)</th>
                <th className="px-8 py-5">Fixed Amount</th>
                <th className="px-8 py-5">Variable Rate (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.salarySlabs.map((slab, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6 font-bold text-slate-700">
                    <span className="text-slate-300 mr-4 font-mono">0{i+1}</span>
                    {slab.min.toLocaleString()} — {slab.max ? slab.max.toLocaleString() : 'No Limit'}
                  </td>
                  <td className="px-8 py-6 text-slate-500 font-mono">Rs. {slab.fixed.toLocaleString()}</td>
                  <td className="px-8 py-6 font-black text-emerald-600 text-lg group-hover:scale-105 transition-transform origin-left">
                    {slab.rate * 100}%
                    {slab.rate > 0 && <span className="text-[10px] font-black ml-2 text-slate-400 uppercase tracking-tighter">On Excess</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="p-8 bg-slate-900 rounded-[2rem] text-white mt-8 flex flex-col md:flex-row items-center gap-8 shadow-xl border border-white/5">
         <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-inner group">
            <svg className="w-10 h-10 text-emerald-400 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
         </div>
         <div className="flex-1">
           <h4 className="text-lg font-black uppercase tracking-tight mb-2">Audit Compliance Note</h4>
           <p className="text-xs text-slate-400 leading-relaxed font-medium">
             Calculations for property transactions are tied to the **FBR Valuation Table** (DC Rates). Tax liability is determined by the higher of the purchase value or the DC rate. For salary tax, the 9% surcharge introduced in budget 2025 is calculated on the net tax payable for income above 10M.
           </p>
         </div>
         <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-10 py-5 rounded-2xl transition-all shadow-lg text-[10px] uppercase tracking-[0.1em] whitespace-nowrap">
           Download PDF Table
         </button>
      </div>
    </div>
  );
};

export default TaxCards;