import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Gauge,
  ListChecks,
  Mail,
  Quote,
  Search,
  XCircle,
} from 'lucide-react';

const CATEGORY_CONFIG = {
  Confirmed: {
    label: 'Confirmed',
    subtitle: 'Explicitly stated and sufficiently specific',
    icon: CheckCircle2,
    badgeClass:
      'border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300',
    cardBorder: 'border-emerald-200/90 dark:border-emerald-500/25',
    sectionHeaderBg:
      'bg-emerald-50/80 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/25',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    dotColor: 'bg-emerald-500',
    countBg:
      'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:text-emerald-300',
  },
  Unclear: {
    label: 'Unclear',
    subtitle: 'Mentioned but subjective or insufficiently defined',
    icon: AlertTriangle,
    badgeClass:
      'border-orange-200 bg-orange-100 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/20 dark:text-orange-300',
    cardBorder: 'border-orange-200/90 dark:border-orange-500/25',
    sectionHeaderBg:
      'bg-orange-50/80 border-orange-200 dark:bg-orange-500/10 dark:border-orange-500/25',
    iconColor: 'text-orange-600 dark:text-orange-400',
    dotColor: 'bg-orange-500',
    countBg:
      'bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-500/15 dark:border-orange-500/30 dark:text-orange-300',
  },
  Missing: {
    label: 'Missing',
    subtitle: 'Important information absent from the request',
    icon: XCircle,
    badgeClass:
      'border-rose-200 bg-rose-100 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/20 dark:text-rose-300',
    cardBorder: 'border-rose-200/90 dark:border-rose-500/25',
    sectionHeaderBg:
      'bg-rose-50/80 border-rose-200 dark:bg-rose-500/10 dark:border-rose-500/25',
    iconColor: 'text-rose-600 dark:text-rose-400',
    dotColor: 'bg-rose-500',
    countBg:
      'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/15 dark:border-rose-500/30 dark:text-rose-300',
  },
};

function makeCardId(reqName) {
  return `req-${reqName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function HighlightedRequest({
  originalRequest,
  requirements,
  onJumpToRequirement,
}) {
  const segments = useMemo(() => {
    if (!originalRequest) return [];

    const highlights = [];
    for (const req of requirements) {
      if (!req.sourcePhrase || req.status === 'Missing') continue;
      const idx = originalRequest
        .toLowerCase()
        .indexOf(req.sourcePhrase.toLowerCase());
      if (idx !== -1) {
        highlights.push({
          start: idx,
          end: idx + req.sourcePhrase.length,
          status: req.status,
          name: req.name,
        });
      }
    }

    highlights.sort((a, b) => a.start - b.start);

    const nonOverlapping = [];
    let cursor = 0;
    for (const h of highlights) {
      if (h.start >= cursor) {
        nonOverlapping.push(h);
        cursor = h.end;
      }
    }

    const parts = [];
    let pos = 0;
    for (const h of nonOverlapping) {
      if (h.start > pos) {
        parts.push({
          text: originalRequest.slice(pos, h.start),
          status: null,
        });
      }
      parts.push({
        text: originalRequest.slice(h.start, h.end),
        status: h.status,
        name: h.name,
      });
      pos = h.end;
    }
    if (pos < originalRequest.length) {
      parts.push({
        text: originalRequest.slice(pos),
        status: null,
      });
    }
    return parts;
  }, [originalRequest, requirements]);

  return (
    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-200">
      {segments.map((part, index) => {
        if (!part.status) {
          return <span key={index}>{part.text}</span>;
        }
        const style =
          part.status === 'Confirmed'
            ? 'bg-emerald-100 text-emerald-900 decoration-emerald-500 hover:bg-emerald-200 dark:bg-emerald-500/25 dark:text-emerald-200 dark:decoration-emerald-400 dark:hover:bg-emerald-500/40'
            : 'bg-orange-100 text-orange-900 decoration-orange-500 hover:bg-orange-200 dark:bg-orange-500/25 dark:text-orange-200 dark:decoration-orange-400 dark:hover:bg-orange-500/40';
        return (
          <button
            key={index}
            type="button"
            onClick={() => onJumpToRequirement(part.name)}
            title={`Jump to ${part.status}: ${part.name}`}
            className={`cursor-pointer rounded px-1 py-0.5 font-medium underline decoration-2 underline-offset-2 transition-colors ${style}`}
          >
            {part.text}
          </button>
        );
      })}
    </p>
  );
}

function RequirementCard({ req, isHighlighted }) {
  const cfg = CATEGORY_CONFIG[req.status] || CATEGORY_CONFIG.Unclear;
  const Icon = cfg.icon;

  return (
    <div
      id={makeCardId(req.name)}
      className={`rounded-xl border ${cfg.cardBorder} bg-white p-4 shadow-2xs transition-all hover:shadow-sm dark:bg-slate-900/90 ${
        isHighlighted
          ? 'ring-2 ring-violet-500 ring-offset-2 dark:ring-offset-slate-900'
          : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.iconColor}`} />
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            {req.name}
          </h4>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.badgeClass}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotColor}`} />
          {req.status}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {req.description}
      </p>

      <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
        <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
          <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <div>
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Source phrase:{' '}
            </span>
            {req.sourcePhrase ? (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                “{req.sourcePhrase}”
              </span>
            ) : (
              <span className="italic text-slate-400 dark:text-slate-500">
                null (not mentioned in original request)
              </span>
            )}
          </div>
        </div>

        <p className="text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Reason:{' '}
          </span>
          {req.reason}
        </p>
      </div>
    </div>
  );
}

