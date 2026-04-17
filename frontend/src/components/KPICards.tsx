import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Activity, ShieldCheck, Zap } from 'lucide-react';

const Card = ({ title, value, subtitle, icon: Icon, color, delay }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-5 relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}/10 rounded-full blur-2xl -mt-8 -mr-8 group-hover:bg-${color}/20 transition-all`}></div>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg bg-${color}/20 text-${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-center text-sm">
        <span className="text-emerald font-medium">+2.4%</span>
        <span className="text-gray-500 ml-2">{subtitle}</span>
      </div>
    </motion.div>
  );
};

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
      <Card title="Current Price" value="$182.52" subtitle="vs yesterday" icon={Activity} color="electric" delay={0.1} />
      <Card title="7-Day Target" value="$189.20" subtitle="predicted" icon={Target} color="neonPurple" delay={0.2} />
      <Card title="Expected Change" value="+3.66%" subtitle="7-day horizon" icon={TrendingUp} color="emerald" delay={0.3} />
      <Card title="Model Accuracy" value="94.2%" subtitle="RMSE 2.14" icon={Zap} color="electric" delay={0.4} />
      <Card title="Confidence" value="High" subtitle="95% Interval" icon={ShieldCheck} color="neonPurple" delay={0.5} />
    </div>
  );
}
