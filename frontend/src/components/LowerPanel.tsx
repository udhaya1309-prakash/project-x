import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Plus, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const WatchlistItem = ({ symbol, price, change, trend }: any) => (
  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
    <div className="flex items-center space-x-4">
      <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-emerald/20 text-emerald' : trend === 'down' ? 'bg-red-500/20 text-red-500' : 'bg-gray-500/20 text-gray-400'}`}>
        {trend === 'up' && <TrendingUp className="w-4 h-4" />}
        {trend === 'down' && <TrendingDown className="w-4 h-4" />}
        {trend === 'flat' && <Minus className="w-4 h-4" />}
      </div>
      <div>
        <h4 className="font-bold text-white">{symbol}</h4>
        <p className="text-xs text-gray-500">Live Price</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-bold font-mono">{price}</p>
      <p className={`text-xs ${trend === 'up' ? 'text-emerald' : trend === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
        {change}
      </p>
    </div>
  </div>
);

const ProgressBar = ({ label, value, color }: any) => (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-400">{label}</span>
      <span className="font-mono text-white">{value}</span>
    </div>
    <div className="w-full bg-[#0A0E1A] h-2 rounded-full overflow-hidden">
      <div className={`h-full bg-${color}`} style={{ width: value }}></div>
    </div>
  </div>
);

export default function LowerPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Left: Model Performance */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel p-6"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-white">Model Metrics</h2>
          <button className="flex items-center space-x-2 px-3 py-1.5 bg-electric/10 text-electric rounded-lg hover:bg-electric/20 transition-colors text-sm font-medium">
            <Settings className="w-4 h-4" />
            <span>Retrain Now</span>
          </button>
        </div>
        
        <div className="space-y-6">
          <ProgressBar label="R² Score (Test Set)" value="94.2%" color="emerald" />
          <ProgressBar label="MAPE (Error Rate)" value="3.14%" color="electric" />
          <ProgressBar label="LSTM Layer Memory Utilization" value="68%" color="neonPurple" />
          
          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/5 flex items-start space-x-4">
            <div className="bg-electric/20 p-2 rounded-full text-electric mt-1">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Last Trained: 2 hours ago</h4>
              <p className="text-xs text-gray-400">Epochs: 50 | Lookback: 60 Days | MC Params: Active</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right: Watchlist */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel p-6"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-white">Watchlist & Signals</h2>
          <button className="p-1.5 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col space-y-2">
          <WatchlistItem symbol="AAPL" price="$182.52" change="+2.4%" trend="up" />
          <WatchlistItem symbol="TSLA" price="$214.30" change="-1.2%" trend="down" />
          <WatchlistItem symbol="NVDA" price="$892.11" change="+5.7%" trend="up" />
          <WatchlistItem symbol="RELIANCE.NS" price="₹2984.50" change="0.0%" trend="flat" />
        </div>
      </motion.div>
    </div>
  );
}

const Zap = ({className}: any) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
