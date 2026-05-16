import { useContext } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { FinanceContext } from '../context/FinanceContext'; // <-- Import Context

export default function BalanceCard() {
  // Ambil data kalkulasi dari Context
  const { totalSaldo, pemasukan, pengeluaran } = useContext(FinanceContext);

  // Helper fungsi biar format angka jadi rupiah rapi (Rp 5.000.000)
  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-2xl flex flex-col gap-4">
      
      {/* Bagian Total Saldo */}
      <div>
        <div className="flex items-center gap-2 text-slate-400 mb-1">
          <Wallet className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-medium uppercase tracking-wider">Total Saldo</span>
        </div>
        <h2 className="text-3xl font-black text-white tracking-tight">
          {formatRupiah(totalSaldo)}
        </h2>
      </div>

      {/* Garis Pembatas Tipis */}
      <div className="h-[1px] w-full bg-white/10" />

      {/* Sub-Card: Pemasukan & Pengeluaran */}
      <div className="grid grid-cols-2 gap-4">
        {/* Pemasukan */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-slate-400 uppercase">Pemasukan</p>
            <p className="text-sm font-bold text-slate-200">
              {formatRupiah(pemasukan)}
            </p>
          </div>
        </div>

        {/* Pengeluaran */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-rose-500/10 rounded-xl border border-rose-500/20 text-rose-400">
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-slate-400 uppercase">Pengeluaran</p>
            <p className="text-sm font-bold text-slate-200">
              {formatRupiah(pengeluaran)}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}