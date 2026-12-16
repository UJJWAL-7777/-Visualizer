import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Compass, Flame, History, User as UserIcon } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import { useAuthStore } from '../store/authStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Today';

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <UserIcon className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">
                Welcome, {user?.name}
              </h1>
              <p className="text-sm text-slate-400">
                {user?.email} • Member since {joinedDate}
              </p>
            </div>
          </div>

          <Link to="/algorithms" className="btn-primary self-start sm:self-auto">
            <Compass className="w-4 h-4" />
            Explore Algorithms
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm mb-2">
              <span>Current Streak</span>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div className="font-display text-3xl font-bold text-white">
              {user?.streak?.current ?? 0} days
            </div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm mb-2">
              <span>Completed Topics</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display text-3xl font-bold text-white">0</div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center justify-between text-slate-400 text-sm mb-2">
              <span>Saved Bookmarks</span>
              <Bookmark className="w-4 h-4 text-blue-400" />
            </div>
            <div className="font-display text-3xl font-bold text-white">0</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-blue-400" />
              <h2 className="font-display text-lg font-semibold text-white">Recently Explored</h2>
            </div>
            <p className="text-sm text-slate-400">
              You have not explored any interactive 3D visualizations yet. Browse the catalog to begin!
            </p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bookmark className="w-5 h-5 text-violet-400" />
              <h2 className="font-display text-lg font-semibold text-white">Bookmarked Algorithms</h2>
            </div>
            <p className="text-sm text-slate-400">
              Bookmark algorithms you want to revisit. Your saved topics will appear here.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
