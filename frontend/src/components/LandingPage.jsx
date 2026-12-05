import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileEdit,
  FileText,
  HelpCircle,
  Layers,
  MessageSquareWarning,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Wand2,
  XCircle,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Layers,
    title: 'Smart Requirement Extraction',
    description:
      'Breaks down messy client emails, chat threads, and discovery notes into discrete functional items without losing intent.',
  },
  {
    icon: SearchCheck,
    title: 'Evidence-Based Classification',
    description:
      'Separates Confirmed facts from Unclear phrases and Missing details—anchored to exact verbatim quotes from the client.',
  },
  {
    icon: FileEdit,
    title: 'Editable Project Briefs',
    description:
      'Produces an inline-editable brief and prioritised clarification checklist without inventing deadlines, budgets, or scope.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: FileText,
    title: 'Paste Client Request',
    description:
      'Drop in any raw email, chat message, or discovery note from your client.',
  },
  {
    step: '02',
    icon: Wand2,
    title: 'AI Extracts & Verifies',
    description:
      'Gemini analyzes the request and anchors every requirement to exact source phrases.',
  },
  {
    step: '03',
    icon: SearchCheck,
    title: 'Spot Ambiguity & Gaps',
    description:
      'Review green Confirmed items, orange Unclear phrasing, and red Missing details.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Edit Brief & Follow Up',
    description:
      'Refine the brief inline, export Markdown or PDF, and copy client clarification emails.',
  },
];

export default function LandingPage({ onGetStarted, onTryPreset }) {
  const [quickInput, setQuickInput] = useState('');

  const handleQuickHeroSubmit = (e) => {
    e.preventDefault();
    const text = quickInput.trim();
    if (text.length >= 5) {
      onTryPreset(text);
    } else {
      onGetStarted();
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      {/* Clean Centered Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-200/55 via-purple-100/50 to-indigo-100/40 blur-3xl dark:from-violet-700/25 dark:via-purple-700/15 dark:to-indigo-700/20"
        />

        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/90 bg-violet-50/90 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-2xs dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI-Powered Project Brief Generator</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            From vague requests to{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-400">
              clear project briefs.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Paste any incomplete client message into{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">
              BriefReady
            </strong>{' '}
            to separate confirmed facts from unclear phrasing and missing specs,
            generate an editable project brief, and send targeted client
            questions.
          </p>

          {/* Instant Quick-Analyze Bar */}
          <form
            onSubmit={handleQuickHeroSubmit}
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-md shadow-slate-200/40 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-950/80 dark:shadow-black/30"
          >
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="Paste a client project request here..."
              aria-label="Client project request"
              className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
            />
            <button
              type="submit"
              className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-600/25 transition-colors hover:bg-violet-700"
            >
              <span>{quickInput.trim().length >= 5 ? 'Analyze Now' : 'Get Started'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Summary Pillars */}
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200/80 pt-7 dark:border-slate-800">
            <div>
              <p className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                3-Tier
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Confirmed / Unclear / Missing
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                100%
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Source-phrase anchored
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                Zero
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Invented deadlines or scope
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Section */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/80 bg-white p-7 shadow-xs dark:border-rose-500/25 dark:bg-slate-900">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <MessageSquareWarning className="h-3.5 w-3.5" />
              <span>The Problem</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Vague client messages cause scope creep &amp; rework
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Clients rarely send complete specifications upfront. Teams waste
              hours guessing missing requirements or rebuilding features after
              misunderstandings.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Hidden assumptions treated as confirmed scope
              </li>
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Subjective design and timeline expectations left undefined
              </li>
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Critical dependencies discovered mid-project
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-white via-white to-violet-50/70 p-7 shadow-xs dark:border-violet-500/30 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/40">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>The BriefReady Solution</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Evidence-first clarity before writing a line of code
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              BriefReady isolates what is explicitly confirmed, flags ambiguous
              phrasing, highlights missing specs, and generates an editable
              brief plus a ready-to-send client checklist.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                Every confirmed item backed by exact source wording
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                Unresolved fields clearly marked “To Be Confirmed”
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                One-click export to Markdown, PDF, and client email
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-200/80 bg-white py-14 sm:py-18 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Workflow
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              How BriefReady works
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-violet-500/40 dark:hover:bg-slate-800/70"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition-colors group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/20 dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-300 dark:text-slate-600">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Classification Rules & Feature Highlights */}
      <section
        id="classification"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Core Intelligence
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Evidence-based requirement classification
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Every extracted requirement is categorised strictly based on what
            appears in the client’s original message.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs dark:border-emerald-500/30 dark:bg-slate-900">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Confirmed
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Explicit &amp; Specific
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Stated directly in the client request with enough clarity to scope
              and backed by an exact verbatim source phrase. Assumptions are
              never marked Confirmed.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-xs dark:border-orange-500/30 dark:bg-slate-900">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              Unclear
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Subjective or Vague
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Mentioned in the request using open-ended or subjective phrasing
              that needs concrete acceptance criteria or client clarification.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-white p-6 shadow-xs dark:border-rose-500/30 dark:bg-slate-900">
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
              <HelpCircle className="h-3.5 w-3.5" />
              Missing
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Absent Essentials
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Important project details left out of the original message.
              Automatically flagged as “To Be Confirmed” and converted into
              prioritised questions.
            </p>
          </div>
        </div>

        {/* 3 Feature Highlights */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-500/40"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-r from-slate-900 via-indigo-950 to-violet-950 p-8 text-white shadow-xl sm:p-10 dark:border-violet-500/30">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to structure your next client project?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Open the workspace to analyze a request, edit your project
                brief, and copy client clarification questions.
              </p>
            </div>
            <button
              type="button"
              onClick={onGetStarted}
              className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-violet-700 shadow-md transition-all hover:bg-violet-50"
            >
              <span>Open Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
