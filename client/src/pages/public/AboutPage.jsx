import { ShieldCheck, Users, Building2 } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">About the Platform</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
        A Centralized Recovery Network for Our University
      </h1>
      <p className="text-slate-600 mt-4 text-lg leading-relaxed">
        Campus Lost & Found 2.0 replaces scattered notice boards and WhatsApp forwards with a single, secure, and accountable platform managed in partnership with Student Affairs and Campus Security.
      </p>

      <div className="grid sm:grid-cols-3 gap-6 mt-12">
        {[
          { icon: Users, title: 'For Students', desc: 'Report lost or found items in under 60 seconds and get notified when a match appears.' },
          { icon: ShieldCheck, title: 'Verified Claims', desc: 'Ownership hints and admin review ensure items are only returned to their rightful owners.' },
          { icon: Building2, title: 'Campus-Wide', desc: 'Covers academic blocks, libraries, hostels, labs, canteens, and parking zones.' },
        ].map((card) => (
          <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <card.icon className="w-6 h-6 text-blue-700 mb-3" />
            <h3 className="font-bold text-slate-900">{card.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
