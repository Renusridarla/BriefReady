import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Clock,
  Eraser,
  FileEdit,
  FilePlus2,
  FolderKanban,
  HelpCircle,
  History,
  LayoutGrid,
  ListChecks,
  Loader2,
  Mail,
  Radar,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { analyzeClientRequest } from '../services/api';
import {
  SAMPLE_PRESETS,
  SAMPLE_REQUEST,
  formatQuestionsAsEmail,
} from '../utils/formatters';
import {
  deleteSavedDraft,
  getSavedDrafts,
  saveBriefDraft,
} from '../utils/auth';
import DemoBanner from './DemoBanner';
import AnalysisResults from './AnalysisResults';
import EditableBrief from './EditableBrief';
import ClarificationQuestions from './ClarificationQuestions';

const MAX_CHARS = 10000;

const VAGUE_WATCHLIST = [
  'simple',
  'modern',
  'clean',
  'nice',
  'good',
  'fast',
  'quickly',
  'asap',
  'soon',
  'user-friendly',
  'affordable',
  'scalable',
];

const WORKSPACE_TABS = [
  { id: 'all', label: 'Full Command View', icon: LayoutGrid },
  { id: 'requirements', label: 'Requirements Matrix', icon: ListChecks },
  { id: 'brief', label: 'Brief Studio', icon: FileEdit },
  { id: 'followup', label: 'Client Follow-Up', icon: Mail },
];

