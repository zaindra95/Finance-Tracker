import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
// KITA IMPORT AREACHART UTK EMULASI LINE CHART DENGAN GLOWING GRADIENT ARSIRAN
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function TrendChart() {
  const { transactions } = useContext(FinanceContext);

  const monthNames = {
    '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', 
    '05': 'Mei', '06': 'Jun', '07': 'Jul', '08': 'Agu', 
    '09': 'Sep', '10': 'Okt', '11': 'Nov', '12': 'Des'
  };

  // Grouping data transaksi berdasarkan bulan (YYYY-MM)
  const trendDataMap = (transactions || []).reduce((acc, tx) => {
    if (!tx || !tx.date) return acc;
    const period = tx.date.slice(0, 7); // Mengambil format '2026-05'
    
    if (!acc[period]) {
      acc[period] = { pemasukan: 0, pengeluaran: 0 };
    }

    const amount = Number(tx.amount || 0);
    const typeLower = tx.type?.toLowerCase();

    if (typeLower === 'pemasukan' || typeLower === 'masuk') {
      acc[period].pemasukan += amount;
    } else if (typeLower === 'pengeluaran' || typeLower === 'keluar') {
      acc[period].pengeluaran += amount;
    }

    return acc;
  }, {});

  // Mapping ke format array Recharts
  const rawData = Object.keys(trendDataMap).map(period => {
    const [year, month] = period.split('-');
    return {
      period,
      name: `${monthNames[month] || month} ${year}`,
      Pemasukan: trendDataMap[period].pemasukan,
      Pengeluaran: trendDataMap[period].pengeluaran
    };
  });

  // Urutkan data berdasarkan urutan bulan/tahun kronologis
  const data = rawData.sort((a, b) => a.period.localeCompare(b.period));
  const isEmpty = data.length === 0;

  return (
    <div className="w-full bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col gap-2 md:col-span-2">
      
      {/* 1. GRADIENT FILLER UNTUK EMULASI GLOW NEON DI BAWAH GARIS TREN */}
      <svg className="absolute w-0 h-0">
        <defs>
          <linearGradient id="colorPemasukan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
          </linearGradient>
        </defs>
      </svg>

      <h3 className="text-lg font-semibold text-slate-200">Tren Pemasukan vs Pengeluaran</h3>
      
      {isEmpty ? (
        <p className="text-sm text-slate-500 text-center py-16 bg-slate-950/40 rounded-xl border border-slate-800/50 mt-2 italic">
          Belum ada data transaksi untuk melihat tren di periode ini, bro.
        </p>
      ) : (
        <div className="w-full h-72 mt-4 bg-slate-900">
          <ResponsiveContainer width="100%" height="100%">
            {/* 2. SWITCH TOTAL DARI BARCHART MENJADI AREACHART */}
            <AreaChart 
              data={data} 
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: '#334155' }}
              />
              
              <YAxis 
                stroke="#64748b" 
                fontSize={11}
                tickLine={false}
                axisLine={false}
                // Singkat nominal juta menjadi 'M' atau 'jt' biar Y-Axis gak makan space layout
                tickFormatter={(value) => value >= 1000000 ? `Rp ${(value / 1000000).toFixed(1)}M` : `Rp ${value.toLocaleString('id-ID')}`}
              />
              
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
                formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
              />
              
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', color: '#94a3b8' }} />
              
              {/* GARIS EMERALD UNTUK PEMASUKAN */}
              <Area 
                type="monotone" 
                dataKey="Pemasukan" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPemasukan)"
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
              
              {/* GARIS ROSE UNTUK PENGELUARAN (Pasti kelihatan jalurnya berkat visual koordinat dot) */}
              <Area 
                type="monotone" 
                dataKey="Pengeluaran" 
                stroke="#f43f5e" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPengeluaran)"
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}