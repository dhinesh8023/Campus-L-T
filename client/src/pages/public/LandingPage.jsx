import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, ArrowRight, Clock, Sparkles } from 'lucide-react';

const Hero3DCanvas = lazy(() => import('../../components/Hero3DCanvas'));

export function LandingPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/student/browse?q=${encodeURIComponent(query.trim())}` : '/student/browse');
  };

  return (
    <div>
      {/* Cinematic 3D Hero */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--accent-primary)] text-xs font-semibold border border-[var(--border-color)]">
              <Sparkles className="w-3.5 h-3.5" /> Official University Recovery Platform
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-5 leading-[1.08]">
              Find What's Lost.{' '}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
                Return What Matters.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] mt-5 leading-relaxed max-w-xl">
              Campus Lost & Found 2.0 connects students, faculty, and campus security in one verified portal to report, match, and safely return lost belongings.
            </p>

            {/* Quick Search */}
            <form onSubmit={handleSearch} className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-lg">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search AirPods, ID card, keys..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] text-white font-semibold rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                Search <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="px-5 py-2.5 bg-[var(--bg-elevated)] hover:bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-sm font-semibold transition-colors"
              >
                Sign In to Portal
              </Link>
              <Link
                to="/how-it-works"
                className="px-5 py-2.5 text-[var(--text-secondary)] hover:text-[var(--text-main)] text-sm font-semibold transition-colors"
              >
                How It Works →
              </Link>
            </div>
          </motion.div>

          {/* Lazy-Loaded 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-[340px] sm:h-[400px]"
          >
            <Suspense
              fallback={
                <div className="w-full h-full rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] animate-pulse" />
              }
            >
              <Hero3DCanvas />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '94%', label: 'ID Card Recovery Rate' },
            { value: '420+', label: 'Items Reunited' },
            { value: '< 24h', label: 'Avg. Claim Verification' },
            { value: '12', label: 'Campus Drop-Off Zones' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6"
            >
              <p className="text-3xl font-bold text-[var(--accent-primary)] tabular-nums">{stat.value}</p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Search,
              title: 'Smart Item Matching',
              desc: 'Rule-based matching connects lost and found reports by category, location, and keywords.',
            },
            {
              icon: ShieldCheck,
              title: 'Verified Ownership Claims',
              desc: 'Claimants submit ownership proof reviewed by campus administration before handover.',
            },
            {
              icon: Clock,
              title: 'Real-Time Notifications',
              desc: 'Instant Socket.IO alerts when a matching item is reported or your claim is approved.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 hover:border-[var(--accent-primary)]/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg">{f.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