export default function AnalysisDashboard({
  apiStatus,
  pendingPreset = null,
  onConsumePreset,
  currentUser = null,
  onOpenLogin,
  onNotify,
}) {
  const [requestText, setRequestText] = useState('');
  const [projectChannel, setProjectChannel] = useState('Email / Chat Request');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [savedDrafts, setSavedDrafts] = useState(() =>
    getSavedDrafts(currentUser?.id)
  );
  const [workspaceTab, setWorkspaceTab] = useState('all');

  const [editableTitle, setEditableTitle] = useState('');
  const [editableBrief, setEditableBrief] = useState(null);
  const handledPresetRef = useRef(null);

  useEffect(() => {
    setSessionHistory([]);
    setAnalysisResult(null);
    setEditableBrief(null);
    setEditableTitle('');
    setSavedDrafts(getSavedDrafts(currentUser?.id));
  }, [currentUser?.id]);

  // Real-time local pre-flight diagnostic signals as user types
  const preflightSignals = useMemo(() => {
    const trimmed = requestText.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const lower = trimmed.toLowerCase();
    const vagueFound = VAGUE_WATCHLIST.filter((w) =>
      new RegExp(`\\b${w}\\b`, 'i').test(lower)
    );
    const hasDeadline = /\b(\d+\s*(days?|weeks?|months?)|deadline|launch|by\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))\b/i.test(
      trimmed
    );
    const hasBudget = /(\$|usd|inr|eur|budget|cost|price)/i.test(trimmed);
    return { words, vagueFound, hasDeadline, hasBudget };
  }, [requestText]);

  const applyResult = (result) => {
    setAnalysisResult(result);
    setEditableTitle(result.projectTitle);
    setEditableBrief(structuredClone(result.brief));
  };

  const runAnalysis = async (textToAnalyze) => {
    const trimmed = textToAnalyze.trim();
    if (trimmed.length < 5) {
      setError(
        'Please paste a client request (at least 5 characters) before analyzing.'
      );
      return;
    }

    setError('');
    setIsAnalyzing(true);

    try {
      const result = await analyzeClientRequest(trimmed);
      applyResult(result);
      setSessionHistory((prev) => [
        {
          id: `${Date.now()}`,
          title: result.projectTitle,
          requestText: trimmed,
          result,
          counts: {
            confirmed: result.requirements.filter((r) => r.status === 'Confirmed')
              .length,
            unclear: result.requirements.filter((r) => r.status === 'Unclear')
              .length,
            missing: result.requirements.filter((r) => r.status === 'Missing')
              .length,
          },
        },
        ...prev.filter((item) => item.requestText !== trimmed).slice(0, 5),
      ]);
    } catch (err) {
      setError(err.message || 'Unable to analyze request. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (pendingPreset && handledPresetRef.current !== pendingPreset) {
      handledPresetRef.current = pendingPreset;
      setRequestText(pendingPreset);
      runAnalysis(pendingPreset);
      onConsumePreset?.();
    } else if (!pendingPreset) {
      handledPresetRef.current = null;
    }
  }, [pendingPreset]);

  const handleLoadSample = (text = SAMPLE_REQUEST) => {
    setRequestText(text);
    setError('');
  };

  const handleClear = () => {
    setRequestText('');
    setAnalysisResult(null);
    setEditableBrief(null);
    setEditableTitle('');
    setError('');
    setWorkspaceTab('all');
  };

  const handleResetBrief = () => {
    if (!analysisResult) return;
    setEditableTitle(analysisResult.projectTitle);
    setEditableBrief(structuredClone(analysisResult.brief));
    onNotify?.('Reset brief to generated defaults', 'info');
  };

  const handleSaveDraft = () => {
    if (!analysisResult || !editableBrief) return;
    const updated = saveBriefDraft(currentUser?.id, {
      projectTitle: editableTitle,
      brief: editableBrief,
      analysisResult,
      requestText,
    });
    setSavedDrafts(updated);
    onNotify?.(`Saved brief draft "${editableTitle}"`);
  };

  const handleLoadDraft = (draft) => {
    setRequestText(draft.requestText || draft.analysisResult?.meta?.originalRequest || '');
    setAnalysisResult(draft.analysisResult);
    setEditableTitle(draft.projectTitle);
    setEditableBrief(structuredClone(draft.brief));
    onNotify?.(`Loaded draft "${draft.projectTitle}"`, 'info');
  };

  const handleDeleteDraft = (draftId) => {
    const updated = deleteSavedDraft(currentUser?.id, draftId);
    setSavedDrafts(updated);
    onNotify?.('Deleted saved draft', 'info');
  };

  const handleQuickCopyEmail = async () => {
    if (!analysisResult) return;
    const text = formatQuestionsAsEmail(
      analysisResult.clarificationQuestions,
      editableTitle,
      currentUser
    );
    await navigator.clipboard.writeText(text);
    onNotify?.('Copied client follow-up email draft');
  };

  const highPriorityCount = useMemo(
    () =>
      analysisResult?.clarificationQuestions?.filter(
        (q) => q.priority === 'High'
      ).length || 0,
    [analysisResult]
  );

  const showDemoBanner =
    analysisResult?.meta?.mode === 'demo' ||
    (!analysisResult && apiStatus && !apiStatus.geminiConfigured);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Workspace Top Command Banner */}
      <div className="no-print relative mb-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-violet-100/70 blur-3xl dark:bg-violet-600/20"
        />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {currentUser
                  ? `${currentUser.name} · ${currentUser.role}`
                  : 'BriefReady Scoping Studio'}
              </span>
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Project Request Analyzer &amp; Brief Studio
            </h1>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Convert unstructured client inquiries into evidence-verified
              requirements, an editable project brief, and a client-ready
              clarification email.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {analysisResult?.meta?.mode === 'gemini' && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Gemini AI ({analysisResult.meta.model || 'gemini-2.5-flash'})
                </span>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800">
              <span className="text-slate-400">Source: </span>
              <select
                value={projectChannel}
                onChange={(e) => setProjectChannel(e.target.value)}
                aria-label="Client message source"
                className="cursor-pointer bg-transparent font-semibold text-slate-800 focus:outline-none dark:text-slate-100"
              >
                <option className="dark:bg-slate-900" value="Email / Chat Request">
                  Email / Chat Request
                </option>
                <option className="dark:bg-slate-900" value="Discovery Call Notes">
                  Discovery Call Notes
                </option>
                <option className="dark:bg-slate-900" value="Freelance Marketplace">
                  Freelance Marketplace
                </option>
                <option className="dark:bg-slate-900" value="Client RFP / Doc">
                  Client RFP / Doc
                </option>
              </select>
            </div>

            {onOpenLogin && (
              <button
                type="button"
                onClick={onOpenLogin}
                className="cursor-pointer rounded-2xl border border-violet-200 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300 dark:hover:bg-violet-500/25"
              >
                {currentUser ? 'Switch User' : 'Sign In'}
              </button>
            )}
          </div>
        </div>
      </div>

      {showDemoBanner && (
        <div className="no-print mb-6">
          <DemoBanner disclaimer={analysisResult?.meta?.disclaimer} />
        </div>
      )}

      {/* Main Split Workspace Grid: Sidebar + Main Studio */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left Workspace Sidebar */}
        <aside className="no-print space-y-5 lg:col-span-4 xl:col-span-3">
          {/* Live Input Pre-Flight Inspector */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Radar className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Pre-Flight Input Scanner
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Live scoping signals detected before running AI.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-center">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-lg font-bold text-slate-900 dark:text-white">
                  {preflightSignals.words}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Words
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                  {preflightSignals.vagueFound.length}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Vague terms
                </p>
              </div>
            </div>

            {preflightSignals.vagueFound.length > 0 && (
              <div className="mt-3 rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-xs dark:border-orange-500/25 dark:bg-orange-500/10">
                <p className="font-semibold text-orange-800 dark:text-orange-300">
                  Subjective words spotted:
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {preflightSignals.vagueFound.map((word) => (
                    <span
                      key={word}
                      className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[11px] text-orange-900 dark:bg-orange-500/20 dark:text-orange-200"
                    >
                      “{word}”
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Timeline / deadline
                </span>
                <span
                  className={`font-semibold ${
                    preflightSignals.hasDeadline
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {preflightSignals.hasDeadline ? 'Mentioned' : 'Not detected'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Budget / pricing
                </span>
                <span
                  className={`font-semibold ${
                    preflightSignals.hasBudget
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {preflightSignals.hasBudget ? 'Mentioned' : 'Not detected'}
                </span>
              </div>
            </div>
          </div>

          {/* Preset Client Scenarios */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Client Request Templates
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Click any scenario to load it into the editor.
            </p>

            <div className="mt-3 space-y-2.5">
              {SAMPLE_PRESETS.map((preset) => {
                const isSelected = requestText.trim() === preset.text;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => handleLoadSample(preset.text)}
                    className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-violet-400 bg-violet-50/70 dark:border-violet-500/50 dark:bg-violet-500/15'
                        : 'border-slate-200 bg-slate-50/60 hover:border-violet-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-violet-500/40 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {preset.label}
                      </span>
                      <span className="rounded-full bg-violet-100/80 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                        {preset.tag}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {preset.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Session History (In-Memory Only) */}
          {sessionHistory.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Recent Session Analyses
                </h2>
              </div>
              <div className="mt-3 space-y-2">
                {sessionHistory.map((item) => {
                  const active =
                    analysisResult?.meta?.analyzedAt ===
                    item.result.meta.analyzedAt;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setRequestText(item.requestText);
                        applyResult(item.result);
                      }}
                      className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-violet-300 bg-violet-50/70 dark:border-violet-500/40 dark:bg-violet-500/15'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        <Clock className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                        <span className="truncate">{item.title}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-[10px] font-semibold">
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                          {item.counts.confirmed} Confirmed
                        </span>
                        <span className="rounded bg-orange-100 px-1.5 py-0.5 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
                          {item.counts.unclear} Unclear
                        </span>
                        <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                          {item.counts.missing} Missing
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Saved Brief Drafts (Opt-in per user) */}
          {savedDrafts.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Saved Brief Drafts
                </h2>
              </div>
              <div className="mt-3 space-y-2">
                {savedDrafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadDraft(draft)}
                      className="min-w-0 flex-1 cursor-pointer text-left"
                    >
                      <p className="truncate text-xs font-bold text-slate-900 hover:text-violet-700 dark:text-white dark:hover:text-violet-300">
                        {draft.projectTitle}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {new Date(draft.savedAt).toLocaleDateString()}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDraft(draft.id)}
                      aria-label={`Delete draft ${draft.projectTitle}`}
                      className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Classification Rules Reference */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Classification Rules
              </h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    Confirmed:
                  </strong>{' '}
                  Explicit &amp; specific with exact quote.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    Unclear:
                  </strong>{' '}
                  Subjective phrases like “simple” or “quickly”.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    Missing:
                  </strong>{' '}
                  Absent details marked “To Be Confirmed”.
                </span>
              </li>
            </ul>
          </div>
        </aside>

        {/* Right Main Studio Area */}
        <div className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Request Input Studio */}
          <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label
                  htmlFor="client-request-input"
                  className="text-sm font-bold text-slate-900 dark:text-white"
                >
                  Client Project Request ({projectChannel})
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Paste raw client messages below. BriefReady treats input as
                  untrusted data and never invents unstated requirements.
                </p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  requestText.length > MAX_CHARS
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-400'
                }`}
              >
                {requestText.length.toLocaleString()} /{' '}
                {MAX_CHARS.toLocaleString()} chars
              </span>
            </div>

            <textarea
              id="client-request-input"
              rows={6}
              maxLength={MAX_CHARS}
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              placeholder="Example: Build a simple shopping website with login, product pages and payment options."
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-violet-500 dark:focus:bg-slate-950"
            />

            {error && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleLoadSample(SAMPLE_REQUEST)}
                  disabled={isAnalyzing}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
                >
                  <FilePlus2 className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                  <span>Sample Request</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isAnalyzing || (!requestText && !analysisResult)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Clear &amp; New Analysis</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => runAnalysis(requestText)}
                disabled={isAnalyzing || requestText.trim().length === 0}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-600/25 transition-all hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Analyzing Request...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Analyze Request</span>
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Empty State Onboarding Studio Cards */}
          {!isAnalyzing && !analysisResult && (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  1. Evidence-Verified Matrix
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Every requirement is sorted into <strong>Confirmed</strong>,{' '}
                  <strong>Unclear</strong>, or <strong>Missing</strong> with
                  verbatim phrase highlights and a Brief Readiness Score.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                  <FileEdit className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  2. Split-View Brief Studio
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Edit deliverables, objectives, and timelines side-by-side with
                  a live executive document preview and Markdown export.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  3. Client Follow-Up Composer
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Filter prioritised clarification questions, tick off answered
                  items, and copy a ready-to-send client email in one click.
                </p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isAnalyzing && (
            <div className="rounded-2xl border border-violet-200 bg-white p-12 text-center shadow-xs dark:border-violet-500/30 dark:bg-slate-900">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 dark:bg-violet-500/15">
                <Loader2 className="h-6 w-6 animate-spin text-violet-600 dark:text-violet-400" />
              </div>
              <p className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                Extracting requirements and verifying source evidence...
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Classifying Confirmed, Unclear, and Missing details while
                preventing hallucinated assumptions.
              </p>
            </div>
          )}

          {/* Analysis Results & Multi-Studio Tabs */}
          {!isAnalyzing && analysisResult && editableBrief && (
            <div className="animate-fade-slide-up space-y-6">
              {/* Studio Mode Switcher Bar */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center gap-1.5">
                  {WORKSPACE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = workspaceTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setWorkspaceTab(tab.id)}
                        className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-violet-600 text-white shadow-xs'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {editableTitle}
                </span>
              </div>

              {/* Studio Views */}
              {workspaceTab === 'all' && (
                <div className="space-y-8">
                  <AnalysisResults
                    requirements={analysisResult.requirements}
                    originalRequest={analysisResult.meta.originalRequest}
                    highPriorityCount={highPriorityCount}
                    onCopyClientEmail={handleQuickCopyEmail}
                  />

                  <div className="grid items-start gap-6 xl:grid-cols-12">
                    <div className="xl:col-span-7">
                      <EditableBrief
                        projectTitle={editableTitle}
                        brief={editableBrief}
                        onTitleChange={setEditableTitle}
                        onBriefChange={setEditableBrief}
                        onReset={handleResetBrief}
                        onSaveDraft={handleSaveDraft}
                        onNotify={onNotify}
                        currentUser={currentUser}
                      />
                    </div>
                    <div className="xl:col-span-5">
                      <ClarificationQuestions
                        questions={analysisResult.clarificationQuestions}
                        projectTitle={editableTitle}
                        currentUser={currentUser}
                        onNotify={onNotify}
                      />
                    </div>
                  </div>
                </div>
              )}

              {workspaceTab === 'requirements' && (
                <AnalysisResults
                  requirements={analysisResult.requirements}
                  originalRequest={analysisResult.meta.originalRequest}
                  highPriorityCount={highPriorityCount}
                  onCopyClientEmail={handleQuickCopyEmail}
                />
              )}

              {workspaceTab === 'brief' && (
                <EditableBrief
                  key="brief-studio-split"
                  projectTitle={editableTitle}
                  brief={editableBrief}
                  onTitleChange={setEditableTitle}
                  onBriefChange={setEditableBrief}
                  onReset={handleResetBrief}
                  onSaveDraft={handleSaveDraft}
                  onNotify={onNotify}
                  currentUser={currentUser}
                  defaultMode="split"
                />
              )}

              {workspaceTab === 'followup' && (
                <ClarificationQuestions
                  key="followup-studio"
                  questions={analysisResult.clarificationQuestions}
                  projectTitle={editableTitle}
                  showEmailDraft
                  currentUser={currentUser}
                  onNotify={onNotify}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
