import {ExternalLink, Plus, X} from 'lucide-react';
import {CODING_TOOLS, CodingTool} from '../data/codingTools';

interface ComparisonMatrixProps {
  pinnedIds: string[];
  onRemovePin: (id: string) => void;
  onReplacePin: (index: number, newId: string) => void;
  onAddPin: (id: string) => void;
  onApplyPreset: (ids: string[]) => void;
  onInspectTool: (tool: CodingTool) => void;
}

const PRESETS: Array<{label: string; ids: string[]}> = [
  {
    label: 'Top 5 Prompt-to-App',
    ids: ['lovable', 'bolt-new', 'replit-agent', 'base44', 'emergent'],
  },
  {
    label: 'No-Code & UI Builders',
    ids: ['v0-vercel', 'softr', 'bubble', 'base44'],
  },
  {
    label: 'All-in-One Apps',
    ids: ['chatgpt', 'gemini-antigravity', 'claude-code'],
  },
  {
    label: 'Local IDE & CLI Agents',
    ids: ['grok-build', 'claude-code', 'gemini-antigravity', 'github-copilot', 'cline'],
  },
];

export function ComparisonMatrix({
  pinnedIds,
  onRemovePin,
  onReplacePin,
  onAddPin,
  onApplyPreset,
  onInspectTool,
}: ComparisonMatrixProps) {
  const pinnedTools = pinnedIds
    .map((id) => CODING_TOOLS.find((t) => t.id === id))
    .filter((t): t is CodingTool => Boolean(t));

  const unpinnedTools = CODING_TOOLS.filter((t) => !pinnedIds.includes(t.id));

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Side-by-Side Comparison Matrix
          </p>
          <h2
            id="compare-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Compare pricing, database/auth setup, and code export
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Pin up to 5 platforms from the directory or load a curated comparison cohort.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onApplyPreset(preset.ids)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {pinnedTools.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-medium text-slate-900">
            No platforms pinned for comparison
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Load a preset cohort above or pin platforms from the directory.
          </p>
          <button
            type="button"
            onClick={() =>
              onApplyPreset(['lovable', 'bolt-new', 'replit-agent', 'base44', 'emergent'])
            }
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Load Top 5 Prompt-to-App Agents
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-6 lg:-mx-8 px-6 lg:px-8 pt-4">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 w-44 text-xs font-semibold text-slate-500 align-top">
                  Dimension
                </th>
                {pinnedTools.map((tool, index) => (
                  <th
                    key={tool.id}
                    className="py-3 px-3 min-w-[185px] align-top"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="min-w-0 flex-1">
                        <label className="sr-only" htmlFor={`compare-select-${index}`}>
                          Select tool for column {index + 1}
                        </label>
                        <select
                          id={`compare-select-${index}`}
                          value={tool.id}
                          onChange={(e) => onReplacePin(index, e.target.value)}
                          className="w-full text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                          {CODING_TOOLS.map((candidate) => (
                            <option
                              key={candidate.id}
                              value={candidate.id}
                              disabled={
                                candidate.id !== tool.id && pinnedIds.includes(candidate.id)
                              }
                            >
                              {candidate.name}
                            </option>
                          ))}
                        </select>
                        <div className="mt-1.5 text-xs font-normal text-slate-500 truncate">
                          {tool.provider}
                          {tool.formerName ? ` · ${tool.formerName}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemovePin(tool.id)}
                        aria-label={`Remove ${tool.name} from comparison`}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </th>
                ))}
                {pinnedTools.length < 5 && unpinnedTools.length > 0 && (
                  <th className="py-3 pl-3 min-w-[160px] align-top">
                    <div className="flex items-center gap-1.5">
                      <Plus className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                      <select
                        aria-label="Add another platform to compare"
                        value=""
                        onChange={(e) => {
                          if (e.target.value) onAddPin(e.target.value);
                        }}
                        className="w-full text-xs font-medium text-slate-600 bg-white border border-dashed border-slate-300 rounded-lg px-2.5 py-1.5 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        <option value="">Add tool...</option>
                        {unpinnedTools.map((candidate) => (
                          <option key={candidate.id} value={candidate.id}>
                            {candidate.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 text-sm">
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Category
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3 text-xs text-slate-800">
                    {tool.categoryLabel}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Starting Price (USD)
                </td>
                {pinnedTools.map((tool) => (
                  <td
                    key={tool.id}
                    className="py-3.5 px-3 font-mono text-xs font-medium text-slate-900 tabular-nums"
                  >
                    {tool.usdDisplayPrice}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  India Pricing (INR)
                </td>
                {pinnedTools.map((tool) => (
                  <td
                    key={tool.id}
                    className="py-3.5 px-3 font-mono text-xs text-slate-700 tabular-nums"
                  >
                    {tool.inrDisplayPrice}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Database, Auth &amp; Hosting
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3 text-xs text-slate-800 leading-relaxed">
                    {tool.autoDbAuthDeploy}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Source Code &amp; GitHub
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3 text-xs text-slate-800 leading-relaxed">
                    {tool.githubExport}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Setup Environment
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3 text-xs text-slate-800">
                    {tool.setupLabel}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Best For
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3 text-xs text-slate-700 leading-relaxed">
                    {tool.bestFor}
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="py-3.5 pr-4 text-xs font-medium text-slate-500">
                  Actions
                </td>
                {pinnedTools.map((tool) => (
                  <td key={tool.id} className="py-3.5 px-3">
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => onInspectTool(tool)}
                        className="text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap"
                      >
                        Profile
                      </button>
                      <a
                        href={tool.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 whitespace-nowrap"
                      >
                        <span>Site</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </td>
                ))}
                {pinnedTools.length < 5 && <td />}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
