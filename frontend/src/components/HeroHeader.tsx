import React, { useState } from 'react';
import { Search, Bell, User, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroHeader() {
  const [search, setSearch] = useState('');

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel px-6 py-4 flex items-center justify-between mb-8"
    >
      <div className="flex items-center space-x-3">
        <div className="bg-electric/20 p-2 rounded-lg">
          <Activity className="text-electric w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-electric to-neonPurple bg-clip-text text-transparent">
          StockSeer AI
        </h1>
      </div>

      <div className="flex-1 max-w-xl mx-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input 
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ticker (e.g. AAPL, TSLA)..."
          className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-all"
        />
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
          <span className="text-sm text-gray-300 font-medium">MARKET OPEN</span>
        </div>
        <div className="h-6 w-px bg-white/10"></div>
        <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-neonPurple rounded-full"></span>
        </button>
        <button className="flex items-center space-x-2 p-1 hover:bg-white/5 rounded-full transition-colors">
          <div className="bg-gradient-to-tr from-electric to-neonPurple p-0.5 rounded-full">
            <div className="bg-[#0A0E1A] p-1.5 rounded-full">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </button>
      </div>
    </motion.header>
  );
}
