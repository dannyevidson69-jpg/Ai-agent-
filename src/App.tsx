import {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  LayoutGrid,
  Search,
  Table2,
  X,
} from 'lucide-react';
import {
  AppTypePreference,
  BudgetTier,
  CATEGORY_OPTIONS,
  CODING_TOOLS,
  CodingTool,
  PlanPreference,
  REFERENCE_SOURCES,
  SetupPreference,
  TechComfortPreference,
  ToolCategory,
  UserGoal,
  matchAppBuilders,
  matchTools,
} from './data/codingTools';
import {FinderMode, FinderPanel} from './components/FinderPanel';
import {ComparisonMatrix} from './components/ComparisonMatrix';
import {ToolDetailDrawer} from './components/ToolDetailDrawer';

type ViewMode = 'cards' | 'table';
type SortMode = 'match' | 'price-asc' | 'name-asc';

const DEFAULT_PINNED_IDS = [
  'lovable',
  'bolt-new',
  'replit-agent',
  'base44',
  'emergent',
];
const STORAGE_KEY = 'agentcompass_pinned_tools_v2';

function loadInitialPins(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PINNED_IDS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (id): id is string =>
          typeof id === 'string' && CODING_TOOLS.some((tool) => tool.id === id)
      );
      return valid.slice(0, 5);
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PINNED_IDS;
}

