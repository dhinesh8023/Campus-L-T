import { useEffect, useState } from 'react';
import { Plus, Trash2, MapPin } from 'lucide-react';
import { adminService } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { LoadingState } from '../../components/States';

export function ManageLocations() {
  const [locations, setLocations] = useState([]);
  const [name, setName] = useState('');
  const [building, setBuilding] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    setLocations(await adminService.getLocations());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim() || !building.trim()) return;
    await adminService.addLocation(name.trim(), building.trim());
    setName('');
    setBuilding('');
    addToast('Campus location added', 'success');
    load();
  };

  const handleRemove = async (id) => {
    await adminService.removeLocation(id);
    addToast('Location removed', 'info');
    load();
  };

  if (loading) return <LoadingState />;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Campus Locations</h1>
        <p className="text-sm text-slate-500 mt-0.5">Maintain standardized campus zones and buildings</p>
      </div>

      <form onSubmit={handleAdd} className="grid sm:grid-cols-3 gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Zone name (e.g. Auditorium)"
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-blue-600"
        />
        <input
          type="text"
          value={building}
          onChange={(e) => setBuilding(e.target.value)}
          placeholder="Building / Block"
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-blue-600"
        />
        <button type="submit" className="px-4 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 inline-flex items-center justify-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Location
        </button>
      </form>

      <div className="grid sm:grid-cols-2 gap-4">
        {locations.map((loc) => (
          <div key={loc.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">{loc.name}</p>
                <p className="text-xs text-slate-500">{loc.building} · {loc.activePosts} posts</p>
              </div>
            </div>
            <button onClick={() => handleRemove(loc.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
