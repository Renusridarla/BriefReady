import { Info } from 'lucide-react';

export default function DemoBanner({ disclaimer }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <div>
        <span className="font-semibold">Demo Mode Active (Sample Analysis): </span>
        <span>
          {disclaimer ||
            'No GEMINI_API_KEY is configured on the backend, so BriefReady is displaying deterministic sample analysis rather than live Gemini AI output. Add your key to backend/.env for real AI analysis.'}
        </span>
      </div>
    </div>
  );
}
