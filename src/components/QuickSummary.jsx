import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export default function QuickSummary() {
  const { transactions, setTransactions } = useContext(FinanceContext);

  // 1. FILTER TRANSAKSI KHUSUS BULAN INI (Mei 2026)
  const currentMonthTransactions = (transactions || []).filter(tx => {
    if (!tx || !tx.date) return false;
    return tx.date.startsWith('2026-05');
  });

  const totalCount = currentMonthTransactions.length;

  // 2. HITUNG TOTAL PENGELUARAN BULAN INI
  const totalExpense = currentMonthTransactions
    .filter(tx => {
      const typeLower = tx.type?.toLowerCase();
      return typeLower === 'pengeluaran' || typeLower === 'keluar';
    })
    .reduce((sum, tx) => sum + Number(tx.amount || 0), 0);

  // 3. HITUNG RATA-RATA HARIAN (Berdasarkan tanggal hari ini: 16 Mei 2026)
  const currentDayInMonth = 16; 
  const dailyAverage = totalExpense > 0 ? Math.round(totalExpense / currentDayInMonth) : 0;

  // 4. FUNGSI PRESET TRANSAKSI CEPAT (QUICK ACTION)
  const handleQuickPreset = (name, amount, category) => {
    const newTx = {
      id: Date.now().toString(),
      name,
      amount: Number(amount),
      type: 'Pengeluaran',
      category,
      date: '2026-05-16' // Inject otomatis ke tanggal hari ini
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  return (
    <div className="w-full bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col gap-4 mt-4 backdrop-blur-md">
      
      {/* SECTION SUMMARY SINGKAT */}
      <div className="grid grid-cols-2 gap-3 border-b border-slate-800/60 pb-4">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Rerata Harian</span>
          <span className="text-sm font-semibold text-rose-400">
            Rp {dailyAverage.toLocaleString('id-ID')}
          </span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase">Bulan Ini</span>
          <span className="text-sm font-semibold text-slate-300">
            {totalCount} Transaksi
          </span>
        </div>
      </div>

      {/* SECTION SHORTCUT TRANSAKSI CEPAT */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">Shortcut Pengeluaran</span>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => handleQuickPreset('Beli Bensin', 50000, 'Transportasi')}
            className="flex flex-col items-start p-2.5 bg-slate-950/50 hover:bg-slate-800/50 border border-slate-800 rounded-xl transition text-left group"
          >
            <span className="text-xs font-medium text-slate-300 group-hover:text-emerald-400 transition">⚡ Bensin</span>
            <span className="text-[10px] text-slate-500 mt-0.5">Rp 50.000</span>
          </button>
          
          <button
            onClick={() => handleQuickPreset('Makan Siang', 35000, 'Makanan & Minuman')}
            className="flex flex-col items-start p-2.5 bg-slate-950/50 hover:bg-slate-800/50 border border-slate-800 rounded-xl transition text-left group"
          >
            <span className="text-xs font-medium text-slate-300 group-hover:text-emerald-400 transition">🍲 Makan</span>
            <span className="text-[10px] text-slate-500 mt-0.5">Rp 35.000</span>
          </button>
        </div>
      </div>

    </div>
  );
}