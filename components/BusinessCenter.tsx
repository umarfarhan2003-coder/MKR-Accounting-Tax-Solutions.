
import React from 'react';

const BusinessCenter: React.FC = () => {
  const dummyLeads = [
    { id: 1, type: 'Property Buyer', value: 'High', details: 'Wants to buy Rs. 65M plot in DHA Phase 8. Status: Non-Filer.', date: '2 mins ago' },
    { id: 2, type: 'Corporate Lead', value: 'Medium', details: 'Salary Rs. 450k/month. Seeking tax planning for TY2026.', date: '15 mins ago' },
    { id: 3, type: 'Sales Tax', value: 'High', details: 'Business owner looking for GST registration in Karachi.', date: '1 hour ago' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Monetization Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm col-span-1 md:col-span-2">
          <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Estimated Monthly Revenue</h3>
          <p className="text-5xl font-black text-slate-900">Rs. 142,500</p>
          <div className="flex gap-4 mt-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
              <span className="text-xs font-bold text-slate-600">Leads Sold: 24</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              <span className="text-xs font-bold text-slate-600">Subscriptions: 12</span>
            </div>
          </div>
        </div>
        <div className="bg-emerald-600 p-6 rounded-3xl text-white">
          <h3 className="text-emerald-200 text-xs font-black uppercase tracking-widest mb-2">Lead Conversion</h3>
          <p className="text-4xl font-black">68%</p>
          <p className="text-[10px] mt-4 opacity-80 uppercase font-bold">Top performer: WhatsApp Bot</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl text-white">
          <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-2">Avg. Lead Price</h3>
          <p className="text-4xl font-black">Rs. 2,500</p>
          <p className="text-[10px] mt-4 opacity-80 uppercase font-bold">Based on DHA/Gulberg queries</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lead Inbox */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-900">Recent High-Value Leads</h2>
            <button className="text-xs font-bold text-emerald-600 hover:underline">Export to CSV</button>
          </div>
          <div className="space-y-4">
            {dummyLeads.map((lead) => (
              <div key={lead.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6 hover:border-emerald-200 transition-all group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  lead.value === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-black text-slate-800">{lead.type}</h4>
                    <span className="text-[10px] font-bold text-slate-400">{lead.date}</span>
                  </div>
                  <p className="text-sm text-slate-500">{lead.details}</p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-all bg-slate-900 text-white text-[10px] font-black px-4 py-2 rounded-lg">
                  SELL LEAD
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Monetization Strategies */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-slate-900">Earning Strategies</h2>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-6">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <h5 className="font-bold text-slate-800 text-sm mb-1">Chartered Accountancy Partners</h5>
              <p className="text-xs text-slate-500 leading-relaxed">Connect your WhatsApp bot to local CA firms and charge Rs. 1,000 per qualified lead.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl">
              <h5 className="font-bold text-slate-800 text-sm mb-1">Premium Notice Audit</h5>
              <p className="text-xs text-slate-500 leading-relaxed">Charge Rs. 500 for the AI to analyze FBR notices and provide a step-by-step resolution plan.</p>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
              <h5 className="font-bold text-emerald-800 text-sm mb-1">White-Label Subscription</h5>
              <p className="text-xs text-emerald-600 leading-relaxed">Sell this dashboard to tax firms for Rs. 15,000/month to manage their own clients.</p>
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative">
             <div className="relative z-10">
                <h4 className="text-emerald-400 font-black text-xs uppercase tracking-widest mb-2">Beta Feature</h4>
                <p className="font-bold mb-4">Auto-Filing Agent</p>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">We are training a sub-model to automate Nil-Return filing. This could be a Rs. 2,000 service.</p>
                <button className="w-full py-3 bg-emerald-600 rounded-xl text-xs font-black">GET EARLY ACCESS</button>
             </div>
             <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessCenter;
