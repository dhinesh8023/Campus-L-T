import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { adminService } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { LoadingState } from '../../components/States';

export function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    setCategories(await adminService.getCategories());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await adminService.addCategory(name.trim());
    setName('');
    addToast('Category added', 'success');
    load();
  };

  const handleRemove = async (id) => {
    await adminService.removeCategory(id);
    addToast('Category removed', 'info');
    load();
  };

  if (loading) return <LoadingState />;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Categories</h1>
        <p className="text-sm text-slate-500 mt-0.5">Configure item categories available in report forms</p>
      </div>

      <form onSubmit={handleAdd} className="flex gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name (e.g. Sports Gear)"
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-blue-600"
        />
        <button type="submit" className="px-4 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 inline-flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-xs">
        {categories.map((c) => (
          <div key={c.id} className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900 text-sm">{c.name}</p>
              <p className="text-xs text-slate-500">{c.count} items tagged</p>
            </div>
            <button onClick={() => handleRemove(c.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
