import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Trash2, MessageSquare, Info, ShieldCheck } from 'lucide-react';
import { SalesData } from '../../lib/data-parser';
import { chatWithData } from '../../lib/ai-service';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIConsultantProps {
  data: SalesData[];
}

export function AIConsultant({ data }: AIConsultantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your Pulse AI Consultant. I've analyzed your data and I'm ready to help you optimize your business. What would you like to know?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await chatWithData(data, userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error while processing your request. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-12rem)] animate-in fade-in slide-in-from-right-4 duration-1000">
      {/* Sidebar Info */}
      <div className="lg:w-80 space-y-6 flex-shrink-0">
        <div className="p-6 rounded-[2rem] bg-zinc-900/40 border border-white/5 space-y-6">
          <div className="flex items-center gap-3 text-emerald-400">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white">AI Consultant</h3>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Suggested Queries</h4>
            <div className="space-y-2">
              {[
                "What are my top 3 expenses?",
                "How can I increase profit?",
                "Summarize my cash flow",
                "Identify any unusual trends"
              ].map((query) => (
                <button
                  key={query}
                  onClick={() => setInput(query)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              Privacy Guaranteed
            </div>
            <p className="text-[10px] text-zinc-600 leading-relaxed">
              Your conversation is processed securely. Pulse AI only uses the data you've uploaded for this session.
            </p>
          </div>
        </div>

        <button 
          onClick={() => setMessages([messages[0]])}
          className="w-full p-4 rounded-2xl bg-zinc-900/20 border border-white/5 text-zinc-500 hover:text-red-400 hover:border-red-500/20 transition-all flex items-center justify-center gap-2 text-sm font-bold"
        >
          <Trash2 className="w-4 h-4" />
          Clear Conversation
        </button>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col bg-zinc-900/20 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
        
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 custom-scrollbar">
          <AnimatePresence initial={false}>
            {messages.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  message.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg",
                  message.role === 'assistant' ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400"
                )}>
                  {message.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                <div className={cn(
                  "p-5 rounded-[1.5rem] text-sm leading-relaxed shadow-sm",
                  message.role === 'assistant' 
                    ? "bg-zinc-800/80 text-zinc-200 rounded-tl-none border border-white/5" 
                    : "bg-emerald-500 text-black font-medium rounded-tr-none"
                )}>
                  {message.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-black flex items-center justify-center animate-pulse">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-5 rounded-[1.5rem] rounded-tl-none bg-zinc-800/80 border border-white/5 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                <span className="text-xs text-zinc-500 font-medium">Consultant is thinking...</span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-zinc-900/50 border-t border-white/5 backdrop-blur-md relative z-10">
          <div className="relative flex items-center gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about profit leaks, trends, or specific categories..."
              className="flex-1 bg-zinc-950 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-all shadow-inner"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="p-4 bg-emerald-500 text-black rounded-2xl hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-500/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-[10px] text-zinc-600 text-center mt-4 flex items-center justify-center gap-1">
            <Info className="w-3 h-3" />
            Pulse AI can make mistakes. Verify important financial data.
          </p>
        </div>
      </div>
    </div>
  );
}
