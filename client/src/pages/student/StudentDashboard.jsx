import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, PackageCheck, FileText, ArrowRight } from 'lucide-react';
import { itemService } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/StatCard';
import { ItemCard } from '../../components/ItemCard';
import { LoadingState, EmptyState } from '../../components/States';

export function StudentDashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    itemService.getAll().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const lostCount = items.filter((i) => i.type === 'lost' && i.status === 'open').length;
  const foundCount = items.filter((i) => i.type === 'found' && i.status === 'open').length;
  const claimedCount = items.filter((i) => i.status === 'claimed').length;
  const myCount = items.filter((i) => i.postedByReg === user?.regNo).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Overview of recent campus lost & found activity</p>
        </div>
        <div className="flex gap-2.5">
          <Link to="/student/report-lost" className="px-4 py-2 bg-amber-50 text-amber-800 border border-amber-200 rounded-xl text-sm font-semibold hover:bg-amber-100 transition-colors">
            Report Lost
          </Link>
          <Link to="/student/report-found" className="px-4 py-2 bg-blue-50 text-blue-800 border border-blue-200 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors">
            Report Found
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Lost" value={lostCount} subtext="Needs attention" icon={AlertCircle} accent="amber" />
        <StatCard label="Active Found" value={foundCount} subtext="Ready to claim" icon={CheckCircle2} accent="blue" />
        <StatCard label="Reunited" value={claimedCount} subtext="Verified returns" icon={PackageCheck} accent="emerald" />
        <StatCard label="My Reports" value={myCount} subtext="Submitted by you" icon={FileText} accent="navy" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Recent Campus Items</h2>
          <Link to="/student/browse" className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1">
            Browse all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.slice(0, 6).map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
