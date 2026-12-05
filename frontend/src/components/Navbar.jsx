import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  LogIn,
  LogOut,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  UserCog,
} from 'lucide-react';
import Logo from './Logo';
import { getInitials } from '../utils/auth';

export default function Navbar({
  currentView,
  onNavigate,
  apiStatus,
  theme,
  onToggleTheme,
  currentUser,
  onOpenLogin,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDemo = apiStatus?.mode !== 'gemini';
  const isDark = theme === 'dark';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="shrink-0 cursor-pointer whitespace-nowrap focus:outline-none"
            aria-label="BriefReady Home"
          >
            <Logo />
          </button>

          {currentView === 'landing' && (
            <div className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a
                href="#how-it-works"
                className="whitespace-nowrap transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                How It Works
              </a>
              <a
                href="#classification"
                className="whitespace-nowrap transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                Classification Rules
              </a>
              <a
                href="#examples"
                className="whitespace-nowrap transition-colors hover:text-violet-700 dark:hover:text-violet-400"
              >
                Examples
              </a>
            </div>
          )}
        </div>

        <nav className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="hidden md:flex shrink-0 items-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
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
              className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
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
              className={`hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${
                isDemo
                  ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
              }`}
            >
              {isDemo ? (
                <Terminal className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="hidden lg:inline">
                {isDemo ? 'Demo Mode' : 'Gemini AI'}
              </span>
            </span>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500/50 dark:hover:text-violet-300"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="hidden xl:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 shrink-0 text-violet-600" />
                <span className="hidden xl:inline">Dark</span>
              </>
            )}
          </button>

          {/* User Auth Controls */}
          {currentUser ? (
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="cursor-pointer inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white py-1.5 pl-2 pr-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-violet-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-violet-500/50"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-[10px] font-bold text-white">
                  {getInitials(currentUser.name)}
                </span>
                <span className="hidden sm:inline max-w-[110px] truncate">
                  {currentUser.name}
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                    <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {currentUser.name}
                      </p>
                      <p className="text-[11px] text-violet-600 dark:text-violet-400">
                        {currentUser.role}
                      </p>
                      {currentUser.email && (
                        <p className="truncate text-[11px] text-slate-400">
                          {currentUser.email}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenLogin();
                      }}
                      className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <UserCog className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                      <span>Switch Account</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onLogout();
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                currentView === 'login'
                  ? 'border-violet-400 bg-violet-50 text-violet-700 dark:border-violet-500/50 dark:bg-violet-500/15 dark:text-violet-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500/50'
              }`}
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" />
              <span>Sign In</span>
            </button>
          )}

          {currentView === 'landing' && (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-violet-600/25 transition-all hover:bg-violet-700 sm:px-4 sm:text-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </nav>
      </div>

      {/* Compact sub-bar on mobile/small tablets so Overview & Workspace are always 1 tap away */}
      <div className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-2 md:hidden dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
            currentView === 'landing'
              ? 'bg-violet-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
            currentView === 'dashboard'
              ? 'bg-violet-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Workspace
        </button>
      </div>
    </header>
  );
}
