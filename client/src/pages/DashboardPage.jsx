import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  CheckCircle2,
  Compass,
  Flame,
  History,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AppLayout from '../components/layout/AppLayout';
import { useAuthStore } from '../store/authStore';
import { userProgressService } from '../services/userProgressService';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadDashboard = async () => {
    setIsLoading(true);
    try {
      const data = await userProgressService.getDashboard();
      setDashboard(data);
    } catch {
      setDashboard(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleRemoveBookmark = async (slug) => {
    try {
      await userProgressService.removeBookmark(slug);
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              stats: {
                ...prev.stats,
                bookmarksCount: Math.max(0, (prev.stats?.bookmarksCount || 1) - 1),
              },
              bookmarks: prev.bookmarks.filter((b) => b.algorithmId?.slug !== slug),
            }
          : prev
      );
    } catch {
      // ignore transient error
    }
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Today';

  const stats = dashboard?.stats || {
    currentStreak: user?.streak?.current ?? 0,
    longestStreak: user?.streak?.longest ?? 0,
    completedCount: 0,
    inProgressCount: 0,
    bookmarksCount: 0,
  };

  const recentlyExplored = dashboard?.recentlyExplored || [];
  const bookmarks = dashboard?.bookmarks || [];
  const categoryAnalytics = dashboard?.categoryAnalytics || [];

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <UserIcon className="w-7 h-7 keep-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Welcome, {user?.name}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {user?.email} • Member since {joinedDate}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link to="/learning-paths" className="btn-secondary">
              Learning Paths
            </Link>
            <Link to="/algorithms" className="btn-primary">
              <Compass className="w-4 h-4" />
              Explore Algorithms
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
              <span>Current Streak</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <div className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {stats.currentStreak} days
            </div>
            <div className="text-xs text-slate-400 mt-1">Longest: {stats.longestStreak} days</div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
              <span>Completed Topics</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {stats.completedCount}
            </div>
            <div className="text-xs text-slate-400 mt-1">In progress: {stats.inProgressCount}</div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
              <span>Saved Bookmarks</span>
              <Bookmark className="w-4 h-4 text-teal-500" />
            </div>
            <div className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              {stats.bookmarksCount}
            </div>
          </div>
        </div>

        {categoryAnalytics.length > 0 && (
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-teal-500" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Progress by DSA Category
              </h2>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryAnalytics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} />
                  <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="explored" name="Explored" fill="#0284c7" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-teal-500" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Recently Explored
              </h2>
            </div>
            {isLoading ? (
              <p className="text-sm text-slate-400">Loading recent activity...</p>
            ) : recentlyExplored.length === 0 ? (
              <p className="text-sm text-slate-500">
                You have not explored any interactive 3D visualizations yet. Browse the catalog to begin!
              </p>
            ) : (
              <ul className="space-y-2.5">
                {recentlyExplored.map((item) => {
                  const algo = item.algorithmId;
                  if (!algo) return null;
                  return (
                    <li
                      key={item._id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60"
                    >
                      <div>
                        <Link
                          to={`/algorithms/${algo.slug}`}
                          className="font-medium text-sm text-slate-900 dark:text-white hover:text-teal-600"
                        >
                          {algo.title}
                        </Link>
                        <div className="text-xs text-slate-500">
                          {algo.category} • {item.progressPercentage}%
                        </div>
                      </div>
                      <Link
                        to={`/algorithms/${algo.slug}`}
                        className="text-xs font-medium text-teal-600 dark:text-teal-400 inline-flex items-center gap-1"
                      >
                        Resume <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-cyan-500" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Bookmarked Algorithms
              </h2>
            </div>
            {isLoading ? (
              <p className="text-sm text-slate-400">Loading bookmarks...</p>
            ) : bookmarks.length === 0 ? (
              <p className="text-sm text-slate-500">
                Bookmark algorithms you want to revisit. Your saved topics will appear here.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {bookmarks.map((bm) => {
                  const algo = bm.algorithmId;
                  if (!algo) return null;
                  return (
                    <li
                      key={bm._id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60"
                    >
                      <div>
                        <Link
                          to={`/algorithms/${algo.slug}`}
                          className="font-medium text-sm text-slate-900 dark:text-white hover:text-teal-600"
                        >
                          {algo.title}
                        </Link>
                        <div className="text-xs text-slate-500">{algo.category}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveBookmark(algo.slug)}
                        aria-label={`Remove bookmark ${algo.title}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
