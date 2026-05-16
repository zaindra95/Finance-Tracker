import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

// MASTER DATA BUDGET PLAFON TETAP DIJAGA DI SINI
const CATEGORY_BUDGETS = {
  'Makanan & Minuman': 1500000,
  'Transportasi': 500000,
  'Hiburan': 1000000,
  'Belanja': 2000000,
  'Tagihan & Utilitas': 1200000,
  'Kesehatan': 800000,
  'Pendidikan': 1500000,
  'Lainnya': 500000
};

export default function AnalyticsChart() {
  const { transactions } = useContext(FinanceContext);

  // 1. Filter transaksi khusus tipe pengeluaran
  const expenseTransactions = (transactions || []).filter(tx => {
    if (!tx) return false;
    const typeLower = tx.type?.toLowerCase();
    return typeLower === 'pengeluaran' || typeLower === 'keluar';
  });
  
  // 2. Hitung akumulasi nominal per kategori
  const expenseByCategory = expenseTransactions.reduce((acc, tx) => {
    const cat = tx.category || 'Lainnya';
    acc[cat] = (acc[cat] || 0) + Number(tx.amount || 0);
    return acc;
  }, {});

  // 3. MAP DATA & FILTER SECARA KETAT (HANYA YANG SPENT > 0 YANG LOLOS)
  const activeBudgetData = Object.keys(CATEGORY_BUDGETS)
    .map(cat => {
      const totalSpent = expenseByCategory[cat] || 0;
      const budget = CATEGORY_BUDGETS[cat];
      const percentage = Math.min((totalSpent / budget) * 100, 100);

      return {
        category: cat,
        spent: totalSpent,
        budget,
        percentage
      };
    })
    .filter(item => item.spent > 0); // <-- Kuncinya di sini bro! Makanan, Hiburan, dll yang Rp 0 langsung ditendang!

  const hasActiveExpenses = activeBudgetData.length > 0;

  return (
    <div className="w-full bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-slate-200">Analisis Pengeluaran</h3>

      {/* JIKA BELUM ADA PENGELUARAN SAMA SEKALI */}
      {!hasActiveExpenses ? (
        <p className="text-sm text-slate-500 text-center py-12 bg-slate-950/40 rounded-xl border border-slate-800/50 italic">
          Belum ada aktivitas pengeluaran untuk dianalisis, bro.
        </p>
      ) : (
        <div className="flex flex-col gap-5 mt-2">
          
          {/* LIST PROGRESS BAR RINGKASAN BUDGET */}
          <div className="flex flex-col gap-4 border-t border-slate-800/60 pt-4">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider uppercase">Ringkasan Anggaran</h4>
            
            {activeBudgetData.map((item) => {
              const isOverBudget = item.percentage >= 85;
              const isZero = item.spent === 0;

              // Kondisi warna tetap kita amankan biar anti-jantungan kalau ada nilai 0 mampir
              let spentColorClass = 'text-emerald-400'; 
              if (isZero) {
                spentColorClass = 'text-slate-500 font-normal'; 
              } else if (isOverBudget) {
                spentColorClass = 'text-rose-400 font-bold'; 
              }

              return (
                <div key={item.category} className="flex flex-col gap-1.5 text-sm">
                  
                  {/* Label Kategori & Keterangan Nominal */}
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-300">{item.category}</span>
                    <span className="text-xs text-slate-400">
                      <span className={spentColorClass}>
                        Rp {item.spent.toLocaleString('id-ID')}
                      </span>{' '}
                      / Rp {item.budget.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isZero
                          ? 'bg-slate-800'
                          : isOverBudget 
                            ? 'bg-gradient-to-r from-rose-500 to-amber-500 shadow-[0_0_8px_rgba(244,63,94,0.3)]' 
                            : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                </div>
              );
            })}

          </div>

        </div>
      )}
    </div>
  );
}