import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Area } from 'recharts';

const dummyData = Array.from({ length: 30 }).map((_, i) => {
  const base = 150 + Math.sin(i / 3) * 20 + i;
  const isPrediction = i > 20;
  return {
    date: `Day ${i + 1}`,
    historical: isPrediction ? null : base,
    predicted: isPrediction ? base : null,
    upperBound: isPrediction ? base + 5 + i * 0.5 : null,
    lowerBound: isPrediction ? base - 5 - i * 0.5 : null,
  };
});

// Since recharts connectNulls can be tricky with Area, we cheat slightly for visual overlap
if (dummyData[20]) {
  dummyData[20].predicted = dummyData[20].historical;
  dummyData[20].upperBound = dummyData[20].historical;
  dummyData[20].lowerBound = dummyData[20].historical;
}

export default function MainChart() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-6 mb-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-electric to-emerald">
          AAPL Trajectory
        </h2>
        <div className="flex bg-[#0A0E1A]/50 p-1 rounded-lg border border-white/5 border-solid">
          {['1M', '3M', '6M', '1Y', 'PREDICTED'].map((filter) => (
            <button 
              key={filter} 
              className={`px-3 py-1 text-xs font-medium rounded-md ${filter === 'PREDICTED' ? 'bg-white/10 text-electric' : 'text-gray-400 hover:text-white'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={dummyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} />
            <YAxis domain={['auto', 'auto']} stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0A0E1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            {/* Confidence Interval Area */}
            <Area type="monotone" dataKey="upperBound" stroke="none" fill="url(#colorConfidence)" />
            <Area type="monotone" dataKey="lowerBound" stroke="none" fill="#0A0E1A" />
            
            {/* Historical Line */}
            <Line type="monotone" dataKey="historical" stroke="#10B981" strokeWidth={2} dot={false} connectNulls />
            
            {/* Prediction Line */}
            <Line type="monotone" dataKey="predicted" stroke="#00D4FF" strokeWidth={2} strokeDasharray="5 5" dot={false} connectNulls />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
