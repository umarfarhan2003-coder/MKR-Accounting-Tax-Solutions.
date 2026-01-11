
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import TaxCalculator from './components/TaxCalculator';
import WhatsAppIntegration from './components/WhatsAppIntegration';
import TaxCards from './components/TaxCards';
import BusinessCenter from './components/BusinessCenter';
import { ChatMessage, MessageRole } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [recentQueries, setRecentQueries] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('taxbot_messages');
    if (saved) {
      try {
        const messages: ChatMessage[] = JSON.parse(saved);
        const userQueries = messages
          .filter(m => m.role === MessageRole.USER)
          .slice(-2)
          .reverse();
        setRecentQueries(userQueries);
      } catch (e) {
        setRecentQueries([]);
      }
    }
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800">Verified Filers</h3>
                <p className="text-3xl font-black text-emerald-600">2,154</p>
                <p className="text-xs text-gray-500 mt-2">MKR Client Network</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800">AI Consultations</h3>
                <p className="text-3xl font-black text-blue-600">1,402</p>
                <p className="text-xs text-gray-500 mt-2">2026 Tax Queries</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800">Lead Valuations</h3>
                <p className="text-3xl font-black text-orange-600">Rs. 45k</p>
                <p className="text-xs text-gray-500 mt-2">Potential Business</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
                    MKR Professional Rates Card
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-white/10">
                      <span className="text-slate-400">Sale of Property (Filer)</span>
                      <span className="font-bold text-emerald-400">4.5%</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-white/10">
                      <span className="text-slate-400">Purchase (Non-Filer > 100M)</span>
                      <span className="font-bold text-red-400">18.5%</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-white/10">
                      <span className="text-slate-400">Dividend Tax (Filer)</span>
                      <span className="font-bold text-emerald-400">15.0%</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-slate-400 text-sm">Late Filer Penalty</span>
                      <span className="font-bold text-orange-400">Audit Req.</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('cards')}
                    className="w-full mt-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-all uppercase tracking-widest"
                  >
                    VIEW FULL AUDITED DATA
                  </button>
                </div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                  Client Intelligence
                </h3>
                {recentQueries.length > 0 ? (
                  <div className="space-y-4">
                    {recentQueries.map((q) => (
                      <div key={q.id} onClick={() => setActiveTab('chat')} className="p-4 bg-gray-50 rounded-2xl cursor-pointer hover:border-blue-200 border border-transparent transition-all">
                        <p className="text-sm font-medium text-gray-800 line-clamp-2">"{q.content}"</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[8px] bg-emerald-100 text-emerald-700 font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">New Business Opportunity</span>
                          <p className="text-[10px] text-gray-400">{new Date(q.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-400 text-sm italic">MKR AI is monitoring active queries.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl relative overflow-hidden">
               <div className="flex-1 relative z-10">
                 <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">Monetize Your WhatsApp Bot</h3>
                 <p className="text-emerald-100 opacity-90 leading-relaxed font-medium">
                   Empower MKR Solutions with automated lead capture. Identify high-value taxpayers through our proprietary AI engine. 
                 </p>
               </div>
               <button onClick={() => setActiveTab('business')} className="relative z-10 bg-white text-emerald-700 font-black px-10 py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg whitespace-nowrap">
                 VIEW BUSINESS HUB
               </button>
               <div className="absolute top-0 right-0 w-64 h-full bg-white/5 skew-x-12 transform translate-x-20"></div>
            </div>
          </div>
        );
      case 'chat':
        return <ChatWindow />;
      case 'calculator':
        return <TaxCalculator />;
      case 'cards':
        return <TaxCards />;
      case 'whatsapp':
        return <WhatsAppIntegration />;
      case 'business':
        return <BusinessCenter />;
      case 'docs':
        return (
          <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center animate-fadeIn">
             <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
             </div>
             <h2 className="text-2xl font-black mb-4">MKR Document Vault</h2>
             <p className="text-gray-500 mb-8 max-w-sm mx-auto">Upload FBR notices or DC rate certificates. MKR AI will analyze them against official 2025-26 benchmarks.</p>
             <button className="bg-slate-900 text-white font-black py-4 px-12 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all">UPLOAD FOR AUDIT</button>
          </div>
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 selection:bg-emerald-100 selection:text-emerald-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
        <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-slate-900 flex items-center justify-between px-6 z-50 border-b border-white/5 shadow-xl">
           <span className="text-white font-black text-lg tracking-tighter">MKR<span className="text-emerald-500">SOLUTIONS</span></span>
           <button onClick={() => setActiveTab('dashboard')} className="text-emerald-400 p-2">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
             </svg>
           </button>
        </div>
        <header className="mb-8 hidden md:block">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{activeTab.replace('-', ' ')}</h1>
              <p className="text-slate-400 text-sm mt-1 font-black uppercase tracking-widest">MKR ACCOUNTING & TAX SOLUTIONS • <span className="text-emerald-600">OFFICIAL PORTAL</span></p>
            </div>
            <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
              <div className="text-right px-2">
                <p className="text-sm font-black text-slate-900">Administrator</p>
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Master Instance Active</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500 shadow-lg shadow-emerald-500/20 flex items-center justify-center text-white font-black text-lg">M</div>
            </div>
          </div>
        </header>
        <div className="mt-4 pb-20 md:pb-0 max-w-[1400px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
