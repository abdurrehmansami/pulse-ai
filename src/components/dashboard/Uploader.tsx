import React, { useCallback, useState } from 'react';
import { Upload, FileText, X, AlertCircle, Download, FileSpreadsheet, Sparkles, Eye, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { parseFile, SalesData, SAMPLE_DATASETS, downloadSampleCSV } from '../../lib/data-parser';
import { FilePreviewModal } from './FilePreviewModal';
import { motion } from 'motion/react';

interface UploaderProps {
  onDataLoaded: (data: SalesData[]) => void;
}

export function Uploader({ onDataLoaded }: UploaderProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [previewDataset, setPreviewDataset] = useState<keyof typeof SAMPLE_DATASETS | null>(null);

  const handleFile = async (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!['csv', 'xlsx', 'xls'].includes(extension || '')) {
      setError('Please upload a valid CSV or Excel file.');
      return;
    }

    try {
      const data = await parseFile(file);
      onDataLoaded(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to parse file. Please check the file format.');
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest"
        >
          <Sparkles className="w-3 h-3" />
          Step 1: Feed the AI
        </motion.div>
        <h2 className="text-4xl font-bold text-white tracking-tight">Import Your Business Intelligence</h2>
        <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
          Upload your sales and expense data. Pulse AI supports standard CSV and Excel formats. 
          Don't have a file? Try one of our industry-specific samples below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Upload Zone */}
        <div className="lg:col-span-2 space-y-6">
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={cn(
              "relative group cursor-pointer border-2 border-dashed rounded-[2.5rem] p-16 flex flex-col items-center justify-center transition-all duration-500 h-[400px]",
              isDragging ? "border-emerald-500 bg-emerald-500/5 scale-[1.02]" : "border-white/10 bg-zinc-900/30 hover:border-white/20 hover:bg-zinc-900/50 shadow-2xl"
            )}
          >
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="w-24 h-24 bg-emerald-500/10 rounded-[2rem] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6 shadow-xl shadow-emerald-500/5">
              <FileSpreadsheet className="w-12 h-12 text-emerald-400" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-3">Drop your data here</h3>
            <p className="text-zinc-500 text-base text-center max-w-sm leading-relaxed">
              Drag and drop your <span className="text-zinc-300 font-medium">CSV, XLSX, or XLS</span> files. 
              We'll handle the rest.
            </p>
            
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-8 bg-white/10" />
              <span className="text-xs text-zinc-600 font-bold uppercase tracking-widest">or browse files</span>
              <span className="h-px w-8 bg-white/10" />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-between gap-3 text-red-400 text-sm"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                {error}
              </div>
              <button 
                onClick={() => setError(null)}
                className="p-1 hover:bg-red-500/20 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Sample Files Sidebar */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              Sample Datasets
            </h3>
          </div>
          
          <div className="space-y-4">
            {(Object.keys(SAMPLE_DATASETS) as Array<keyof typeof SAMPLE_DATASETS>).map((key) => (
              <motion.div
                key={key}
                whileHover={{ x: 4 }}
                className="group p-5 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewDataset(key);
                    }}
                    className="p-2 bg-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors"
                    title="Preview Data"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadSampleCSV(key);
                    }}
                    className="p-2 bg-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-colors"
                    title="Download CSV"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                
                <div onClick={() => onDataLoaded(SAMPLE_DATASETS[key].data)}>
                  <h4 className="text-white font-bold mb-1 group-hover:text-emerald-400 transition-colors">{SAMPLE_DATASETS[key].name}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed mb-4">{SAMPLE_DATASETS[key].description}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500/50" />
                    Verified Format
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-blue-500/5 border border-blue-500/10">
            <h4 className="text-white font-bold mb-3 flex items-center gap-2 text-sm">
              <AlertCircle className="w-4 h-4 text-blue-400" />
              Format Requirements
            </h4>
            <div className="space-y-2 text-xs text-zinc-500 leading-relaxed">
              <p>• Columns: <span className="text-zinc-400">date, amount, category, type</span></p>
              <p>• Type values: <span className="text-emerald-400/70">income</span> or <span className="text-red-400/70">expense</span></p>
              <p>• Max file size: <span className="text-zinc-400">10MB</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <FilePreviewModal 
        isOpen={!!previewDataset}
        onClose={() => setPreviewDataset(null)}
        datasetName={previewDataset ? SAMPLE_DATASETS[previewDataset].name : ''}
        data={previewDataset ? SAMPLE_DATASETS[previewDataset].data : []}
        onUse={() => previewDataset && onDataLoaded(SAMPLE_DATASETS[previewDataset].data)}
      />
    </div>
  );
}
