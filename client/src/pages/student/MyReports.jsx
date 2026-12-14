import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ExternalLink } from 'lucide-react';
import { itemService } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState, EmptyState } from '../../components/States';

export function MyReports() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    const all = await itemService.getAll();
    setItems(all.filter((i) => i.postedByReg === user?.regNo));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [user?.regNo]);

  const handleDelete = async (id) => {
    await itemService.remove(id);
    addToast('Report removed', 'info');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Reports</h1>
          <p className="text-sm text-slate-500 mt-0.5">Lost and found items you have submitted</p>
        </div>
        <Link to="/student/report-lost" className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800">
          + New Report
        </Link>
      </div>

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <EmptyState
          title="No reports yet"
          description="You haven't reported any lost or found items yet."
          action={
            <Link to="/student/report-lost" className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl">
              Report an Item
            </Link>
          }
        />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Item</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Location</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5">Date</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">{item.title}</td>
                    <td className="py-3.5 px-5 text-slate-600">{item.category}</td>
                    <td className="py-3.5 px-5 text-slate-600">{item.location}</td>
                    <td className="py-3.5 px-5"><StatusBadge type={item.type} status={item.status} /></td>
                    <td className="py-3.5 px-5 text-slate-500">{item.date}</td>
                    <td className="py-3.5 px-5 text-right space-x-2">
                      <Link to={`/student/items/${item.id}`} className="inline-flex p-1.5 text-slate-500 hover:text-blue-700 rounded-lg hover:bg-blue-50" title="View">
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(item.id)} className="inline-flex p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-red-50" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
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
