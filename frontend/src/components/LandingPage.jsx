import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileEdit,
  FileText,
  HelpCircle,
  Layers,
  MessageSquareWarning,
  Quote,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Wand2,
  XCircle,
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../utils/formatters';

const FEATURES = [
  {
    icon: Layers,
    title: 'Smart Requirement Extraction',
    description:
      'Breaks down messy client emails, Slack threads, and discovery notes into discrete functional items without losing intent.',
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
    title: 'Paste Any Client Request',
    description:
      'Drop in a raw email, chat message, or rough inquiry—even if it is only one or two vague sentences.',
  },
  {
    step: '02',
    icon: Wand2,
    title: 'AI Extracts & Verifies',
    description:
      'Gemini analyzes the request as untrusted data and maps every requirement back to exact source phrases.',
  },
  {
    step: '03',
    icon: SearchCheck,
    title: 'Spot Ambiguity & Gaps',
    description:
      'See green Confirmed items, orange Unclear adjectives, and red Missing specs at a single glance.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Edit Brief & Send Questions',
    description:
      'Refine the brief inline, copy Markdown, and send an email-ready clarification checklist to your client.',
  },
];

export default function LandingPage({ onGetStarted, onTryPreset }) {
  const [previewTab, setPreviewTab] = useState('classification');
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
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-200/55 via-purple-100/50 to-indigo-100/40 blur-3xl dark:from-violet-700/25 dark:via-purple-700/15 dark:to-indigo-700/20"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/90 bg-violet-50/90 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-2xs dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI-Powered Project Scoping &amp; Brief Generator</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-white">
                From vague requests to{' '}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-400">
                  clear project briefs.
                </span>
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Freelancers and product teams lose weeks to incomplete client
                messages—undefined design expectations, missing deadlines, and
                unmentioned integrations that trigger costly rework.
              </p>

              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                <strong className="font-semibold text-slate-900 dark:text-white">
                  BriefReady
                </strong>{' '}
                converts rough client requests into evidence-backed requirement
                breakdowns, editable project briefs, and prioritised client
                questions in seconds.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition-all hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-600/30"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onTryPreset(SAMPLE_PRESETS[0].text)}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500/50 dark:hover:bg-slate-800/80 dark:hover:text-violet-300"
                >
                  <ClipboardCheck className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span>Run Sample Request</span>
                </button>
              </div>

              {/* Instant Hero Quick-Analyze Input */}
              <form
                onSubmit={handleQuickHeroSubmit}
                className="mt-5 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white/90 p-2 shadow-sm sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-950/70"
              >
                <input
                  type="text"
                  value={quickInput}
                  onChange={(e) => setQuickInput(e.target.value)}
                  placeholder="Paste any client request here to analyze instantly..."
                  aria-label="Quick client request input"
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Analyze Now</span>
                </button>
              </form>

              {/* Trust / Capability Strip */}
              <div className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800">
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

            {/* Right Interactive Product Preview */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-violet-950/10 dark:border-slate-800 dark:bg-slate-950 dark:shadow-black/50">
                {/* Mockup Window Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      BriefReady Workspace Preview
                    </span>
                  </div>

                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
                    {[
                      { id: 'request', label: '1. Request' },
                      { id: 'classification', label: '2. Analysis' },
                      { id: 'brief', label: '3. Brief & Qs' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setPreviewTab(t.id)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          previewTab === t.id
                            ? 'bg-violet-600 text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mockup Body */}
                <div className="p-5 sm:p-6">
                  {previewTab === 'request' && (
                    <div className="animate-fade-slide-up space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Raw Client Email
                        </span>
                        <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                          81 characters
                        </span>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                        “Build a{' '}
                        <mark className="rounded bg-orange-100 px-1 font-medium text-orange-900 dark:bg-orange-500/25 dark:text-orange-200">
                          simple
                        </mark>{' '}
                        <mark className="rounded bg-emerald-100 px-1 font-medium text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200">
                          shopping website
                        </mark>{' '}
                        with{' '}
                        <mark className="rounded bg-emerald-100 px-1 font-medium text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200">
                          login
                        </mark>
                        ,{' '}
                        <mark className="rounded bg-emerald-100 px-1 font-medium text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200">
                          product pages
                        </mark>{' '}
                        and{' '}
                        <mark className="rounded bg-emerald-100 px-1 font-medium text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-200">
                          payment options
                        </mark>
                        .”
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-violet-50/60 px-4 py-3 text-xs text-violet-900 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-200">
                        <span>
                          Every highlighted phrase links directly to a
                          requirement card.
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewTab('classification')}
                          className="ml-2 shrink-0 cursor-pointer font-semibold text-violet-700 hover:underline dark:text-violet-300"
                        >
                          See Analysis →
                        </button>
                      </div>
                    </div>
                  )}

                  {previewTab === 'classification' && (
                    <div className="animate-fade-slide-up space-y-3">
                      <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 py-2 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                          <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                            4
                          </p>
                          <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">
                            Confirmed
                          </p>
                        </div>
                        <div className="rounded-xl border border-amber-200 bg-amber-50/70 py-2 dark:border-amber-500/30 dark:bg-amber-500/10">
                          <p className="text-lg font-bold text-amber-700 dark:text-amber-300">
                            1
                          </p>
                          <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                            Unclear
                          </p>
                        </div>
                        <div className="rounded-xl border border-rose-200 bg-rose-50/70 py-2 dark:border-rose-500/30 dark:bg-rose-500/10">
                          <p className="text-lg font-bold text-rose-700 dark:text-rose-300">
                            4
                          </p>
                          <p className="text-[11px] font-semibold text-rose-800 dark:text-rose-400">
                            Missing
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              Login, Product Pages &amp; Payment Options
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              Source: “login”, “product pages”, “payment options”
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                          Confirmed
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-500/25 dark:bg-amber-500/10">
                        <div className="flex items-start gap-2.5">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              Simple design
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              Source: “simple” — subjective without UI references
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                          Unclear
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-500/25 dark:bg-rose-500/10">
                        <div className="flex items-start gap-2.5">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              Payment gateway, Deadline &amp; Admin dashboard
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              Source: null — absent from client message
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                          Missing
                        </span>
                      </div>
                    </div>
                  )}

                  {previewTab === 'brief' && (
                    <div className="animate-fade-slide-up space-y-3">
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                            Editable Brief
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            <Clock className="h-3 w-3" />
                            Timeline: To Be Confirmed
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                          Shopping Website Brief
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          Confirmed deliverables: Shopping website, User login
                          module, Product pages, Payment support.
                        </p>
                      </div>

                      <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-3.5 dark:border-violet-500/25 dark:bg-violet-500/10">
                        <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                          Client Clarification Checklist
                        </span>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                          <li className="flex items-center gap-2">
                            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                              HIGH
                            </span>
                            Which payment gateway(s) do you prefer?
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                              HIGH
                            </span>
                            What is the target project deadline?
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                              MED
                            </span>
                            Do you have brand assets for “simple design”?
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Section */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/80 bg-white p-7 shadow-xs dark:border-rose-500/25 dark:bg-slate-900">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <MessageSquareWarning className="h-3.5 w-3.5" />
              <span>The Problem</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              Vague client messages cause scope creep &amp; rework
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Clients rarely write complete technical specs. A two-line message
              like <em>“build a simple site with payments quickly”</em> leaves
              critical questions unanswered. Teams either guess and rebuild later,
              or waste hours drafting discovery docs from scratch.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Hidden assumptions treated as agreed scope
              </li>
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Subjective words (“simple”, “modern”) misunderstood
              </li>
              <li className="flex items-center gap-2.5">
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                Missing deadlines, gateways, and admin tooling discovered too late
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-white via-white to-violet-50/70 p-7 shadow-xs dark:border-violet-500/30 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/40">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>The BriefReady Solution</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              Evidence-first clarity before a single line of code
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              BriefReady acts like a senior business analyst on your team. It
              isolates what is explicitly confirmed, flags ambiguous phrasing,
              exposes missing specs, and generates an editable brief plus a
              ready-to-send client email checklist.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                Every confirmed item backed by exact source wording
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                Unresolved timelines &amp; constraints marked “To Be Confirmed”
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                One-click copy for Markdown briefs &amp; client clarification emails
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Workflow
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              How BriefReady turns chaos into a contract-ready brief
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              A structured four-stage workflow designed for freelancers, agencies,
              and product engineers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="group relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-violet-500/40 dark:hover:bg-slate-800/70"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition-colors group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/20 dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-300 dark:text-slate-600">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Classification Rules Showcase */}
      <section
        id="classification"
        className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Core Intelligence
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Strict, evidence-based requirement classification
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Unlike generic AI chat tools that fill in the blanks with guesses,
            BriefReady enforces strict rules for what counts as confirmed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Confirmed Card */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs dark:border-emerald-500/30 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Confirmed
              </span>
              <span className="text-xs font-medium text-slate-400">
                Verified quote required
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Explicit &amp; Specific
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Stated directly in the client request with enough clarity to scope.
              Assumptions are never marked Confirmed.
            </p>
            <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-xs dark:border-emerald-500/20 dark:bg-emerald-500/10">
              <p className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-300">
                <Quote className="h-3.5 w-3.5" />
                Examples: “login”, “product pages”, “payment options”
              </p>
            </div>
          </div>

          {/* Unclear Card */}
          <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-xs dark:border-orange-500/30 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                Unclear
              </span>
              <span className="text-xs font-medium text-slate-400">
                Needs definition
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Subjective or Vague
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Mentioned in the message, but open to interpretation without
              measurable acceptance criteria or visual references.
            </p>
            <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/70 p-3.5 text-xs dark:border-orange-500/20 dark:bg-orange-500/10">
              <p className="flex items-center gap-1.5 font-semibold text-orange-900 dark:text-orange-300">
                <Quote className="h-3.5 w-3.5" />
                Examples: “simple design”, “modern website”, “quickly”
              </p>
            </div>
          </div>

          {/* Missing Card */}
          <div className="rounded-2xl border border-rose-200 bg-white p-6 shadow-xs dark:border-rose-500/30 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                <HelpCircle className="h-3.5 w-3.5" />
                Missing
              </span>
              <span className="text-xs font-medium text-slate-400">
                sourcePhrase: null
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Absent Essentials
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Important project details completely left out of the request—saved
              as “To Be Confirmed” and turned into clarification questions.
            </p>
            <div className="mt-4 rounded-xl border border-rose-100 bg-rose-50/70 p-3.5 text-xs dark:border-rose-500/20 dark:bg-rose-500/10">
              <p className="font-semibold text-rose-900 dark:text-rose-300">
                Examples: Exact deadline, Payment gateway name, Admin dashboard
              </p>
            </div>
          </div>
        </div>

        {/* 3 Feature Highlights */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-500/40"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Examples / Use Cases */}
      <section
        id="examples"
        className="border-t border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                Try Realistic Scenarios
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                See how BriefReady handles real client inquiries
              </h2>
            </div>
            <button
              type="button"
              onClick={onGetStarted}
              className="cursor-pointer inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300"
            >
              <span>Or paste your own request</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SAMPLE_PRESETS.map((preset) => (
              <div
                key={preset.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-violet-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-violet-500/40 dark:hover:bg-slate-800/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {preset.label}
                    </h3>
                    <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300">
                      {preset.tag}
                    </span>
                  </div>
                  <p className="mt-3 rounded-xl border border-slate-200/80 bg-white p-3.5 text-sm italic leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                    “{preset.text}”
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  {preset.catches && (
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      ✓ {preset.catches}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onTryPreset(preset.text)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-violet-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Analyze This Request</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-r from-slate-900 via-indigo-950 to-violet-950 p-8 text-white shadow-xl sm:p-10 dark:border-violet-500/30">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-violet-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ready in Seconds
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Turn your next client message into a structured brief.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Extract requirements, catch hidden ambiguities, edit your
                  brief inline, and copy a client-ready clarification email.
                </p>
              </div>
              <button
                type="button"
                onClick={onGetStarted}
                className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-violet-700 shadow-md transition-all hover:bg-violet-50"
              >
                <span>Open BriefReady Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
