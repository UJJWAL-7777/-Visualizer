import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Layers } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { useAuthStore } from '../store/authStore';
import { userProgressService } from '../services/userProgressService';

const STRUCTURED_PATHS = [
  {
    id: 'beginner-dsa',
    title: 'Beginner DSA',
    level: 'Beginner',
    description: 'Build strong foundations with arrays, searching, basic sorting, and linked lists.',
    slugs: [
      'linear-search',
      'binary-search',
      'two-pointers',
      'sliding-window',
      'prefix-sum',
      'bubble-sort',
      'selection-sort',
      'insertion-sort',
      'singly-linked-list',
      'stack',
      'queue',
      'factorial',
    ],
  },
  {
    id: 'searching-sorting',
    title: 'Searching and Sorting',
    level: 'Beginner → Intermediate',
    description: 'Master binary search variants, divide-and-conquer sorts, and linear-time sorting.',
    slugs: [
      'linear-search',
      'binary-search',
      'binary-search-on-answer',
      'bubble-sort',
      'selection-sort',
      'insertion-sort',
      'merge-sort',
      'quick-sort',
      'heap-sort',
      'counting-sort',
      'radix-sort',
      'bucket-sort',
      'shell-sort',
    ],
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    level: 'Intermediate',
    description: 'Understand linked lists, monotonic structures, heaps, hash tables, and tries.',
    slugs: [
      'singly-linked-list',
      'doubly-linked-list',
      'circular-linked-list',
      'monotonic-stack',
      'monotonic-queue',
      'priority-queue',
      'heap',
      'trie',
      'hash-table-chaining',
      'collision-resolution',
    ],
  },
  {
    id: 'trees-graphs',
    title: 'Trees and Graphs',
    level: 'Intermediate',
    description: 'Visualize traversals, self-balancing trees, shortest paths, and MST algorithms.',
    slugs: [
      'binary-tree',
      'binary-search-tree',
      'avl-tree',
      'red-black-tree',
      'bfs',
      'dfs',
      'dijkstra',
      'bellman-ford',
      'prim',
      'kruskal',
      'topological-sort',
    ],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    level: 'Intermediate → Advanced',
    description: 'Transition from recursion trees to memoization tables and optimal DP states.',
    slugs: [
      'fibonacci-recursion',
      'fibonacci-dp',
      'climbing-stairs',
      'zero-one-knapsack',
      'unbounded-knapsack',
      'coin-change',
      'lcs',
      'lis',
      'matrix-chain-multiplication',
      'grid-dp',
      'dp-on-trees',
    ],
  },
  {
    id: 'interview-prep',
    title: 'Interview Preparation',
    level: 'All Levels',
    description: 'High-frequency coding interview patterns with step-by-step code synchronization.',
    slugs: [
      'two-pointers',
      'sliding-window',
      'kadane-algorithm',
      'linked-list-reversal',
      'cycle-detection',
      'merge-two-sorted-lists',
      'monotonic-stack',
      'dijkstra',
      'topological-sort',
      'n-queens',
      'word-search',
      'coin-change',
      'xor-problems',
    ],
  },
  {
    id: 'advanced-algorithms',
    title: 'Advanced Algorithms',
    level: 'Advanced',
    description: 'Segment trees, Fenwick trees, DSU, LCA, KMP, and Heavy-Light Decomposition.',
    slugs: [
      'segment-tree',
      'fenwick-tree',
      'kmp-algorithm',
      'z-algorithm',
      'manacher-algorithm',
      'disjoint-set-union',
      'sparse-table',
      'lowest-common-ancestor',
      'heavy-light-decomposition',
    ],
  },
];

export default function LearningPathsPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [completedSlugs, setCompletedSlugs] = useState(new Set());

  useEffect(() => {
    if (!isAuthenticated) {
      setCompletedSlugs(new Set());
      return;
    }
    userProgressService
      .getDashboard()
      .then((data) => {
        const done = new Set(
          (data.recentlyExplored || [])
            .filter((p) => p.completionStatus === 'completed' && p.algorithmId?.slug)
            .map((p) => p.algorithmId.slug)
        );
        setCompletedSlugs(done);
      })
      .catch(() => {});
  }, [isAuthenticated]);

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Guided Curriculum
            </span>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2.5">
              <Layers className="w-7 h-7 text-teal-500" />
              Structured Learning Paths
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Follow ordered topic roadmaps and track your completion across all 7 DSA tracks.
            </p>
          </div>
          <Link to="/algorithms" className="btn-secondary">
            <Compass className="w-4 h-4" />
            Full Catalog
          </Link>
        </div>

        <div className="space-y-6">
          {STRUCTURED_PATHS.map((path) => {
            const doneCount = path.slugs.filter((s) => completedSlugs.has(s)).length;
            const pct = Math.round((doneCount / path.slugs.length) * 100);

            return (
              <div key={path.id} className="glass-card p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-teal-500/15 text-teal-700 dark:text-teal-300">
                        {path.level}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {path.slugs.length} topics
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {path.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {path.description}
                    </p>
                  </div>

                  <div className="min-w-[160px] text-right">
                    <div className="text-xs font-mono text-slate-500 mb-1">
                      {isAuthenticated ? `${doneCount} / ${path.slugs.length} completed (${pct}%)` : 'Sign in to track'}
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {path.slugs.map((slug, idx) => {
                    const algo = ALGORITHM_REGISTRY[slug];
                    const isDone = completedSlugs.has(slug);
                    return (
                      <Link
                        key={slug}
                        to={`/algorithms/${slug}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                          isDone
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500/50'
                        }`}
                      >
                        <span className="font-mono text-slate-400">{idx + 1}.</span>
                        <span>{algo?.title || slug}</span>
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <ArrowRight className="w-3 h-3 text-slate-400" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
