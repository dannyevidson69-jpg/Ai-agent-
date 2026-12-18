import {ArrowRight, Check, RotateCcw} from 'lucide-react';
import {
  APP_TYPE_OPTIONS,
  AppTypePreference,
  BUDGET_OPTIONS,
  BudgetTier,
  CodingTool,
  GOAL_OPTIONS,
  PLAN_PREFERENCE_OPTIONS,
  PlanPreference,
  SETUP_OPTIONS,
  SetupPreference,
  TECH_COMFORT_OPTIONS,
  TechComfortPreference,
  ToolMatch,
  UserGoal,
} from '../data/codingTools';

export type FinderMode = 'app-builder' | 'coding-stack';

interface FinderPanelProps {
  finderMode: FinderMode;
  onChangeFinderMode: (mode: FinderMode) => void;
  // Coding stack mode
  goal: UserGoal;
  budget: BudgetTier;
  setup: SetupPreference;
  onChangeGoal: (goal: UserGoal) => void;
  onChangeBudget: (budget: BudgetTier) => void;
  onChangeSetup: (setup: SetupPreference) => void;
  // App builder mode
  appType: AppTypePreference;
  techComfort: TechComfortPreference;
  planPref: PlanPreference;
  onChangeAppType: (appType: AppTypePreference) => void;
  onChangeTechComfort: (techComfort: TechComfortPreference) => void;
  onChangePlanPref: (planPref: PlanPreference) => void;
  onReset: () => void;
  rankedMatches: ToolMatch[];
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
  onInspectTool: (tool: CodingTool) => void;
}

export function FinderPanel({
  finderMode,
  onChangeFinderMode,
  goal,
  budget,
  setup,
  onChangeGoal,
  onChangeBudget,
  onChangeSetup,
  appType,
  techComfort,
  planPref,
  onChangeAppType,
  onChangeTechComfort,
  onChangePlanPref,
  onReset,
  rankedMatches,
  pinnedIds,
  onTogglePin,
  onInspectTool,
}: FinderPanelProps) {
  const hasActiveCriteria =
    finderMode === 'app-builder'
      ? appType !== 'any' || techComfort !== 'any' || planPref !== 'any'
      : goal !== 'any' || budget !== 'any' || setup !== 'any';

  const perfectMatches = rankedMatches.filter((m) => m.isPerfectMatch);
  const topRecommendations = (
    hasActiveCriteria && perfectMatches.length > 0
      ? perfectMatches
      : rankedMatches
  ).slice(0, 3);

  return (
    <section
      id="finder"
      aria-labelledby="finder-heading"
      className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1.5">
            Interactive Stack &amp; App Builder Finder
          </p>
          <h2
            id="finder-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Pick the single best platform to start with
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Switch between the Prompt-to-App Finder (app type, code comfort, free vs. paid) and the Coding Stack Finder (goal, INR budget, IDE/CLI setup).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <div
            role="tablist"
            aria-label="Finder mode"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={finderMode === 'app-builder'}
              onClick={() => onChangeFinderMode('app-builder')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                finderMode === 'app-builder'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Prompt-to-App Finder
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={finderMode === 'coding-stack'}
              onClick={() => onChangeFinderMode('coding-stack')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                finderMode === 'coding-stack'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Coding Stack (INR)
            </button>
          </div>

          {hasActiveCriteria && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Criteria Selector */}
      {finderMode === 'app-builder' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6 border-b border-slate-200">
          {/* App Type */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              01. App Type
            </span>
            <div className="space-y-2" role="radiogroup" aria-label="App type">
              {APP_TYPE_OPTIONS.map((opt) => {
                const active = appType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeAppType(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Comfort */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              02. Technical Comfort
            </span>
            <div
              className="space-y-2"
              role="radiogroup"
              aria-label="Technical comfort level"
            >
              {TECH_COMFORT_OPTIONS.map((opt) => {
                const active = techComfort === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeTechComfort(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Free vs Paid */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              03. Free vs. Paid Preference
            </span>
            <div
              className="space-y-2"
              role="radiogroup"
              aria-label="Free versus paid plan preference"
            >
              {PLAN_PREFERENCE_OPTIONS.map((opt) => {
                const active = planPref === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangePlanPref(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6 border-b border-slate-200">
          {/* Goal */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              01. Main Goal
            </span>
            <div className="space-y-2" role="radiogroup" aria-label="Main coding goal">
              {GOAL_OPTIONS.map((opt) => {
                const active = goal === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeGoal(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              02. Budget (INR)
            </span>
            <div className="space-y-2" role="radiogroup" aria-label="Monthly budget in INR">
              {BUDGET_OPTIONS.map((opt) => {
                const active = budget === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeBudget(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Setup */}
          <div>
            <span className="block text-xs font-semibold text-slate-900 mb-3">
              03. Preferred Setup
            </span>
            <div className="space-y-2" role="radiogroup" aria-label="Preferred development setup">
              {SETUP_OPTIONS.map((opt) => {
                const active = setup === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeSetup(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium whitespace-nowrap truncate">
                        {opt.label}
                      </span>
                      {active && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{opt.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Live Recommendations Output */}
      <div className="pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-sm font-semibold text-slate-900">
            {hasActiveCriteria
              ? perfectMatches.length > 0
                ? `Top matches for your selection (${perfectMatches.length} exact ${
                    perfectMatches.length === 1 ? 'fit' : 'fits'
                  })`
                : 'Closest available options across your filters'
              : finderMode === 'app-builder'
              ? 'Featured Prompt-to-App platforms'
              : 'Featured picks across coding workflows'}
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            Showing top {topRecommendations.length} of {rankedMatches.length} platforms
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topRecommendations.map(({tool, reasons, isPerfectMatch}) => {
            const isPinned = pinnedIds.includes(tool.id);
            return (
              <div
                key={tool.id}
                className="flex flex-col justify-between p-4 rounded-lg bg-slate-50/80 border border-slate-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="truncate">{tool.categoryLabel}</span>
                    {hasActiveCriteria && (
                      <span
                        className={`font-medium whitespace-nowrap shrink-0 ${
                          isPerfectMatch ? 'text-blue-700' : 'text-slate-600'
                        }`}
                      >
                        {isPerfectMatch ? 'Exact Match' : 'Partial Match'}
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-semibold text-slate-900 leading-snug">
                    {tool.name}
                  </h4>

                  <p className="text-xs font-mono tabular-nums text-slate-700 mt-1">
                    {finderMode === 'app-builder'
                      ? tool.usdDisplayPrice
                      : tool.inrDisplayPrice}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    {reasons.slice(0, 2).map((reason, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => onInspectTool(tool)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onTogglePin(tool.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isPinned
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isPinned ? 'Pinned' : 'Compare'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
