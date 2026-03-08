import React from 'react';

export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/10 bg-zinc-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">© 2024 Pulse AI. Built for the future of business.</span>
        </div>
        <div className="flex items-center gap-6">
          <a 
            href="https://www.upwork.com/freelancers/~01cc11cb392eccbfeb" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors font-medium"
          >
            Hire me on Upwork
          </a>
          {/* <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Terms of Service</a> */}
        </div>
      </div>
    </footer>
  );
}
