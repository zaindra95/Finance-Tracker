import { useState } from 'react';
import BalanceCard from './components/BalanceCard';
import TrendChart from './components/TrendChart';
import ExpenseAnalysis from './components/AnalyticsChart';
import TransactionHistory from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
// IMPORT SEKARANG
import QuickSummary from './components/QuickSummary'; 

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#090d16] text-slate-100 overflow-hidden p-4 md:p-6 flex flex-col gap-6">
      
      {/* Tittle Dashboard */}
      <div>
        <h1 className="text-xl font-bold text-emerald-400 tracking-wide">Fintrax.</h1>
        <p className="text-[10px] text-slate-500">Personal Finance Analytics Dashboard</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start overflow-y-auto max-h-[calc(100vh-100px)] pr-1">
        
        {/* KOLOM KIRI: FORM + AREA KOSONG */}
        <div className="flex flex-col">
          <TransactionForm />
          {/* RENDER DI SINI UNTUK MENGISI RUANG KOSONG DI KIRI BAWAH */}
          <QuickSummary /> 
        </div>

        {/* KOLOM KANAN: UTAMA (BALANCE, CHART, ANALISIS) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <BalanceCard />
          <TrendChart />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <ExpenseAnalysis />
            <TransactionHistory />
          </div>
        </div>

      </div>
    </div>
  );
}