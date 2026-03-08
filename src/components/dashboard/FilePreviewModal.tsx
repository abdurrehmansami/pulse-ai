import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, Download, CheckCircle2 } from 'lucide-react';
import { SalesData } from '../../lib/data-parser';
import { formatCurrency, cn } from '../../lib/utils';

interface FilePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  datasetName: string;
  data: SalesData[];
  onUse: () => void;
}

export function FilePreviewModal({ isOpen, onClose, datasetName, data, onUse }: FilePreviewModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-zinc-900/50 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{datasetName}</h3>
                  <p className="text-sm text-zinc-500">Previewing sample data structure</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-zinc-500 hover:text-white transition-colors rounded-xl hover:bg-white/5"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              <div className="rounded-2xl border border-white/5 bg-zinc-950/50 overflow-hidden">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/5">
                      <th className="px-6 py-4 font-bold text-zinc-400">Date</th>
                      <th className="px-6 py-4 font-bold text-zinc-400">Category</th>
                      <th className="px-6 py-4 font-bold text-zinc-400">Amount</th>
                      <th className="px-6 py-4 font-bold text-zinc-400">Type</th>
                      <th className="px-6 py-4 font-bold text-zinc-400">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {data.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-zinc-300 font-mono text-xs">{row.date}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 rounded-md bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
                            {row.category}
                          </span>
                        </td>
                        <td className={cn(
                          "px-6 py-4 font-bold",
                          row.type === 'income' ? "text-emerald-400" : "text-red-400"
                        )}>
                          {row.type === 'income' ? '+' : '-'}{formatCurrency(row.amount)}
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                            row.type === 'income' ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                          )}>
                            {row.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-zinc-500 italic truncate max-w-[200px]">{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/5 bg-zinc-900/50 flex items-center justify-end gap-4">
              <button 
                onClick={onClose}
                className="px-6 py-3 text-sm font-bold text-zinc-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  onUse();
                  onClose();
                }}
                className="px-8 py-3 bg-emerald-500 text-black font-bold rounded-2xl hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-5 h-5" />
                Use This Dataset
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
