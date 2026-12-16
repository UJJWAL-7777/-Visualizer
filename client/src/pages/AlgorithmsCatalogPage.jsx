import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Clock, Cpu, Filter, Search } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import { algorithmService } from '../services/algorithmService';
import { DSA_CATEGORIES } from '../data/dsaCatalog';

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export default function AlgorithmsCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [algorithms, setAlgorithms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const difficulty = searchParams.get('difficulty') || '';

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    let active = true;
    async function load() {
      setIsLoading(true);
      setError('');
      try {
        const { items } = await algorithmService.list({
          search: search || undefined,
          category: category || undefined,
          difficulty: difficulty || undefined,
          limit: 50,
        });
        if (active) setAlgorithms(items);
      } catch (err) {
        if (active) setError('Could not load algorithms from the server.');
      } finally {
        if (active) setIsLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [search, category, difficulty]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', searchInput.trim());
  };

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-white">Algorithm Catalog</h1>
          <p className="text-slate-400 mt-1">
            Browse algorithms across all 12 DSA categories. Interactive 3D visualizers launch progressively starting in Phase 2.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4 mb-8 flex flex-col lg:flex-row gap-3">
          <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search algorithms (e.g. Dijkstra, Binary Search, Knapsack)..."
                className="input-field pl-10"
              />
            </div>
            <button type="submit" className="btn-primary px-4">
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Filter className="w-3.5 h-3.5" />
            </div>
            <select
              value={category}
              onChange={(e) => updateParam('category', e.target.value)}
              aria-label="Filter by category"
              className="input-field w-auto text-sm py-2"
            >
              <option value="">All Categories</option>
              {DSA_CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => updateParam('difficulty', e.target.value)}
              aria-label="Filter by difficulty"
              className="input-field w-auto text-sm py-2"
            >
              <option value="">All Difficulties</option>
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            {(search || category || difficulty) && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="text-xs text-blue-400 hover:text-blue-300 px-2 py-1"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="glass-card p-6 border-rose-500/30 text-rose-300 text-sm mb-6">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 h-52 animate-pulse bg-slate-900/40" />
            ))}
          </div>
        ) : algorithms.length === 0 ? (
          <div className="glass-card p-10 text-center text-slate-400">
            No algorithms matched your current filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {algorithms.map((algo) => {
              const cardInner = (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {algo.category}
                      </span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded-md border ${
                          algo.isImplemented
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        {algo.isImplemented ? 'Interactive 3D' : 'Coming Soon'}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {algo.title}
                    </h2>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">{algo.description}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      {algo.complexity?.timeAverage}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-violet-400" />
                      {algo.complexity?.space}
                    </span>
                    {algo.isImplemented ? (
                      <span className="inline-flex items-center gap-1 text-blue-400">
                        Visualize <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span>{algo.difficulty}</span>
                    )}
                  </div>
                </>
              );

              return algo.isImplemented ? (
                <Link
                  key={algo._id || algo.slug}
                  to={`/algorithms/${algo.slug}`}
                  className="glass-card-hover p-6 flex flex-col justify-between group"
                >
                  {cardInner}
                </Link>
              ) : (
                <div
                  key={algo._id || algo.slug}
                  className="glass-card p-6 flex flex-col justify-between opacity-85"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
