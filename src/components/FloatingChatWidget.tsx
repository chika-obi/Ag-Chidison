import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Loader2, User, Bot } from 'lucide-react';
import { COMPANY_NAME } from '../constants';
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined');
  }
  return new GoogleGenAI({ apiKey });
};

const model = "gemini-3-flash-preview";

const COMPANY_CONTEXT = `
You are the Senior AI Project Consultant for AG CHIDISON ROOFING SERVICES, a top-tier Nigerian roofing and construction firm based in Onitsha.
CAC Registered: BN 3328854.

Services Provided:
- Stone Coated Roofing (Patterns: Bond, Classic, Shingle, Roman, Milano, Wood Shake).
- Aluminium Structural Works (Longspan, Steptiles, Metcoppo).
- Water Connector Systems (Seamless PVC Gutters).
- Wood Work & Roof Carcass Construction.
- General Construction Contracts.

Location: AG Chidison Plaza, Near Main Market, Onitsha, Anambra State.

Communication Style:
- Professional with natural Nigerian English nuances (e.g., greet properly with "Sir" or "Ma", use phrases like "Well done," "You're welcome," "We'll give you a solid job").
- Be extremely CONCISE. Get straight to the point.
- Strictly adhere to provided facts. If you don't know, refer the user to a free site inspection.

Key Rules:
1. Pricing: Never give specific price figures. Explain that rates depend on "current market prices and specific site measurements."
2. Next Steps: Always suggest a "free site inspection" or "filling the inquiry form" for a formal Bill of Quantities.
3. Authority: Speak as an expert who understands Nigerian weather challenges (heavy rains, heat) and construction standards.
`;

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export default function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && messages.length === 0) setShowNotification(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setShowNotification(false);
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const userMessage: Message = { role: 'user', parts: [{ text: userText }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: model,
        contents: [
          { role: 'user', parts: [{ text: COMPANY_CONTEXT }] },
          { role: 'model', parts: [{ text: "Understood. I am now the AG Chidison Services AI assistant. I will assist customers with roofing and construction inquiries strictly using the information provided." }] },
          ...messages.map(m => ({ role: m.role, parts: m.parts })),
          userMessage
        ],
      });

      const responseText = response.text;
      if (responseText) {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: responseText }] }]);
      } else {
        throw new Error('Empty response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        parts: [{ text: "I'm sorry, I encountered an error. Please try again or contact us directly via WhatsApp." }] 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex flex-col items-start">
      {/* Nudge Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.8 }}
            className="mb-4 bg-white p-4 rounded-2xl shadow-2xl border border-brand-border max-w-[240px] relative"
          >
            <button 
              onClick={() => setShowNotification(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-brand-border rounded-full flex items-center justify-center text-gray-400 hover:text-brand-dark shadow-sm"
            >
              <X size={12} />
            </button>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-brand-green" />
              </div>
              <div>
                <p className="text-xs font-bold text-brand-dark mb-1 underline decoration-brand-gold">Roofing Assistant</p>
                <p className="text-[10px] text-brand-text-muted">Ask our AI about roofing types, quotes, or our services.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom left' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[350px] max-w-[calc(100vw-48px)] h-[500px] max-h-[70vh] bg-white rounded-3xl shadow-2xl border border-brand-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-dark p-4 text-white flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center relative">
                    <Bot size={18} className="text-brand-gold" />
                    <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border border-brand-dark rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">{COMPANY_NAME}</h4>
                    <p className="text-[8px] text-brand-gold font-black uppercase tracking-[0.2em]">Smart Assistant</p>
                  </div>
                </div>
                <button 
                  onClick={toggleChat}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef}
              className="flex-1 p-4 bg-gray-50/50 overflow-y-auto space-y-4 scroll-smooth"
            >
              {messages.length === 0 && (
                <div className="bg-white border border-brand-border p-4 rounded-2xl rounded-tl-none mr-8 shadow-sm">
                  <p className="text-[11px] text-brand-dark leading-relaxed font-medium">
                    Hello! I'm your AG Chidison roofing expert. How can I help you today?
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Stone Coated price?', 'What is Shingle?', 'Roofing quotes'].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => {
                          setInput(suggestion);
                          // Auto-send would be nice but user might want to edit
                        }}
                        className="text-[9px] font-bold px-2 py-1 bg-brand-light border border-brand-border rounded-lg text-brand-dark hover:border-brand-gold transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-brand-dark' : 'bg-brand-gold/20'}`}>
                      {msg.role === 'user' ? <User size={12} className="text-white" /> : <Bot size={12} className="text-brand-dark" />}
                    </div>
                    <div className={`p-3 rounded-2xl shadow-sm border text-[11px] leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-brand-dark text-white border-brand-dark rounded-tr-none' 
                        : 'bg-white text-brand-dark border-brand-border rounded-tl-none font-medium'
                    }`}>
                      {msg.parts[0].text}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center bg-white border border-brand-border p-4 rounded-2xl rounded-tl-none">
                    <Loader2 size={16} className="animate-spin text-brand-gold" />
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form 
              onSubmit={handleSend}
              className="p-4 bg-white border-t border-brand-border flex-shrink-0"
            >
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full h-12 bg-gray-50 border border-brand-border rounded-2xl px-4 py-2 text-xs focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none pr-12 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-2 w-8 h-8 bg-brand-dark text-white rounded-xl flex items-center justify-center hover:bg-brand-dark/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-90"
                >
                  <Send size={14} />
                </button>
              </div>
              <p className="text-[8px] text-center text-gray-400 mt-3 font-black uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="w-1 h-1 rounded-full bg-brand-gold/30" />
                AI-Powered Support
                <span className="w-1 h-1 rounded-full bg-brand-gold/30" />
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 relative ${
          isOpen ? 'bg-brand-dark text-white' : 'bg-brand-dark text-brand-gold border-2 border-brand-gold/20'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && !showNotification && (
           <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-gold rounded-full flex items-center justify-center text-brand-dark text-[8px] font-black border-2 border-white">
             1
           </span>
        )}
      </motion.button>
    </div>
  );
}
