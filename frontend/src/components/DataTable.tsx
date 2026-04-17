import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronDown, ChevronUp } from 'lucide-react';

const dummyTableData = Array.from({ length: 7 }).map((_, i) => ({
  date: `2026-04-${17 + i}`,
  predicted: (182 + Math.random() * 5).toFixed(2),
  lower: (179 + Math.random() * 3).toFixed(2),
  upper: (186 + Math.random() * 3).toFixed(2),
  signal: Math.random() > 0.5 ? 'BUY' : 'HOLD'
}));

export default function DataTable() {
  const [isOpen, setIsOpen] = useState(true);

  const exportCsv = () => {
    const headers = "Date,Predicted Price,Lower Bound,Upper Bound,Signal\n";
    const rows = dummyTableData.map(row => `${row.date},${row.predicted},${row.lower},${row.upper},${row.signal}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'predictions.csv';
    a.click();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel overflow-hidden"
    >
      <div 
        className="p-4 flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-lg font-bold text-white">Prediction Tabular Data</h2>
        <div className="flex items-center space-x-4">
          <button 
            className="flex items-center space-x-2 text-xs font-medium bg-white/5 px-3 py-1.5 rounded text-gray-300 hover:text-white hover:bg-white/10"
            onClick={(e) => { e.stopPropagation(); exportCsv(); }}
          >
            <Download className="w-4 h-4" />
            <span>CSV</span>
          </button>
          {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </div>
      </div>

      {isOpen && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#0A0E1A]/50 text-gray-400 border-y border-white/5 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Predicted Price</th>
                <th className="px-6 py-3 font-medium">Lower Bound (95%)</th>
                <th className="px-6 py-3 font-medium">Upper Bound (95%)</th>
                <th className="px-6 py-3 font-medium">Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {dummyTableData.map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-gray-300 font-mono">{row.date}</td>
                  <td className="px-6 py-4 font-bold text-white">${row.predicted}</td>
                  <td className="px-6 py-4 text-gray-500">${row.lower}</td>
                  <td className="px-6 py-4 text-gray-500">${row.upper}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${row.signal === 'BUY' ? 'bg-emerald/20 text-emerald' : 'bg-gray-500/20 text-gray-300'}`}>
                      {row.signal}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
