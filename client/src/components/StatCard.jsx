export function StatCard({ label, value, subtext, icon: Icon }) {
  return (
    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 shadow-xs hover:border-[var(--accent-primary)]/50 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">{label}</p>
          <p className="text-2xl font-bold text-[var(--text-main)] tabular-nums mt-1.5">{value}</p>
          {subtext && <p className="text-xs text-[var(--text-secondary)] mt-1">{subtext}</p>}
        </div>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-primary)] border border-[var(--border-color)]">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
}
