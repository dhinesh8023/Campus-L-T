import { Link } from 'react-router-dom';
import { FilePlus2, Search, ClipboardCheck, PackageCheck } from 'lucide-react';

export function HowItWorksPage() {
  const steps = [
    { num: '01', icon: FilePlus2, title: 'Report Lost or Found', desc: 'Sign in with your student register number and submit item details, location, and an optional photo.' },
    { num: '02', icon: Search, title: 'Browse & Match', desc: 'Search across campus categories and locations to spot matching items.' },
    { num: '03', icon: ClipboardCheck, title: 'Submit Ownership Proof', desc: 'Click "Claim Item" and provide identifying details only the true owner would know.' },
    { num: '04', icon: PackageCheck, title: 'Admin Verification & Pickup', desc: 'Once approved by the admin desk, collect your item with your university ID card.' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Workflow</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">How It Works</h1>
        <p className="text-slate-600 mt-3">Four simple steps from reporting an item to safe handover.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {steps.map((s) => (
          <div key={s.num} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center shrink-0">
              {s.num}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/login"
          className="inline-flex items-center px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors"
        >
          Get Started Now
        </Link>
      </div>
    </div>
  );
}
