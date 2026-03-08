import React, { useEffect, useState, useRef } from 'react';
import { 
  TrendingUp, TrendingDown, AlertTriangle, Zap, ArrowUpRight, 
  ArrowDownRight, Activity, FileText, LayoutDashboard, Calendar,
  Filter, DollarSign, PieChart as PieChartIcon, ChevronRight, Sparkles
} from 'lucide-react';
import { SalesData } from '../../lib/data-parser';
import { getBusinessInsights, BusinessInsights } from '../../lib/ai-service';
import { formatCurrency, cn } from '../../lib/utils';
import { Charts } from './Charts';
import { RawDataTable } from './RawDataTable';
import { motion } from 'motion/react';

interface OverviewProps {
  data: SalesData[];
}

export function Overview({ data }: OverviewProps) {
  const [insights, setInsights] = useState<BusinessInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRawData, setShowRawData] = useState(false);
  const [chartView, setChartView] = useState<'line' | 'bar'>('line');
  const rawDataRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchInsights() {
      if (data.length === 0) return;
      setInsights(null);
      setLoading(true);
      try {
        const res = await getBusinessInsights(data);
        setInsights(res);
      } catch (err) {
        console.error('Failed to fetch insights:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchInsights();
  }, [data]);

  const totalIncome = data.filter(d => d.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = data.filter(d => d.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalIncome - totalExpense;
  const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

  const scrollToRawData = () => {
    setShowRawData(true);
    setTimeout(() => {
      rawDataRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">
            <LayoutDashboard className="w-4 h-4" />
            Executive Overview
          </div>
          <h2 className="text-4xl font-bold text-white tracking-tight">Business Intelligence</h2>
          <p className="text-zinc-500">Real-time analysis of your financial performance.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-zinc-900/50 border border-white/5 rounded-2xl flex items-center gap-2 text-sm text-zinc-400">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </div>
          <button className="p-2 bg-zinc-900/50 border border-white/5 rounded-2xl text-zinc-400 hover:text-white transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: totalIncome, icon: DollarSign, color: 'emerald', trend: '+12.5%' },
          { label: 'Total Expenses', value: totalExpense, icon: TrendingDown, color: 'red', trend: '+4.2%' },
          { label: 'Net Profit', value: netProfit, icon: TrendingUp, color: 'blue', trend: '+18.3%' },
          { label: 'Profit Margin', value: `${profitMargin.toFixed(1)}%`, icon: PieChartIcon, color: 'purple', trend: '+2.1%' },
        ].map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={stat.label}
            className="group relative p-6 rounded-[2rem] bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-all overflow-hidden"
          >
            <div className={cn(
              "absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity",
              stat.color === 'emerald' ? "bg-emerald-500" : 
              stat.color === 'red' ? "bg-red-500" : 
              stat.color === 'blue' ? "bg-blue-500" : "bg-purple-500"
            )} />
            
            <div className="relative flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg",
                  stat.color === 'emerald' ? "bg-emerald-500/10 text-emerald-400" : 
                  stat.color === 'red' ? "bg-red-500/10 text-red-400" : 
                  stat.color === 'blue' ? "bg-blue-500/10 text-blue-400" : "bg-purple-500/10 text-purple-400"
                )}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.trend}
                </div>
              </div>
              <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {typeof stat.value === 'number' ? formatCurrency(stat.value) : stat.value}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insights - Left Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/5 shadow-2xl relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 p-6">
              <Sparkles className="w-6 h-6 text-emerald-400/50" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              AI Executive Summary
            </h3>
            
            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
                <p className="text-zinc-500 text-sm">AI is analyzing your data...</p>
              </div>
            ) : insights ? (
              <div className="space-y-8">
                <p className="text-zinc-400 leading-relaxed text-sm italic">
                  "{insights.summary}"
                </p>
                
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Key Performance Indicators</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {insights.kpis.map((kpi, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-colors">
                        <span className="text-sm text-zinc-400">{kpi.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{kpi.value}</span>
                          {kpi.trend === 'up' ? <ArrowUpRight className="w-4 h-4 text-emerald-400" /> : <ArrowDownRight className="w-4 h-4 text-red-400" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/10 space-y-3">
                  <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest">
                    <AlertTriangle className="w-4 h-4" />
                    Critical Warning
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {insights.criticalWarning}
                  </p>
                  <button 
                    onClick={scrollToRawData}
                    className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 group"
                  >
                    Investigate Leak
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-zinc-500 text-sm">No insights available. Upload data to begin.</p>
              </div>
            )}
          </div>
        </div>

        {/* Charts - Right Column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-zinc-900/40 border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Financial Trends</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => setChartView('line')}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                    chartView === 'line' ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "bg-zinc-800 text-zinc-400 hover:text-white"
                  )}
                >
                  Line
                </button>
                <button 
                  onClick={() => setChartView('bar')}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                    chartView === 'bar' ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "bg-zinc-800 text-zinc-400 hover:text-white"
                  )}
                >
                  Bar
                </button>
              </div>
            </div>
            <div className="h-[350px]">
              <Charts data={data} type="performance" view={chartView} />
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-zinc-900/40 border border-white/5 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-8">Revenue Distribution</h3>
            <div className="h-[350px]">
              <Charts data={data} type="distribution" />
            </div>
          </div>
        </div>
      </div>

      {/* Raw Data Section */}
      <div ref={rawDataRef} className="pt-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-white/5">
              <FileText className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Transaction Ledger</h3>
          </div>
          <button 
            onClick={() => setShowRawData(!showRawData)}
            className="px-4 py-2 bg-zinc-900/50 border border-white/5 rounded-xl text-zinc-400 text-sm font-medium hover:text-white transition-all"
          >
            {showRawData ? 'Hide Ledger' : 'Show Ledger'}
          </button>
        </div>
        
        {showRawData && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl"
          >
            <RawDataTable data={data} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
