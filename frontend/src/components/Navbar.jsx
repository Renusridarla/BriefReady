import { ArrowRight, Moon, Sparkles, Sun, Terminal } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({
  currentView,
  onNavigate,
  apiStatus,
  theme,
  onToggleTheme,
}) {
  const isDemo = apiStatus?.mode !== 'gemini';
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="cursor-pointer focus:outline-none"
            aria-label="BriefReady Home"
          >
            <Logo />
          </button>

          {currentView === 'landing' && (
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a
                href="#how-it-works"
                className="transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                How It Works
              </a>
              <a
                href="#classification"
                className="transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                Classification Rules
              </a>
              <a
                href="#examples"
                className="transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                Examples
              </a>
            </div>
          )}
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                currentView === 'landing'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                currentView === 'dashboard'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Workspace
            </button>
          </div>

          {apiStatus && (
            <span
              title={
                isDemo
                  ? 'No Gemini API key configured on backend — running sample Demo Mode'
                  : `Connected to Gemini (${apiStatus.model || 'gemini-2.5-flash'})`
              }
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                isDemo
                  ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
              }`}
            >
              {isDemo ? (
                <Terminal className="h-3.5 w-3.5" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              <span className="hidden xs:inline">
                {isDemo ? 'Demo Mode' : 'Gemini AI'}
              </span>
              <span className="xs:hidden">{isDemo ? 'Demo' : 'Gemini'}</span>
            </span>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500/50 dark:hover:text-violet-300"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden md:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-violet-600" />
                <span className="hidden md:inline">Dark</span>
              </>
            )}
          </button>

          {currentView === 'landing' ? (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-violet-600/25 transition-all hover:bg-violet-700 hover:shadow-md hover:shadow-violet-600/25"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="sm:hidden cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Overview
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
