import { Link } from 'react-router-dom';
import { Search, ShieldCheck, ArrowRight, CheckCircle2, Clock, MapPin } from 'lucide-react';

export function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
              Official University Recovery Platform
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-5 leading-[1.12]">
              Lost something on campus? <span className="text-blue-700">We help bring it back.</span>
            </h1>
            <p className="text-lg text-slate-600 mt-5 leading-relaxed max-w-xl">
              Campus Lost & Found 2.0 connects students, faculty, and campus security in one verified portal to report, track, and safely return lost belongings.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors shadow-xs"
              >
                Access Student Portal <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                How It Works
              </Link>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700">
                <p className="text-3xl font-extrabold text-blue-400">94%</p>
                <p className="text-xs text-slate-300 mt-1">ID Card Recovery Rate</p>
              </div>
              <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700">
                <p className="text-3xl font-extrabold text-emerald-400">420+</p>
                <p className="text-xs text-slate-300 mt-1">Items Reunited</p>
              </div>
              <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700">
                <p className="text-3xl font-extrabold text-amber-400">&lt; 24h</p>
                <p className="text-xs text-slate-300 mt-1">Avg. Claim Verification</p>
              </div>
              <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700">
                <p className="text-3xl font-extrabold text-white">12</p>
                <p className="text-xs text-slate-300 mt-1">Campus Drop-Off Zones</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Built for Campus Trust & Speed</h2>
          <p className="text-slate-600 mt-2">Every report and claim is verified through university credentials.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Search,
              title: 'Instant Search & Filters',
              desc: 'Filter lost and found items by category, campus building, or date in seconds.',
            },
            {
              icon: ShieldCheck,
              title: 'Verified Ownership Claims',
              desc: 'Claimants submit ownership proof reviewed by campus administration before handover.',
            },
            {
              icon: Clock,
              title: 'Real-Time Status Tracking',
              desc: 'Track your reports and claim approvals from submission to collection.',
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">{f.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
