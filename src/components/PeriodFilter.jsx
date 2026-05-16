import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { Calendar } from 'lucide-react';

export default function PeriodFilter() {
  const { selectedPeriod, setSelectedPeriod } = useContext(FinanceContext);

  // Daftar opsi bulan & tahun yang mau lo sediain di dashboard
  const periods = [
    { value: '2026-05', label: 'Mei 2026' },
    { value: '2026-04', label: 'April 2026' },
    { value: '2026-03', label: 'Maret 2026' },
    { value: '2026-02', label: 'Februari 2026' },
  ];

  return (
    <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-sm shadow-md">
      <Calendar className="w-4 h-4 text-emerald-400" />
      <select
        value={selectedPeriod}
        onChange={(e) => setSelectedPeriod(e.target.value)}
        className="bg-transparent text-slate-200 font-medium focus:outline-none pr-2 cursor-pointer"
      >
        {periods.map((p) => (
          <option key={p.value} value={p.value} className="bg-slate-900 text-slate-200">
            {p.label}
          </option>
        ))}
      </select>
    </div>
  );
}