import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isInfo = toast.tone === 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 right-5 z-50 animate-fade-slide-up"
    >
      <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl dark:border-slate-700 dark:bg-white dark:text-slate-900">
        {isInfo ? (
          <Info className="h-4 w-4 shrink-0 text-violet-400 dark:text-violet-600" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
        )}
        <span>{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 cursor-pointer rounded-md p-0.5 text-slate-400 transition-colors hover:text-white dark:hover:text-slate-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
