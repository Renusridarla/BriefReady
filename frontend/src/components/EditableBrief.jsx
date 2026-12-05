import { useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Columns2,
  Copy,
  Download,
  Eye,
  FileEdit,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { formatBriefForCopy } from '../utils/formatters';

function EditableStringList({
  label,
  items,
  onChange,
  placeholder,
  emptyMessage,
}) {
  const handleItemChange = (index, value) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const handleRemove = (index) => {
    onChange(items.filter((_, idx) => idx !== index));
  };

  const handleAdd = () => {
    onChange([...items, '']);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </label>
        <button
          type="button"
          onClick={handleAdd}
          className="cursor-pointer inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-500/15"
        >
          <Plus className="h-3.5 w-3.5" />
          Add item
        </button>
      </div>

      {items.length === 0 ? (
        <p className="mt-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs italic text-slate-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-400">
          {emptyMessage}
        </p>
      ) : (
        <div className="mt-2 space-y-2">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handleItemChange(index, e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => handleRemove(index)}
                aria-label={`Remove ${label} item`}
                className="cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BriefDocumentPreview({ projectTitle, brief, currentUser }) {
  const renderList = (items, emptyText) =>
    items && items.length > 0 ? (
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    ) : (
      <p className="mt-1.5 text-sm italic text-slate-400 dark:text-slate-500">
        {emptyText}
      </p>
    );

  const today = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="print-brief-sheet space-y-5 p-6">
      <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Project Brief Document
          </span>
          <span className="text-[11px] text-slate-400">
            {currentUser && !currentUser.isGuest
              ? `Prepared by ${currentUser.name} (${currentUser.role}) · ${today}`
              : `Generated ${today}`}
          </span>
        </div>
        <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
          {projectTitle || 'Untitled Project Brief'}
        </h2>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Project Overview
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {brief.overview || 'To Be Confirmed'}
        </p>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Project Objectives
        </h4>
        {renderList(brief.objectives, 'To Be Confirmed')}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Confirmed Deliverables
          </h4>
          {renderList(brief.deliverables, 'To Be Confirmed')}
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Confirmed Features
          </h4>
          {renderList(brief.features, 'To Be Confirmed')}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Technical Constraints
        </h4>
        {renderList(
          brief.technicalConstraints,
          'None explicitly stated in the client request.'
        )}
      </div>

      <div className="grid gap-4 rounded-xl border border-violet-100 bg-violet-50/40 p-4 sm:grid-cols-2 dark:border-violet-500/20 dark:bg-violet-500/10">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Project Timeline
          </h4>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {brief.timeline || 'To Be Confirmed'}
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Additional Requirements
          </h4>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {brief.additionalRequirements || 'To Be Confirmed'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EditableBrief({
  projectTitle,
  brief,
  onTitleChange,
  onBriefChange,
  onReset,
  onSaveDraft,
  onNotify,
  currentUser = null,
  defaultMode = 'edit',
}) {
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState(defaultMode); // 'edit' | 'preview' | 'split'

  const handleCopyBrief = async () => {
    const formatted = formatBriefForCopy(projectTitle, brief);
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    onNotify?.('Copied complete brief to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadBrief = () => {
    const formatted = formatBriefForCopy(projectTitle, brief);
    const blob = new Blob([formatted], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (projectTitle || 'project-brief')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    link.href = url;
    link.download = `${safeName || 'project-brief'}.md`;
    link.click();
    URL.revokeObjectURL(url);
    onNotify?.(`Downloaded ${safeName || 'project-brief'}.md`);
  };

  const handlePrintPdf = () => {
    if (mode === 'edit') {
      setMode('preview');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  const updateField = (field, value) => {
    onBriefChange({ ...brief, [field]: value });
  };

  const editorPanel = (
    <div className="no-print space-y-5 p-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Project Title
        </label>
        <input
          type="text"
          value={projectTitle}
          onChange={(e) => onTitleChange(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Project Overview
        </label>
        <textarea
          rows={3}
          value={brief.overview}
          onChange={(e) => updateField('overview', e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <EditableStringList
        label="Project Objectives"
        items={brief.objectives}
        onChange={(val) => updateField('objectives', val)}
        placeholder="Enter project objective..."
        emptyMessage="No objectives listed."
      />

      <EditableStringList
        label="Confirmed Deliverables"
        items={brief.deliverables}
        onChange={(val) => updateField('deliverables', val)}
        placeholder="Enter confirmed deliverable..."
        emptyMessage="No confirmed deliverables extracted."
      />

      <EditableStringList
        label="Confirmed Features"
        items={brief.features}
        onChange={(val) => updateField('features', val)}
        placeholder="Enter confirmed feature..."
        emptyMessage="No confirmed features extracted."
      />

      <EditableStringList
        label="Technical Constraints (Explicitly Stated Only)"
        items={brief.technicalConstraints}
        onChange={(val) => updateField('technicalConstraints', val)}
        placeholder="Enter technical constraint..."
        emptyMessage="None explicitly stated in the client request."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Project Timeline
          </label>
          <input
            type="text"
            value={brief.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Additional Requirements
          </label>
          <input
            type="text"
            value={brief.additionalRequirements}
            onChange={(e) =>
              updateField('additionalRequirements', e.target.value)
            }
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
            <FileEdit className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Generated Project Brief
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Confirmed scope only — edit inline, preview, or export PDF
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Edit / Split / Preview Toggle */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('edit')}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'edit'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Pencil className="h-3 w-3" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setMode('split')}
              className={`hidden xl:inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'split'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Columns2 className="h-3 w-3" />
              Split
            </button>
            <button
              type="button"
              onClick={() => setMode('preview')}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'preview'
                  ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Eye className="h-3 w-3" />
              Preview
            </button>
          </div>

          {onSaveDraft && (
            <button
              type="button"
              onClick={onSaveDraft}
              title="Save Brief Draft to your account"
              className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-300"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            title="Reset edits"
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            title="Save PDF / Print Brief"
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBrief}
            title="Download Markdown (.md)"
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-violet-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied Brief</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Brief</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Guardrail Note */}
      <div className="no-print mx-5 mt-4 flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50/70 px-3.5 py-2 text-xs text-violet-900 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-200">
        <ShieldAlert className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
        <span>
          Assumptions are never added as confirmed scope. Unresolved fields
          remain <strong>To Be Confirmed</strong>.
        </span>
      </div>

      {mode === 'preview' ? (
        <BriefDocumentPreview
          projectTitle={projectTitle}
          brief={brief}
          currentUser={currentUser}
        />
      ) : mode === 'split' ? (
        <div className="grid divide-y divide-slate-100 xl:grid-cols-2 xl:divide-x xl:divide-y-0 dark:divide-slate-800">
          <div>{editorPanel}</div>
          <div className="bg-slate-50/40 dark:bg-slate-950/40">
            <BriefDocumentPreview
              projectTitle={projectTitle}
              brief={brief}
              currentUser={currentUser}
            />
          </div>
        </div>
      ) : (
        editorPanel
      )}
    </div>
  );
}