export default function App() {
  const [finderMode, setFinderMode] = useState<FinderMode>('app-builder');

  // Coding Stack Finder state
  const [goal, setGoal] = useState<UserGoal>('any');
  const [budget, setBudget] = useState<BudgetTier>('any');
  const [setup, setSetup] = useState<SetupPreference>('any');

  // Prompt-to-App Finder state
  const [appType, setAppType] = useState<AppTypePreference>('any');
  const [techComfort, setTechComfort] = useState<TechComfortPreference>('any');
  const [planPref, setPlanPref] = useState<PlanPreference>('any');

  // Directory filters
  const [activeCategory, setActiveCategory] = useState<'all' | ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [freeTierOnly, setFreeTierOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('match');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');

  const [pinnedIds, setPinnedIds] = useState<string[]>(loadInitialPins);
  const [inspectedTool, setInspectedTool] = useState<CodingTool | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pinnedIds));
    } catch {
      // Ignore storage errors
    }
  }, [pinnedIds]);

  const rankedMatches = useMemo(() => {
    if (finderMode === 'app-builder') {
      return matchAppBuilders(CODING_TOOLS, appType, techComfort, planPref);
    }
    return matchTools(CODING_TOOLS, goal, budget, setup);
  }, [finderMode, appType, techComfort, planPref, goal, budget, setup]);

  const filteredDirectory = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = rankedMatches.filter(({tool}) => {
      if (activeCategory !== 'all' && tool.category !== activeCategory) {
        return false;
      }
      if (freeTierOnly && !tool.hasFreeTier) {
        return false;
      }
      if (!query) return true;

      const searchable = [
        tool.name,
        tool.formerName ?? '',
        tool.provider,
        tool.categoryLabel,
        tool.summary,
        tool.bestFor,
        tool.setupLabel,
        tool.autoDbAuthDeploy,
        tool.githubExport,
        tool.inrDisplayPrice,
        tool.usdDisplayPrice,
        ...tool.highlights,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => {
        const priceA = a.tool.inrStartingPrice ?? Number.MAX_SAFE_INTEGER;
        const priceB = b.tool.inrStartingPrice ?? Number.MAX_SAFE_INTEGER;
        return priceA - priceB;
      });
    }

    if (sortMode === 'name-asc') {
      return [...list].sort((a, b) => a.tool.name.localeCompare(b.tool.name));
    }

    return list;
  }, [rankedMatches, activeCategory, freeTierOnly, searchQuery, sortMode]);

  const handleTogglePin = (id: string) => {
    setPinnedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 5) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleReplacePin = (index: number, newId: string) => {
    setPinnedIds((prev) => {
      const next = [...prev];
      next[index] = newId;
      return next;
    });
  };

  const handleAddPin = (id: string) => {
    setPinnedIds((prev) => {
      if (prev.includes(id) || prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  const handleResetFinder = () => {
    if (finderMode === 'app-builder') {
      setAppType('any');
      setTechComfort('any');
      setPlanPref('any');
    } else {
      setGoal('any');
      setBudget('any');
      setSetup('any');
    }
  };

  const handleResetDirectory = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setFreeTierOnly(false);
    setSortMode('match');
  };

  const scrollToCompare = () => {
    const el = document.getElementById('compare');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<'all' | ToolCategory, number> = {
      all: CODING_TOOLS.length,
      'browser-builder': 0,
      'no-code-builder': 0,
      'all-in-one': 0,
      'agent-editor': 0,
    };
    for (const tool of CODING_TOOLS) {
      counts[tool.category] += 1;
    }
    return counts;
  }, []);

  const hasActiveFinder =
    finderMode === 'app-builder'
      ? appType !== 'any' || techComfort !== 'any' || planPref !== 'any'
      : goal !== 'any' || budget !== 'any' || setup !== 'any';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            AgentCompass
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#finder"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Finder
            </a>
            <a
              href="#directory"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Directory
            </a>
            <a
              href="#compare"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Compare
            </a>
            <a
              href="#sources"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sources
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={scrollToCompare}
              className="px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Compare ({pinnedIds.length}/5)
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-10">
        {/* Hero Overview */}
        <section aria-labelledby="hero-heading" className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              Prompt-to-App Builders · No-Code Platforms · Local IDE &amp; CLI Agents
            </p>
            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.12] text-balance"
            >
              Compare AI app builders, coding agents, and developer platforms
            </h1>
            <p className="text-base text-slate-600 leading-relaxed mt-3 max-w-2xl">
              Evaluate full-stack prompt-to-app platforms like Lovable, Bolt.new, Replit Agent, Base44, and Emergent alongside Next.js UI agents, visual no-code builders, and local IDE tools.
            </p>
          </div>

          {/* 4-Column Landscape Strip */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <dt className="text-xs text-slate-500">Platforms Indexed</dt>
              <dd className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                {CODING_TOOLS.length}
              </dd>
              <dd className="text-xs text-slate-600 mt-0.5">
                Builders, no-code, chat &amp; IDEs
              </dd>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <dt className="text-xs text-slate-500">Prompt-to-App Starting</dt>
              <dd className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                $16–$25<span className="text-sm font-normal text-slate-500">/mo</span>
              </dd>
              <dd className="text-xs text-slate-600 mt-0.5">
                Base44, Replit, Emergent, Lovable, Bolt
              </dd>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <dt className="text-xs text-slate-500">India INR Entry &amp; Pro</dt>
              <dd className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                ₹399–₹1,999
              </dd>
              <dd className="text-xs text-slate-600 mt-0.5">
                ChatGPT Go/Plus &amp; Gemini AI Pro
              </dd>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <dt className="text-xs text-slate-500">Free-Tier Coverage</dt>
              <dd className="text-2xl font-semibold text-slate-900 mt-1 font-mono tabular-nums">
                {CODING_TOOLS.filter((t) => t.hasFreeTier).length}/{CODING_TOOLS.length}
              </dd>
              <dd className="text-xs text-slate-600 mt-0.5">
                Include starter or open BYO tiers
              </dd>
            </div>
          </dl>
        </section>

        {/* Interactive Recommender */}
        <FinderPanel
          finderMode={finderMode}
          onChangeFinderMode={setFinderMode}
          goal={goal}
          budget={budget}
          setup={setup}
          onChangeGoal={setGoal}
          onChangeBudget={setBudget}
          onChangeSetup={setSetup}
          appType={appType}
          techComfort={techComfort}
          planPref={planPref}
          onChangeAppType={setAppType}
          onChangeTechComfort={setTechComfort}
          onChangePlanPref={setPlanPref}
          onReset={handleResetFinder}
          rankedMatches={rankedMatches}
          pinnedIds={pinnedIds}
          onTogglePin={handleTogglePin}
          onInspectTool={setInspectedTool}
        />

        {/* Full Directory Section */}
        <section id="directory" aria-labelledby="directory-heading" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2
                id="directory-heading"
                className="text-2xl font-semibold tracking-tight text-slate-900"
              >
                Complete Platforms &amp; Agents Directory
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Browse by workflow category, search database/GitHub capabilities, and pin up to 5 platforms to compare.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'cards'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Table</span>
              </button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_OPTIONS.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {cat.label} ({categoryCounts[cat.id]})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Base44, Bolt.new, Supabase, Next.js, GitHub export, or pricing..."
                  aria-label="Search AI coding tools and app builders"
                  className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-blue-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-pressed={freeTierOnly}
                  onClick={() => setFreeTierOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    freeTierOnly
                      ? 'bg-blue-50 border-blue-600 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {freeTierOnly && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>Free Tier Only</span>
                </button>

                <label htmlFor="sort-select" className="sr-only">
                  Sort tools
                </label>
                <select
                  id="sort-select"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <option value="match">Sort: Finder Relevance</option>
                  <option value="price-asc">Sort: Lowest Starting Price</option>
                  <option value="name-asc">Sort: Name A–Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Directory Results */}
          {filteredDirectory.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-medium text-slate-900">
                No matching platforms found
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Try clearing your search term or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={handleResetDirectory}
                className="mt-4 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                Reset Directory Filters
              </button>
            </div>
          ) : viewMode === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDirectory.map(({tool, isPerfectMatch}) => {
                const isPinned = pinnedIds.includes(tool.id);

                return (
                  <article
                    key={tool.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="truncate">
                          {tool.categoryLabel}
                          <span aria-hidden="true"> · </span>
                          {tool.provider}
                        </span>
                        {hasActiveFinder && isPerfectMatch && (
                          <span className="font-medium text-blue-700 whitespace-nowrap shrink-0">
                            Matches Finder
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-semibold text-slate-900 mt-2 leading-snug">
                        {tool.name}
                        {tool.formerName && (
                          <span className="block text-xs font-normal text-slate-500 mt-0.5">
                            ({tool.formerName})
                          </span>
                        )}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                        {tool.summary}
                      </p>

                      <dl className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs">
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-slate-500 shrink-0">Starting Price</dt>
                          <dd className="font-mono font-medium text-slate-900 text-right tabular-nums">
                            {tool.usdDisplayPrice}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-slate-500 shrink-0">India (INR)</dt>
                          <dd className="font-mono text-slate-700 text-right tabular-nums">
                            {tool.inrDisplayPrice}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-slate-500 shrink-0">DB &amp; Auth</dt>
                          <dd className="text-slate-800 text-right truncate">
                            {tool.autoDbAuthDeploy}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-slate-500 shrink-0">Export</dt>
                          <dd className="text-slate-800 text-right truncate">
                            {tool.githubExport}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => setInspectedTool(tool)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-800 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                      >
                        <span>Inspect Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTogglePin(tool.id)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                          isPinned
                            ? 'bg-slate-900 text-white hover:bg-slate-800'
                            : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {isPinned ? 'Pinned' : 'Compare'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Platform &amp; Provider</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">DB, Auth &amp; Hosting</th>
                      <th className="py-3 px-4">Code &amp; GitHub</th>
                      <th className="py-3 px-4 text-right">Starting Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredDirectory.map(({tool}) => {
                      const isPinned = pinnedIds.includes(tool.id);
                      return (
                        <tr
                          key={tool.id}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => setInspectedTool(tool)}
                              className="text-left group focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                              <span className="font-semibold text-slate-900 group-hover:text-blue-700">
                                {tool.name}
                              </span>
                              <span className="block text-xs text-slate-500">
                                {tool.provider}
                                {tool.formerName ? ` · ${tool.formerName}` : ''}
                              </span>
                            </button>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                            {tool.categoryLabel}
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-700">
                            {tool.autoDbAuthDeploy}
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-700">
                            {tool.githubExport}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-xs text-slate-900 tabular-nums whitespace-nowrap">
                            <span>{tool.usdDisplayPrice}</span>
                            <span className="block text-[11px] text-slate-500">
                              {tool.inrDisplayPrice}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setInspectedTool(tool)}
                                className="px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-blue-700"
                              >
                                Details
                              </button>
                              <button
                                type="button"
                                onClick={() => handleTogglePin(tool.id)}
                                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                                  isPinned
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                                }`}
                              >
                                {isPinned ? 'Pinned' : 'Compare'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Side-by-Side Comparison Matrix */}
        <ComparisonMatrix
          pinnedIds={pinnedIds}
          onRemovePin={(id) =>
            setPinnedIds((prev) => prev.filter((item) => item !== id))
          }
          onReplacePin={handleReplacePin}
          onAddPin={handleAddPin}
          onApplyPreset={(ids) => setPinnedIds(ids.slice(0, 5))}
          onInspectTool={setInspectedTool}
        />

        {/* Ecosystem Context & Cited Sources */}
        <section
          id="sources"
          aria-labelledby="sources-heading"
          className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6"
        >
          <div className="border-b border-slate-200 pb-5">
            <h2
              id="sources-heading"
              className="text-2xl font-semibold tracking-tight text-slate-900"
            >
              Landscape Notes &amp; Reference Guides
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              How prompt-to-app builders, no-code visual platforms, and local IDE agents differ—plus the industry roundups cited across this catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-slate-200">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Prompt-to-App vs. Chatbots
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                Unlike standard chatbots, platforms like Lovable, Bolt.new, Replit Agent, Base44, and Emergent generate the code, wire databases and authentication, and deploy a live URL automatically.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                No-Code vs. Source Export
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                Softr and Bubble let teams generate business apps and edit visually without touching source code, whereas Lovable, Base44, v0, and Replit Agent support exporting React/Next.js code to GitHub.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Local IDE &amp; India Pricing Shifts
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                For existing local repos, Google Antigravity (AI Pro ~₹1,950/mo after the Oct 2026 Code Assist phase-out), Cursor/Grok Build, and Claude Code lead multi-file workflows alongside ChatGPT Go (₹399/mo) &amp; Plus (₹1,999/mo).
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-3">
              Cited Guides &amp; Directories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {REFERENCE_SOURCES.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{source.publisher}</p>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700 mt-0.5 truncate">
                      {source.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{source.topic}</p>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>AgentCompass — AI App Builders, Coding Agents &amp; Developer Index</p>
          <div className="flex items-center gap-6">
            <a href="#finder" className="hover:text-slate-900 transition-colors">
              Finder
            </a>
            <a href="#directory" className="hover:text-slate-900 transition-colors">
              Directory
            </a>
            <a href="#compare" className="hover:text-slate-900 transition-colors">
              Compare Matrix
            </a>
            <a href="#sources" className="hover:text-slate-900 transition-colors">
              Sources
            </a>
          </div>
        </div>
      </footer>

      <ToolDetailDrawer
        tool={inspectedTool}
        isPinned={inspectedTool ? pinnedIds.includes(inspectedTool.id) : false}
        onClose={() => setInspectedTool(null)}
        onTogglePin={handleTogglePin}
      />
    </div>
  );
}
