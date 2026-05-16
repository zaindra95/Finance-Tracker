import { useState, useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export default function TransactionForm() {
  const { addTransaction } = useContext(FinanceContext);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('pemasukan');
  
  // 1. SET DEFAULT KATEGORI KE "Gaji" ATAU "Makanan" BIAR GAK KOSONG
  const [category, setCategory] = useState('Gaji'); 
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState({ title: false, amount: false });
  const [isShaking, setIsShaking] = useState(false);

  // 2. DAFTAR KATEGORI UNTUK DROPDOWN
  const categories = [
    'Gaji',
    'Investasi',
    'Makanan & Minuman',
    'Transportasi',
    'Hiburan',
    'Belanja',
    'Tagihan & Utilitas',
    'Kesehatan',
    'Pendidikan',
    'Lainnya'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {
      title: !title.trim(),
      amount: !amount || Number(amount) <= 0
    };

    setErrors(newErrors);

    if (newErrors.title || newErrors.amount) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    addTransaction({
      title: title.trim(),
      amount: Number(amount),
      type,
      category, // Otomatis mengirim string kategori dari dropdown
      date
    });

    setTitle('');
    setAmount('');
    // Reset kategori ke default setelah sukses submit
    setCategory(type === 'pemasukan' ? 'Gaji' : 'Makanan & Minuman');
    setErrors({ title: false, amount: false });
  };

  return (
    <div className={`w-full bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col gap-4 ${isShaking ? 'animate-shake' : ''}`}>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 2;
        }
        /* Trick biar panah dropdown bawaan browser gak ngerusak aesthetic dark mode */
        select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1em;
        }
      `}</style>

      <h3 className="text-lg font-semibold text-slate-200">Tambah Transaksi</h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm">
        
        {/* NAMA TRANSAKSI */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 font-medium">Nama Transaksi</label>
          <input
            type="text"
            placeholder="Misal: Beli Kopi, Gaji Bulanan"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if(errors.title) setErrors(prev => ({ ...prev, title: false }));
            }}
            className={`w-full bg-slate-950 border ${errors.title ? 'border-rose-500' : 'border-slate-800 focus:border-emerald-500'} text-slate-200 px-4 py-2.5 rounded-xl focus:outline-none transition-all placeholder-slate-600`}
          />
          {errors.title && <span className="text-xs text-rose-400 font-medium pl-1">Nama transaksi wajib diisi ya, bro!</span>}
        </div>

        {/* NOMINAL */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 font-medium">Nominal (Rp)</label>
          <input
            type="number"
            placeholder="Misal: 50000"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if(errors.amount) setErrors(prev => ({ ...prev, amount: false }));
            }}
            className={`w-full bg-slate-950 border ${errors.amount ? 'border-rose-500' : 'border-slate-800 focus:border-emerald-500'} text-slate-200 px-4 py-2.5 rounded-xl focus:outline-none transition-all placeholder-slate-600`}
          />
          {errors.amount && <span className="text-xs text-rose-400 font-medium pl-1">Nominal harus valid, bro!</span>}
        </div>

        {/* JENIS */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 font-medium">Jenis</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setType('pemasukan');
                setCategory('Gaji'); // Auto switch ke kategori pemasukan
              }}
              className={`py-2 rounded-xl font-semibold border transition-all ${type === 'pemasukan' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-300'}`}
            >
              Pemasukan
            </button>
            <button
              type="button"
              onClick={() => {
                setType('pengeluaran');
                setCategory('Makanan & Minuman'); // Auto switch ke kategori pengeluaran
              }}
              className={`py-2 rounded-xl font-semibold border transition-all ${type === 'pengeluaran' ? 'bg-rose-500/10 border-rose-500 text-rose-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-300'}`}
            >
              Pengeluaran
            </button>
          </div>
        </div>

        {/* FIX KRESIAL: SEKARANG PAKAI DROPDOWN SELECT */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 font-medium">Kategori</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 text-slate-200 px-4 py-2.5 rounded-xl focus:outline-none transition-all cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* TANGGAL */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 font-medium">Tanggal</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 text-slate-200 px-4 py-2.5 rounded-xl focus:outline-none transition-all color-scheme-dark"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl mt-2 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all"
        >
          <span>➕</span> Simpan Transaksi
        </button>

      </form>
    </div>
  );
}