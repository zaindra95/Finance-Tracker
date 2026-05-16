import { createContext, useState, useEffect } from 'react';

export const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const localData = localStorage.getItem('fintrax_transactions');
    // SEKARANG KOSONG TOTAL: Kalau localStorage kosong, kita return array kosong []
    return localData ? JSON.parse(localData) : [];
  });

  // Default periode ke bulan aktif sekarang ("2026-05")
  const [selectedPeriod, setSelectedPeriod] = useState('2026-05');

  useEffect(() => {
    localStorage.setItem('fintrax_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  // Pastikan data transaksi selalu berupa array sebelum di-filter agar tidak crash
  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  // 1. Filter berdasarkan periode tanggal
  const filteredByPeriod = safeTransactions.filter((tx) => {
    return tx.date && typeof tx.date === 'string' && tx.date.startsWith(selectedPeriod);
  });

  // 2. Hitung totalan dari data yang lolos filter periode
  const pemasukan = filteredByPeriod
    .filter((tx) => tx.type === 'pemasukan')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const pengeluaran = filteredByPeriod
    .filter((tx) => tx.type === 'pengeluaran')
    .reduce((acc, tx) => acc + tx.amount, 0);

    const updateTransaction = (id, updatedTx) => {
  setTransactions((prev) =>
    prev.map((tx) => (tx.id === id ? { ...tx, ...updatedTx } : tx))
  );
};

  const totalSaldo = pemasukan - pengeluaran;

  return (
    <FinanceContext.Provider value={{ 
      transactions: filteredByPeriod, 
      allTransactionsRaw: safeTransactions,
      addTransaction, 
      deleteTransaction, 
      totalSaldo, 
      pemasukan, 
      pengeluaran,
      selectedPeriod,
      setSelectedPeriod
    }}>
      {children}
    </FinanceContext.Provider>
  );
}