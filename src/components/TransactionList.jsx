import { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export default function TransactionList() {
  const { transactions, deleteTransaction, updateTransaction } = useContext(FinanceContext);
  
  // State untuk Filter Tipe (Semua/Masuk/Keluar)
  const [filterType, setFilterType] = useState('all');
  
  // State untuk Fitur Pencarian
  const [searchQuery, setSearchQuery] = useState('');

  // State untuk Fitur Edit
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('');

  // 1. Jalankan Fungsi Edit Pas Tombol Simpan Diklik
  const handleStartEdit = (tx) => {
    setEditingId(tx.id);
    setEditTitle(tx.title);
    setEditAmount(tx.amount);
    setEditCategory(tx.category);
  };

  const handleSaveEdit = (id) => {
    if (!editTitle || !editAmount) return;
    updateTransaction(id, {
      title: editTitle,
      amount: Number(editAmount),
      category: editCategory
    });
    setEditingId(null); // Tutup mode edit
  };

  // 2. Filter data berdasarkan Tab (Semua/Masuk/Keluar) DAN Search Query
  const filteredTransactions = transactions.filter((tx) => {
    // Cocokkan dengan Tab Filter
    const matchesType = 
      filterType === 'all' ? true :
      filterType === 'masuk' ? tx.type === 'pemasukan' : 
      tx.type === 'pengeluaran';

    // Cocokkan dengan Pencarian (Berdasarkan Judul ato Kategori)
    const matchesSearch = 
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesSearch;
  });

  return (
    <div className="w-full bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col gap-4">
      
      {/* BAGIAN ATAS: Judul & Navigasi Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h3 className="text-lg font-semibold text-slate-200">Riwayat</h3>
        
        <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button 
            onClick={() => setFilterType('all')} 
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${filterType === 'all' ? 'bg-slate-800 text-slate-100' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Semua
          </button>
          <button 
            onClick={() => setFilterType('masuk')} 
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${filterType === 'masuk' ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Masuk
          </button>
          <button 
            onClick={() => setFilterType('keluar')} 
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${filterType === 'keluar' ? 'bg-rose-500/10 text-rose-400' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Keluar
          </button>
        </div>
      </div>

      {/* BARU: INPUT PENCARIAN (Search Bar) */}
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Cari transaksi atau kategori..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 text-slate-200 pl-4 pr-10 py-2 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder-slate-600"
        />
        <span className="absolute right-3 top-2.5 text-slate-600 text-sm">🔍</span>
      </div>

      <hr className="border-slate-800" />

      {/* DAFTAR TRANSAKSI */}
      <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-1">
        {filteredTransactions.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-12">Tidak ada transaksi yang cocok.</p>
        ) : (
          filteredTransactions.map((tx) => (
            <div 
              key={tx.id} 
              className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col gap-2 hover:border-slate-700 transition-all"
            >
              {editingId === tx.id ? (
                /* === SELESAI JIKA LAGI MODE EDIT === */
                <div className="flex flex-col gap-2 text-xs">
                  <input 
                    type="text" 
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="bg-slate-900 border border-slate-700 p-2 rounded-lg text-slate-200"
                    placeholder="Nama Transaksi"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="number" 
                      value={editAmount} 
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="bg-slate-900 border border-slate-700 p-2 rounded-lg text-slate-200"
                      placeholder="Nominal"
                    />
                    <input 
                      type="text" 
                      value={editCategory} 
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="bg-slate-900 border border-slate-700 p-2 rounded-lg text-slate-200"
                      placeholder="Kategori"
                    />
                  </div>
                  <div className="flex justify-end gap-2 mt-1">
                    <button 
                      onClick={() => setEditingId(null)} 
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={() => handleSaveEdit(tx.id)} 
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium"
                    >
                      Simpan
                    </button>
                  </div>
                </div>
              ) : (
                /* === SELESAI JIKA MODE NORMAL === */
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl text-sm ${tx.type === 'pemasukan' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                      {tx.type === 'pemasukan' ? '↗' : '↘'}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200">{tx.title}</h4>
                      <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800 text-slate-400 uppercase tracking-wider">
                        {tx.category || 'Umum'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`text-sm font-semibold ${tx.type === 'pemasukan' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {tx.type === 'pemasukan' ? '+' : '-'} Rp {tx.amount.toLocaleString('id-ID')}
                    </span>
                    
                    {/* MENU AKSI: Tombol Edit & Hapus */}
                    <div className="flex gap-1">
                      <button 
                        onClick={() => handleStartEdit(tx)}
                        className="p-1.5 text-slate-500 hover:text-sky-400 hover:bg-sky-500/10 rounded-lg transition-all"
                        title="Edit Transaksi"
                      >
                        ✏️
                      </button>
                      <button 
                        onClick={() => deleteTransaction(tx.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                        title="Hapus Transaksi"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}