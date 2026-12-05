import { ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ onNavigate }) {
  return (
    <footer className="no-print border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo size="sm" />
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              From vague requests to clear project briefs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="cursor-pointer hover:text-violet-700 transition-colors dark:hover:text-violet-400"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="cursor-pointer hover:text-violet-700 transition-colors dark:hover:text-violet-400"
            >
              Analysis Workspace
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="inline-flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
            <span>
              Responsible AI: Client inputs are treated as untrusted data and not
              persisted unnecessarily. Review all extracted requirements before
              finalizing client agreements.
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 shrink-0">
            © {new Date().getFullYear()} BriefReady
          </p>
        </div>
      </div>
    </footer>
  );
}
