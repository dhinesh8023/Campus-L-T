import { Download } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function ReportsAnalytics() {
  const { addToast } = useToast();

  const categoryBreakdown = [
    { name: 'Electronics', count: 14, pct: 78 },
    { name: 'Bags & Wallets', count: 11, pct: 62 },
    { name: 'ID / Cards', count: 9, pct: 50 },
    { name: 'Stationery & Books', count: 8, pct: 44 },
    { name: 'Keys', count: 6, pct: 33 },
  ];

  const handleExport = () => {
    addToast('Analytics CSV exported (mock)', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
          <p className="text-sm text-slate-500 mt-0.5">Recovery trends and category distribution</p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="font-bold text-slate-900 mb-4">Top Reported Categories</h2>
          <div className="space-y-4">
            {categoryBreakdown.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-700">{c.name}</span>
                  <span className="font-semibold text-slate-900">{c.count} items</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-slate-900 mb-2">Monthly Recovery Summary</h2>
            <p className="text-sm text-slate-500">December 2026 performance metrics</p>
          </div>
          <div className="grid grid-cols-2 gap-4 my-6">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs font-semibold uppercase text-slate-500">Recovery Rate</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-1">76.4%</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs font-semibold uppercase text-slate-500">Avg Resolution</p>
              <p className="text-3xl font-extrabold text-blue-700 mt-1">18 hrs</p>
            </div>
          </div>
          <p className="text-xs text-slate-400">Live PostgreSQL aggregations will power this view in Phase 3.</p>
        </div>
      </div>
    </div>
  );
}
