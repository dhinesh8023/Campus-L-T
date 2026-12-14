import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { itemService } from '../../api/services';
import { INITIAL_CATEGORIES } from '../../data/mockData';
import { ItemCard } from '../../components/ItemCard';
import { LoadingState, EmptyState, ErrorState } from '../../components/States';

export function BrowseItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('All');
  const [q, setQ] = useState('');

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await itemService.getAll({ type, category, q });
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [type, category, q]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Browse Campus Items</h1>
        <p className="text-sm text-slate-500 mt-0.5">Search and filter lost or found belongings across campus</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {['all', 'lost', 'found'].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors ${
                type === t
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t === 'all' ? 'All Items' : t}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 flex-1 md:max-w-lg justify-end">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {INITIAL_CATEGORIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, location..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchItems} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No matching items"
          description="Try clearing your search query or selecting a different category."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
