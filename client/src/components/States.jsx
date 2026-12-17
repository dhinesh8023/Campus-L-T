import { Inbox, AlertTriangle } from 'lucide-react';

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="space-y-4 py-4" aria-label={message}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden animate-pulse"
          >
            <div className="h-40 bg-[var(--bg-secondary)]" />
            <div className="p-4 space-y-2.5">
              <div className="h-4 bg-[var(--bg-elevated)] rounded-lg w-3/4" />
              <div className="h-3 bg-[var(--bg-elevated)] rounded-lg w-full" />
              <div className="h-3 bg-[var(--bg-elevated)] rounded-lg w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({ title = 'No items found', description = 'Try adjusting your search or filters.', action }) {
  return (
    <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-12 text-center flex flex-col items-center">
      <div className="w-12 h-12 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-secondary)] mb-3">
        <Inbox className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-[var(--text-main)]">{title}</h3>
      <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading.', onRetry }) {
  return (
    <div className="bg-red-500/10 rounded-2xl border border-red-500/30 p-8 text-center flex flex-col items-center">
      <AlertTriangle className="w-8 h-8 text-red-500 mb-2" />
      <h3 className="text-base font-semibold text-red-400">Unable to load</h3>
      <p className="text-sm text-red-300 mt-1">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
