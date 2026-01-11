
import React, { useState, useRef, useEffect } from 'react';
import { taxBotService } from '../services/geminiService';

interface Message {
  id: string;
  sender: 'customer' | 'bot';
  text: string;
  timestamp: Date;
}

const WhatsAppIntegration: React.FC = () => {
  const [phone, setPhone] = useState('+92 348 9901508');
  const [isConnected, setIsConnected] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Salam! This is the MKR Accounting & Tax Solutions automated assistant. How can I help with your tax queries today?',
      timestamp: new Date()
    }
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isThinking) return;

    const customerMsg: Message = {
      id: Date.now().toString(),
      sender: 'customer',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, customerMsg]);
    setInputText('');
    setIsThinking(true);

    // Call Gemini with WhatsApp-specific context
    const history = messages.map(m => ({ role: m.sender === 'bot' ? 'bot' : 'user', content: m.text }));
    const response = await taxBotService.queryTaxBot(
      `[WHATSAPP QUERY]: ${inputText}`, 
      history.slice(-5)
    );

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: response,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsThinking(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Configuration */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-100">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.628 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">WhatsApp Business Bridge</h2>
                <p className="text-sm font-bold text-emerald-600">Active Node: {phone}</p>
              </div>
            </div>

            <p className="text-slate-500 leading-relaxed font-medium">
              Integrate your official MKR WhatsApp number with our AI engine. This allows the bot to capture leads and answer complex taxation questions 24/7.
            </p>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Webhook Endpoint URL (Production)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={`https://api.mkr-solutions.pk/webhook/whatsapp/${phone.replace('+', '')}`}
                  className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 font-mono text-xs text-slate-600 outline-none"
                />
                <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all">Copy</button>
              </div>
              <p className="text-[9px] text-slate-400 mt-3 font-bold">Point your Twilio or Meta WhatsApp Webhook here to start receiving live client queries.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">Response Latency</p>
                <p className="text-2xl font-black text-emerald-700">~1.4s</p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                <p className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-1">Messages Today</p>
                <p className="text-2xl font-black text-blue-700">142</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
             <div className="relative z-10 space-y-6">
                <h3 className="text-lg font-black uppercase tracking-widest text-emerald-400">Production Audit Logs</h3>
                <div className="space-y-3">
                  {[
                    { time: '14:02', user: '+92 300 1234xxx', event: 'Query: Salary Tax TY26', status: 'Delivered' },
                    { time: '13:45', user: '+92 321 9876xxx', event: 'Query: Sec 236K Property', status: 'Delivered' },
                    { time: '13:20', user: '+92 333 4445xxx', event: 'Lead Captured: High-Value Buyer', status: 'Alert Sent' },
                  ].map((log, i) => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0 text-xs font-medium">
                      <span className="text-slate-500 font-mono">{log.time}</span>
                      <span className="text-emerald-500 w-28">{log.user}</span>
                      <span className="flex-1 text-slate-300">{log.event}</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded uppercase font-black">{log.status}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                  View Full Transaction History
                </button>
             </div>
             <div className="absolute top-0 right-0 w-64 h-full bg-emerald-500/5 -skew-x-12 translate-x-32"></div>
          </div>
        </div>

        {/* Right Side: Mockup Phone Simulation */}
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Live AI Simulation Tool</p>
          <div className="w-full max-w-[340px] bg-gray-100 rounded-[3.5rem] border-8 border-slate-900 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col h-[650px]">
            {/* Phone Status Bar */}
            <div className="bg-emerald-800 pt-8 pb-4 px-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-black text-sm shadow-inner shrink-0">M</div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-black truncate">MKR Solutions Bot</p>
                <p className="text-[8px] text-emerald-300 font-black uppercase tracking-widest">Always Active</p>
              </div>
              <div className="flex gap-3 text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 2V3z" /></svg>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
              </div>
            </div>

            {/* Chat Area */}
            <div 
              ref={scrollRef}
              className="flex-1 bg-[#e5ddd5] p-4 overflow-y-auto space-y-3 bg-[url('https://w0.peakpx.com/wallpaper/580/630/wallpaper-wa-whatsapp-background-dark-pattern.jpg')] bg-cover"
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-[11px] shadow-sm relative ${
                    msg.sender === 'bot' 
                      ? 'bg-white rounded-tl-none font-bold text-slate-800' 
                      : 'bg-[#dcf8c6] rounded-tr-none font-medium text-slate-800 border border-emerald-100'
                  }`}>
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <p className="text-[7px] text-right mt-1 opacity-50 uppercase font-black">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    {/* Tiny triangle for speech bubble effect */}
                    <div className={`absolute top-0 w-3 h-3 ${msg.sender === 'bot' ? '-left-2 bg-white' : '-right-2 bg-[#dcf8c6]'}`} style={{ clipPath: 'polygon(0% 0%, 100% 0%, 0% 100%)' }}></div>
                  </div>
                </div>
              ))}
              {isThinking && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="bg-[#f0f2f5] p-3 flex gap-2 items-center border-t border-slate-200">
              <div className="bg-white rounded-full flex-1 flex items-center px-4 py-2 gap-3 shadow-sm border border-slate-200">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Test customer query..."
                  className="bg-transparent border-none outline-none flex-1 text-xs font-medium text-slate-700 placeholder:text-slate-400"
                />
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
              </div>
              <button 
                onClick={handleSendMessage}
                disabled={isThinking || !inputText.trim()}
                className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-200 active:scale-90 transition-all disabled:opacity-50"
              >
                <svg className="w-5 h-5 translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            
            {/* Phone Home Indicator */}
            <div className="bg-white h-6 flex items-center justify-center">
               <div className="w-24 h-1 bg-slate-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppIntegration;
