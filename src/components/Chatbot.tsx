import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, X, Send, Bot, Receipt, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

type ChatMode = 'health' | 'symptom_checker' | 'billing';
type Message = { role: 'user' | 'bot'; content: string };

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ChatMode>('health');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Added context
  const language = window.localStorage.getItem('preferred_language') || 'English';

  const [messages, setMessages] = useState<Record<ChatMode, Message[]>>({
    health: [{ role: 'bot', content: 'Hi! I am your AI Health Advisor. How can I help you regarding your health?' }],
    symptom_checker: [{ role: 'bot', content: 'I am the Symptom Checker AI. Please describe what you are feeling.' }],
    billing: [{ role: 'bot', content: 'Hello. I can help track your hospital bills and verify insurance coverages.' }],
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => ({ ...prev, [mode]: [...prev[mode], userMessage] }));
    setInput('');
    setIsTyping(true);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: mode, message: userMessage.content, language })
      });
      const data = await resp.json();
      
      setMessages(prev => ({
        ...prev,
        [mode]: [...prev[mode], { role: 'bot', content: data.reply || "I encountered an error connecting to my core brain." }]
      }));
    } catch (e) {
      setMessages(prev => ({
        ...prev,
        [mode]: [...prev[mode], { role: 'bot', content: "Network error occurred." }]
      }));
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 h-20 w-20 bg-slate-900 text-emerald-400 rounded-full shadow-2xl shadow-slate-900/30 flex items-center justify-center hover:bg-slate-800 transition-colors z-50 border-4 border-white group"
          >
            <Bot className="h-10 w-10 group-hover:scale-110 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[400px] bg-white rounded-[2rem] shadow-2xl shadow-slate-900/20 border border-slate-200 flex flex-col overflow-hidden z-50 font-sans h-[650px]"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 relative">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
                aria-label="Close Chat"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                   <Bot className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">
                    {mode === 'health' ? 'Health Advisor' : mode === 'symptom_checker' ? 'Symptom Checker' : 'Billing Assistant'}
                  </h2>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5"><Activity className="h-3 w-3" /> AI Online</span>
                </div>
              </div>

              {/* Mode Tabs */}
              <div className="flex bg-slate-800 p-1 rounded-2xl relative overflow-x-auto custom-scrollbar shadow-inner">
                 <button
                   onClick={() => setMode('health')}
                   className={cn("flex-1 text-[10px] font-black uppercase tracking-widest text-center py-3 px-2 rounded-xl z-10 transition-colors whitespace-nowrap", mode === 'health' ? "text-slate-900 bg-white shadow-sm" : "text-white hover:text-emerald-300")}
                 >
                   General AI
                 </button>
                 <button
                   onClick={() => setMode('symptom_checker')}
                   className={cn("flex-1 text-[10px] font-black uppercase tracking-widest text-center py-3 px-2 rounded-xl z-10 transition-colors whitespace-nowrap", mode === 'symptom_checker' ? "text-slate-900 bg-white shadow-sm" : "text-white hover:text-emerald-300")}
                 >
                   Symptoms
                 </button>
                 <button
                   onClick={() => setMode('billing')}
                   className={cn("flex-1 text-[10px] font-black uppercase tracking-widest text-center py-3 px-2 rounded-xl z-10 transition-colors whitespace-nowrap", mode === 'billing' ? "text-slate-900 bg-white shadow-sm" : "text-white hover:text-emerald-300")}
                 >
                   Billing
                 </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto px-6 py-6 pb-20 bg-slate-50 space-y-6">
              {messages[mode].map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={cn(
                    "max-w-[85%] rounded-3xl px-6 py-4 text-sm font-semibold leading-relaxed shadow-sm",
                    msg.role === 'bot' 
                      ? "bg-white border border-slate-100 text-slate-700 rounded-tl-none self-start" 
                      : "bg-emerald-600 text-white rounded-tr-none ml-auto"
                  )}
                >
                  {msg.content}
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white border border-slate-100 w-16 p-4 rounded-3xl rounded-tl-none flex items-center justify-center gap-1 shadow-sm">
                   <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s'}}></div>
                   <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s'}}></div>
                </motion.div>
              )}
            </div>

            {/* Input Form */}
            <div className="p-4 bg-white border-t border-slate-100 absolute bottom-0 left-0 right-0">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your query..."
                  className="w-full pl-6 pr-14 py-4 bg-slate-50 border-2 border-slate-200 rounded-full focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors text-sm font-bold text-slate-800"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 p-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-500 transition-colors disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
