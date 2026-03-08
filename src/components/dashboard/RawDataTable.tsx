import React from 'react';
import { SalesData } from '../../lib/data-parser';
import { formatCurrency, cn } from '../../lib/utils';
import { FileText, ArrowUpDown } from 'lucide-react';

interface RawDataTableProps {
  data: SalesData[];
}

export function RawDataTable({ data }: RawDataTableProps) {
  const [sortConfig, setSortConfig] = React.useState<{ key: keyof SalesData, direction: 'asc' | 'desc' } | null>(null);

  const sortedData = React.useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key: keyof SalesData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          Raw Business Data
        </h3>
        <span className="text-xs text-zinc-500 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/5">
          {data.length} Records Found
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/5 bg-zinc-900/50">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              {['date', 'category', 'amount', 'type', 'description'].map((key) => (
                <th 
                  key={key}
                  onClick={() => requestSort(key as keyof SalesData)}
                  className="px-6 py-4 font-bold text-zinc-400 cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                    <ArrowUpDown className="w-3 h-3 opacity-50" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {sortedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/5 transition-colors group">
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
                <td className="px-6 py-4 text-zinc-500 italic max-w-xs truncate">{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
