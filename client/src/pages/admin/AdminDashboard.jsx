import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Users, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { itemService, claimService, adminService } from '../../api/services';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/Badge';
import { LoadingState } from '../../components/States';

export function AdminDashboard() {
  const [stats, setStats] = useState({ items: 0, users: 0, pendingClaims: 0, reunited: 0 });
  const [recentClaims, setRecentClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([itemService.getAll(), adminService.getUsers(), claimService.getAll()]).then(
      ([items, users, claims]) => {
        setStats({
          items: items.length,
          users: users.length,
          pendingClaims: claims.filter((c) => c.status === 'pending').length,
          reunited: items.filter((i) => i.status === 'claimed').length,
        });
        setRecentClaims(claims.slice(0, 5));
        setLoading(false);
      }
    );
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">Campus-wide lost & found operations overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Reports" value={stats.items} subtext="Lost & Found" icon={Package} accent="navy" />
        <StatCard label="Registered Students" value={stats.users} subtext="Active accounts" icon={Users} accent="blue" />
        <StatCard label="Pending Claims" value={stats.pendingClaims} subtext="Awaiting review" icon={ClipboardCheck} accent="amber" />
        <StatCard label="Reunited Items" value={stats.reunited} subtext="Verified handovers" icon={CheckCircle2} accent="emerald" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Recent Claim Requests</h2>
          <Link to="/admin/claims" className="text-sm font-semibold text-blue-700 hover:underline">
            Manage all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-5">Item</th>
                <th className="py-3 px-5">Claimant</th>
                <th className="py-3 px-5">Date</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {recentClaims.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 px-5 font-semibold text-slate-900">{c.itemTitle}</td>
                  <td className="py-3 px-5 text-slate-600">{c.claimantName} ({c.claimantReg})</td>
                  <td className="py-3 px-5 text-slate-500">{c.date}</td>
                  <td className="py-3 px-5"><StatusBadge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
