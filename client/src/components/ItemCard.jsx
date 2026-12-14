import { Link } from 'react-router-dom';
import { MapPin, Calendar, User, Package } from 'lucide-react';
import { StatusBadge } from './Badge';

export function ItemCard({ item, basePath = '/student/items' }) {
  return (
    <Link
      to={`${basePath}/${item.id}`}
      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col"
    >
      <div className="h-40 bg-slate-100 relative flex items-center justify-center overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center text-slate-400">
            <Package className="w-10 h-10 stroke-[1.5]" />
            <span className="text-xs font-medium mt-1">{item.category}</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <StatusBadge type={item.type} status={item.status} />
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
          {item.title}
        </h3>
        <p className="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">{item.description}</p>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {item.postedBy}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {item.date}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
