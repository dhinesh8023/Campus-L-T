import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base tracking-tight">Campus L&F</span>
              <span className="ml-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                2.0
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/how-it-works" className={navLinkClass}>How It Works</NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition-colors"
            >
              Student Register
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium text-slate-700">Home</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium text-slate-700">About</NavLink>
            <NavLink to="/how-it-works" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium text-slate-700">How It Works</NavLink>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full text-center py-2 text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl">Sign In</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="w-full text-center py-2 text-sm font-semibold text-white bg-slate-900 rounded-xl">Student Register</Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Campus Lost & Found 2.0. University Student Affairs.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-900">About</Link>
            <Link to="/how-it-works" className="hover:text-slate-900">How It Works</Link>
            <Link to="/login" className="hover:text-slate-900">Portal Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
