import { FileCheck2 } from 'lucide-react';

export default function Logo({ size = 'md' }) {
  const iconBox =
    size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-violet-600 text-white flex items-center justify-center shadow-sm shadow-violet-600/25`}
      >
        <FileCheck2 className={iconSize} />
      </div>
      <span
        className={`${textSize} font-bold tracking-tight text-slate-900 dark:text-white`}
      >
        Brief
        <span className="text-violet-600 dark:text-violet-400">Ready</span>
      </span>
    </div>
  );
}
