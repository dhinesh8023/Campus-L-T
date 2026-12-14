import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { itemService } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState, EmptyState } from '../../components/States';

export function ManageItems({ type = 'lost' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    setItems(await itemService.getAll({ type }));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [type]);

  const handleDelete = async (id) => {
    await itemService.remove(id);
    addToast('Item removed from portal', 'info');
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 capitalize">Manage {type} Items</h1>
        <p className="text-sm text-slate-500 mt-0.5">Review and moderate {type} item reports</p>
      </div>

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <EmptyState title={`No ${type} items`} description="There are currently no items in this category." />
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Item</th>
                  <th className="py-3.5 px-5">Posted By</th>
                  <th className="py-3.5 px-5">Location</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5">Date</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600">{item.postedBy} ({item.postedByReg})</td>
                    <td className="py-3.5 px-5 text-slate-600">{item.location}</td>
                    <td className="py-3.5 px-5"><StatusBadge type={item.type} status={item.status} /></td>
                    <td className="py-3.5 px-5 text-slate-500">{item.date}</td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove item"
                      >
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
