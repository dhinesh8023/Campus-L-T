import { useEffect, useState } from 'react';
import { claimService } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState, EmptyState } from '../../components/States';

export function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    claimService.getAll().then((all) => {
      setClaims(all.filter((c) => c.claimantReg === user?.regNo));
      setLoading(false);
    });
  }, [user?.regNo]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Claims</h1>
        <p className="text-sm text-slate-500 mt-0.5">Track verification status of your submitted claims</p>
      </div>

      {loading ? (
        <LoadingState />
      ) : claims.length === 0 ? (
        <EmptyState
          title="No claims submitted"
          description="When you claim a found item, its verification status will appear here."
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Item</th>
                  <th className="py-3.5 px-5">Proof Submitted</th>
                  <th className="py-3.5 px-5">Date</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {claims.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{c.itemTitle}</td>
                    <td className="py-3.5 px-5 text-slate-600 max-w-md truncate">{c.proofDescription}</td>
                    <td className="py-3.5 px-5 text-slate-500">{c.date}</td>
                    <td className="py-3.5 px-5"><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
