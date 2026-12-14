import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { claimService } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState, EmptyState } from '../../components/States';

export function ManageClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    setClaims(await claimService.getAll());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAction = async (id, status) => {
    await claimService.updateStatus(id, status);
    addToast(`Claim ${status}`, status === 'approved' ? 'success' : 'info');
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Claims</h1>
        <p className="text-sm text-slate-500 mt-0.5">Verify ownership proof before approving item handovers</p>
      </div>

      {loading ? (
        <LoadingState />
      ) : claims.length === 0 ? (
        <EmptyState title="No claims" description="No claim requests have been submitted yet." />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Item</th>
                  <th className="py-3.5 px-5">Claimant</th>
                  <th className="py-3.5 px-5">Ownership Proof</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {claims.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{c.itemTitle}</td>
                    <td className="py-3.5 px-5">
                      <p className="text-slate-900 font-medium">{c.claimantName}</p>
                      <p className="text-xs text-slate-500">{c.claimantReg} · {c.department}</p>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 max-w-xs">{c.proofDescription}</td>
                    <td className="py-3.5 px-5"><StatusBadge status={c.status} /></td>
                    <td className="py-3.5 px-5 text-right">
                      {c.status === 'pending' ? (
                        <div className="inline-flex gap-2">
                          <button
                            onClick={() => handleAction(c.id, 'approved')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleAction(c.id, 'rejected')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-xs font-semibold"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Resolved</span>
                      )}
                    </td>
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
