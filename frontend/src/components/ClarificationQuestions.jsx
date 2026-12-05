import { useMemo, useState } from 'react';
import { Check, Copy, HelpCircle, Mail } from 'lucide-react';
import {
  formatQuestionsAsEmail,
  formatQuestionsForCopy,
} from '../utils/formatters';

const PRIORITY_STYLES = {
  High: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300',
  Medium:
    'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-300',
  Low: 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export default function ClarificationQuestions({
  questions,
  projectTitle,
  showEmailDraft = false,
  currentUser = null,
  onNotify,
}) {
  const [checkedMap, setCheckedMap] = useState({});
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedMode, setCopiedMode] = useState(null); // 'all' | 'email'
  const [emailPanelOpen, setEmailPanelOpen] = useState(showEmailDraft);

  const filteredQuestions = useMemo(() => {
    if (priorityFilter === 'All') {
      return questions.map((q, idx) => ({ ...q, originalIndex: idx }));
    }
    return questions
      .map((q, idx) => ({ ...q, originalIndex: idx }))
      .filter((q) => q.priority === priorityFilter);
  }, [questions, priorityFilter]);

  const resolvedCount = Object.values(checkedMap).filter(Boolean).length;
  const pendingQuestions = useMemo(() => {
    const unchecked = questions.filter((_, idx) => !checkedMap[idx]);
    return unchecked.length > 0 ? unchecked : questions;
  }, [questions, checkedMap]);

  const generatedEmailDraft = useMemo(
    () => formatQuestionsAsEmail(pendingQuestions, projectTitle, currentUser),
    [pendingQuestions, projectTitle, currentUser]
  );

  const toggleChecked = (idx) => {
    setCheckedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyOne = async (question, idx) => {
    await navigator.clipboard.writeText(question);
    setCopiedIndex(idx);
    onNotify?.('Copied clarification question');
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const handleCopyAll = async () => {
    const text = formatQuestionsForCopy(questions, projectTitle);
    await navigator.clipboard.writeText(text);
    setCopiedMode('all');
    onNotify?.('Copied all clarification questions');
    setTimeout(() => setCopiedMode(null), 2000);
  };

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(generatedEmailDraft);
    setCopiedMode('email');
    onNotify?.('Copied client follow-up email draft');
    setTimeout(() => setCopiedMode(null), 2000);
  };

  return (
    <div className="no-print rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
            <HelpCircle className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Client Clarification Checklist
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {resolvedCount} of {questions.length} resolved
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEmailPanelOpen((prev) => !prev)}
            disabled={questions.length === 0}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              emailPanelOpen
                ? 'border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Mail className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <span>{emailPanelOpen ? 'Hide Email Draft' : 'Email Draft'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyAll}
            disabled={questions.length === 0}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300 dark:hover:bg-violet-500/25"
          >
            {copiedMode === 'all' ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied All</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy All</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Priority Filter Bar */}
      {questions.length > 0 && (
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/60 px-5 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriorityFilter(p)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  priorityFilter === p
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            Tick items once answered
          </span>
        </div>
      )}

      <div className="p-5 space-y-5">
        {filteredQuestions.length === 0 ? (
          <p className="text-sm italic text-slate-500 dark:text-slate-400">
            No {priorityFilter !== 'All' ? `${priorityFilter} priority ` : ''}
            clarification questions.
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredQuestions.map((item) => {
              const idx = item.originalIndex;
              const checked = Boolean(checkedMap[idx]);
              const badgeStyle =
                PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium;

              return (
                <li
                  key={idx}
                  className={`rounded-xl border p-3.5 transition-colors ${
                    checked
                      ? 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60'
                      : 'border-slate-200 bg-white hover:border-violet-200 dark:border-slate-800 dark:bg-slate-950/30 dark:hover:border-violet-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecked(idx)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500 dark:border-slate-600 dark:bg-slate-800"
                      />
                      <div>
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                        >
                          {item.priority} Priority
                        </span>
                        <p
                          className={`mt-1.5 text-sm leading-relaxed ${
                            checked
                              ? 'text-slate-400 line-through dark:text-slate-500'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {item.question}
                        </p>
                      </div>
                    </label>

                    <button
                      type="button"
                      onClick={() => handleCopyOne(item.question, idx)}
                      title="Copy question"
                      className="cursor-pointer shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
                    >
                      {copiedIndex === idx ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Live Client Follow-Up Email Composer */}
        {emailPanelOpen && questions.length > 0 && (
          <div className="rounded-xl border border-violet-200 bg-violet-50/40 p-4 dark:border-violet-500/30 dark:bg-violet-500/10">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">
                  Ready-to-Send Client Email Draft
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
              >
                {copiedMode === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-lg border border-violet-200/70 bg-white p-3 font-sans text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              {generatedEmailDraft}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
