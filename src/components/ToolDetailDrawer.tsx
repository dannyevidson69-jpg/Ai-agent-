import {useEffect} from 'react';
import {ExternalLink, X} from 'lucide-react';
import {CodingTool} from '../data/codingTools';

interface ToolDetailDrawerProps {
  tool: CodingTool | null;
  isPinned: boolean;
  onClose: () => void;
  onTogglePin: (id: string) => void;
}

export function ToolDetailDrawer({
  tool,
  isPinned,
  onClose,
  onTogglePin,
}: ToolDetailDrawerProps) {
  useEffect(() => {
    if (!tool) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tool, onClose]);

  if (!tool) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full overflow-y-auto border-l border-slate-200 p-6 lg:p-8 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <p className="text-xs text-slate-500">
                {tool.categoryLabel}
                <span aria-hidden="true"> · </span>
                <span>{tool.provider}</span>
                {tool.formerName && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{tool.formerName}</span>
                  </>
                )}
              </p>
              <h2
                id="drawer-title"
                className="text-2xl font-semibold text-slate-900 mt-1"
              >
                {tool.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close tool details"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed mt-5">
            {tool.summary}
          </p>

          {/* Key Specs Grid */}
          <dl className="grid grid-cols-2 gap-4 mt-6 py-5 border-y border-slate-200 text-xs">
            <div>
              <dt className="text-slate-500">Starting Price (USD)</dt>
              <dd className="font-mono font-medium text-slate-900 mt-1 tabular-nums">
                {tool.usdDisplayPrice}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">India Pricing (INR)</dt>
              <dd className="font-mono font-medium text-slate-900 mt-1 tabular-nums">
                {tool.inrDisplayPrice}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Database, Auth &amp; Hosting</dt>
              <dd className="font-medium text-slate-900 mt-1">
                {tool.autoDbAuthDeploy}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Source Code &amp; GitHub</dt>
              <dd className="font-medium text-slate-900 mt-1">
                {tool.githubExport}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Setup Environment</dt>
              <dd className="font-medium text-slate-900 mt-1">
                {tool.setupLabel}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Free Tier Scope</dt>
              <dd className="text-slate-800 mt-1">
                {tool.freeTierSummary}
              </dd>
            </div>
          </dl>

          {/* Highlights */}
          <div className="mt-6">
            <h3 className="text-xs font-semibold text-slate-900 mb-3">
              Key Capabilities &amp; Pricing Notes
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {tool.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="leading-relaxed border-b border-slate-100 pb-2 last:border-b-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {tool.ecosystemNote && (
            <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-900">
                2026 Ecosystem Update
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {tool.ecosystemNote}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-6 mt-8 border-t border-slate-200">
          <button
            type="button"
            onClick={() => onTogglePin(tool.id)}
            className={`px-4 py-2.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
              isPinned
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
            }`}
          >
            {isPinned ? 'Pinned in Compare' : 'Pin to Compare'}
          </button>

          <a
            href={tool.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <span>Open Official Site</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
