import React from 'react';
import HeroHeader from './components/HeroHeader';
import KPICards from './components/KPICards';
import MainChart from './components/MainChart';
import LowerPanel from './components/LowerPanel';
import DataTable from './components/DataTable';

function App() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <HeroHeader />
      <KPICards />
      <MainChart />
      <LowerPanel />
      <DataTable />
      
      <footer className="mt-12 text-center text-sm text-gray-500 pb-8">
         2026 StockSeer AI. LSTM Predictions generated with 95% Confidence Intervals via MC Dropout.
      </footer>
    </div>
  );
}

export default App;
