import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Shield, Zap, ArrowRight, BarChart3, PieChart, MessageSquare } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 overflow-hidden flex flex-col">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Pulse AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={scrollToFeatures} className="text-sm text-zinc-400 hover:text-white transition-colors">Features</button>
          <a href="https://www.upwork.com/freelancers/~01cc11cb392eccbfeb" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">Hire Me</a>
          <a href="mailto:abdurrehmansherazi190@gmail.com" className="text-sm text-zinc-400 hover:text-white transition-colors">Contact</a>
        </div>
        <button 
          onClick={onGetStarted}
          className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-zinc-200 transition-all shadow-lg shadow-white/5"
        >
          Get Started
        </button>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-8"
        >
          <Zap className="w-3 h-3" />
          <span>Powered by Advanced AI</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1]"
        >
          Your Business Data, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
            Intelligently Decoded.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed"
        >
          Upload your sales CSV or Excel and let Pulse AI uncover hidden profit leaks, 
          generate executive insights, and chat with your business like a senior consultant.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-black font-bold rounded-2xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
          >
            Launch Dashboard
            <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={scrollToFeatures}
            className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white font-bold rounded-2xl border border-white/10 hover:bg-zinc-800 transition-all"
          >
            Explore Features
          </button>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          id="features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full"
        >
          <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 text-left">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-white font-bold mb-2">Smart Analytics</h3>
            <p className="text-sm text-zinc-500">Automated charts and KPI tracking for your sales performance.</p>
          </div>
          <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 text-left">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-white font-bold mb-2">AI Consultant</h3>
            <p className="text-sm text-zinc-500">Ask questions about your business and get data-driven answers.</p>
          </div>
          <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 text-left">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-white font-bold mb-2">Secure & Private</h3>
            <p className="text-sm text-zinc-500">Your data is processed securely and never used for training.</p>
          </div>
        </motion.div>
      </main>

      <div className="mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8 opacity-40 grayscale">
            <span className="text-white font-bold tracking-widest text-sm">FORBES</span>
            <span className="text-white font-bold tracking-widest text-sm">TECHCRUNCH</span>
            <span className="text-white font-bold tracking-widest text-sm">WIRED</span>
          </div>
          <div className="text-zinc-500 text-sm">
            {/* Trusted by 2,000+ small business owners worldwide. */}
          </div>
        </div>
      </div>
    </div>
  );
}