export default function AnalysisResults({
  requirements,
  originalRequest,
  highPriorityCount = 0,
  onCopyClientEmail,
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedName, setHighlightedName] = useState(null);

  const filteredRequirements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return requirements;
    return requirements.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        (r.sourcePhrase && r.sourcePhrase.toLowerCase().includes(q)) ||
        r.reason.toLowerCase().includes(q)
    );
  }, [requirements, searchQuery]);

  const allGrouped = useMemo(() => {
    return {
      Confirmed: requirements.filter((r) => r.status === 'Confirmed'),
      Unclear: requirements.filter((r) => r.status === 'Unclear'),
      Missing: requirements.filter((r) => r.status === 'Missing'),
    };
  }, [requirements]);

  const grouped = useMemo(() => {
    return {
      Confirmed: filteredRequirements.filter((r) => r.status === 'Confirmed'),
      Unclear: filteredRequirements.filter((r) => r.status === 'Unclear'),
      Missing: filteredRequirements.filter((r) => r.status === 'Missing'),
    };
  }, [filteredRequirements]);

  const totalCount = requirements.length;
  const confirmedPct = totalCount
    ? Math.round((allGrouped.Confirmed.length / totalCount) * 100)
    : 0;
  const unclearPct = totalCount
    ? Math.round((allGrouped.Unclear.length / totalCount) * 100)
    : 0;
  const missingPct = Math.max(0, 100 - confirmedPct - unclearPct);

  const readinessLabel =
    confirmedPct >= 70
      ? {
          text: 'Strong Scope Clarity',
          tip: 'Scope is well-defined—confirm remaining timeline details before kickoff.',
          tone: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-500/15 dark:border-emerald-500/30',
        }
      : confirmedPct >= 40
        ? {
            text: 'Clarification Needed',
            tip:
              highPriorityCount > 0
                ? `Ask the ${highPriorityCount} High-Priority question${highPriorityCount > 1 ? 's' : ''} before quoting.`
                : 'Clarify open items with the client before locking scope.',
            tone: 'text-amber-800 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-500/15 dark:border-amber-500/30',
          }
        : {
            text: 'High Ambiguity',
            tip: 'Send the clarification checklist first—too many core specs are missing.',
            tone: 'text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-300 dark:bg-rose-500/15 dark:border-rose-500/30',
          };

  const handleJumpToRequirement = (reqName) => {
    setActiveTab('All');
    setSearchQuery('');
    setHighlightedName(reqName);
    setTimeout(() => {
      const el = document.getElementById(makeCardId(reqName));
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
    setTimeout(() => setHighlightedName(null), 2200);
  };

  const categoriesToShow =
    activeTab === 'All' ? ['Confirmed', 'Unclear', 'Missing'] : [activeTab];

  return (
    <section className="no-print space-y-6">
      {/* Clarity Score + Action Bar + Metrics Strip */}
      <div className="grid gap-4 xl:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gauge className="h-4.5 w-4.5 text-violet-600 dark:text-violet-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Brief Readiness Score
              </h3>
            </div>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${readinessLabel.tone}`}
            >
              {readinessLabel.text}
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {confirmedPct}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              of identified scope is confirmed
            </span>
          </div>

          <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              style={{ width: `${confirmedPct}%` }}
              className="bg-emerald-500 transition-all"
              title={`Confirmed: ${confirmedPct}%`}
            />
            <div
              style={{ width: `${unclearPct}%` }}
              className="bg-orange-400 transition-all"
              title={`Unclear: ${unclearPct}%`}
            />
            <div
              style={{ width: `${missingPct}%` }}
              className="bg-rose-400 transition-all"
              title={`Missing: ${missingPct}%`}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {readinessLabel.tip}
            </p>
            {onCopyClientEmail && (
              <button
                type="button"
                onClick={onCopyClientEmail}
                className="cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-violet-50 px-2.5 py-1.5 text-[11px] font-semibold text-violet-700 transition-colors hover:bg-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:hover:bg-violet-500/25"
              >
                <Mail className="h-3 w-3" />
                <span>Copy Client Email</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:col-span-7">
          <button
            type="button"
            onClick={() => setActiveTab('All')}
            className={`cursor-pointer rounded-2xl border p-4 text-left shadow-xs transition-all ${
              activeTab === 'All'
                ? 'border-violet-300 bg-violet-50/50 ring-2 ring-violet-500/15 dark:border-violet-500/40 dark:bg-violet-500/15'
                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total
              </span>
              <ListChecks className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {totalCount}
            </p>
          </button>

          {(['Confirmed', 'Unclear', 'Missing']).map((status) => {
            const cfg = CATEGORY_CONFIG[status];
            const Icon = cfg.icon;
            return (
              <button
                key={status}
                type="button"
                onClick={() =>
                  setActiveTab((prev) => (prev === status ? 'All' : status))
                }
                className={`cursor-pointer rounded-2xl border p-4 text-left shadow-xs transition-all ${
                  activeTab === status
                    ? `${cfg.countBg} ring-2 ring-violet-500/20`
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {status}
                  </span>
                  <Icon className={`h-4 w-4 ${cfg.iconColor}`} />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                  {allGrouped[status].length}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Original Request with Interactive Click-to-Jump Highlights */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Original Client Request (Click highlighted evidence to inspect)
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-200 dark:bg-emerald-500/40" />
              Confirmed
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-orange-200 dark:bg-orange-500/40" />
              Unclear
            </span>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/70">
          <HighlightedRequest
            originalRequest={originalRequest}
            requirements={requirements}
            onJumpToRequirement={handleJumpToRequirement}
          />
        </div>
      </div>

      {/* Category Filter Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Requirement Classification Breakdown
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Evidence-backed separation of confirmed scope, ambiguous phrases,
            and missing information.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter requirements..."
              className="w-48 rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            {['All', 'Confirmed', 'Unclear', 'Missing'].map((tab) => {
              const count =
                tab === 'All' ? totalCount : allGrouped[tab].length;
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-violet-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Three Distinct Category Sections */}
      <div className="space-y-5">
        {categoriesToShow.map((status) => {
          const cfg = CATEGORY_CONFIG[status];
          const Icon = cfg.icon;
          const items = grouped[status];

          return (
            <div
              key={status}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 ${cfg.sectionHeaderBg}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-5 w-5 ${cfg.iconColor}`} />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {cfg.label} Requirements
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {cfg.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.badgeClass}`}
                >
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="p-4 sm:p-5">
                {items.length === 0 ? (
                  <p className="text-sm italic text-slate-500 dark:text-slate-400">
                    {searchQuery
                      ? `No ${status} requirements match "${searchQuery}".`
                      : `No requirements classified as ${status}.`}
                  </p>
                ) : (
                  <div className="grid gap-3.5 md:grid-cols-2">
                    {items.map((req, idx) => (
                      <RequirementCard
                        key={`${status}-${idx}`}
                        req={req}
                        isHighlighted={highlightedName === req.name}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
