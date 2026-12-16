import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[var(--accent-primary)] font-semibold'
        : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
      <header className="sticky top-0 z-40 bg-[var(--bg-main)]/85 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-white flex items-center justify-center shadow-sm">
              <Search className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight">Campus L&F</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--accent-primary)] border border-[var(--border-color)]">
                2.0
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/student/browse" className={navLinkClass}>Browse Items</NavLink>
            <NavLink to="/how-it-works" className={navLinkClass}>How It Works</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-[var(--text-main)] hover:bg-[var(--bg-elevated)] rounded-xl transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] rounded-xl shadow-sm transition-colors"
            >
              Register
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-4 space-y-3">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Home</NavLink>
            <NavLink to="/student/browse" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">Browse Items</NavLink>
            <NavLink to="/how-it-works" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">How It Works</NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium">About</NavLink>
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-col gap-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full text-center py-2 text-sm font-semibold border border-[var(--border-color)] rounded-xl">Login</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="w-full text-center py-2 text-sm font-semibold text-white bg-[var(--accent-primary)] rounded-xl">Register</Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
          <p>© {new Date().getFullYear()} Campus Lost & Found 2.0 — Find What's Lost. Return What Matters.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[var(--text-main)]">About</Link>
            <Link to="/how-it-works" className="hover:text-[var(--text-main)]">How It Works</Link>
            <Link to="/login" className="hover:text-[var(--text-main)]">Portal Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
