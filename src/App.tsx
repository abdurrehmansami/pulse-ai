import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Bell, Search, User, Sparkles, LogOut } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/landing/Hero';
import { Overview } from './components/dashboard/Overview';
import { Uploader } from './components/dashboard/Uploader';
import { AIConsultant } from './components/dashboard/AIConsultant';
import { SalesData } from './lib/data-parser';
import { cn } from './lib/utils';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [data, setData] = useState<SalesData[] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(2);

  // Auto-switch to overview if data is loaded
  useEffect(() => {
    if (data && activeTab === 'upload') {
      setActiveTab('overview');
    }
  }, [data]);

  const handleSignOut = () => {
    setData(null);
    setView('landing');
    setActiveTab('overview');
  };

  const filteredData = data ? data.filter(d => 
    d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.description.toLowerCase().includes(searchQuery.toLowerCase())
  ) : null;

  const renderDashboardContent = () => {
    if (!data) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <Uploader onDataLoaded={setData} />
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return <Overview data={filteredData || data} />;
      case 'upload':
        return <Uploader onDataLoaded={setData} />;
      case 'consultant':
        return <AIConsultant data={data} />;
      default:
        return <Overview data={data} />;
    }
  };

  if (view === 'landing') {
    return <Hero onGetStarted={() => setView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onSignOut={handleSignOut}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:pl-64 min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            {/* <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-zinc-500 text-sm w-80 focus-within:border-emerald-500/50 transition-all">
              <Search className="w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search categories or descriptions..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 w-full placeholder:text-zinc-600 text-white"
              />
            </div> */}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setNotifications(0)}
              className="relative p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-zinc-950" />
              )}
            </button>
            <div className="h-8 w-px bg-white/10 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none mb-1">Abdul Rehman</p>
                <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">Pro Plan</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 p-0.5">
                <div className="w-full h-full rounded-[10px] bg-zinc-900 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (data ? 'with-data' : 'no-data')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Breadcrumbs / Context */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white tracking-tight capitalize">
                    {activeTab}
                  </h1>
                  <p className="text-zinc-500 text-sm mt-1">
                    {activeTab === 'overview' && "Real-time performance metrics and AI insights."}
                    {activeTab === 'upload' && "Manage your business data sources."}
                    {activeTab === 'consultant' && "Personalized business advice powered by AI."}
                  </p>
                </div>
                {data && (
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">AI Analysis Active</span>
                    </div>
                  </div>
                )}
              </div>

              {renderDashboardContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}
