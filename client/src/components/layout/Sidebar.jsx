import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronRight, Layers } from 'lucide-react';
import { DSA_CATEGORIES } from '../../data/dsaCatalog';

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';

  const handleSelectCategory = (categoryName) => {
    navigate(`/algorithms?category=${encodeURIComponent(categoryName)}`);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-72 shrink-0 glass-panel border-t-0 border-l-0 border-b-0 border-r border-slate-800/80 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>DSA Categories</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/algorithms')}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            View All
          </button>
        </div>

        <ul className="space-y-1">
          {DSA_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <li key={cat.name}>
                <button
                  type="button"
                  onClick={() => handleSelectCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-all ${
                    isActive
                      ? 'bg-blue-500/15 text-white border border-blue-500/40 shadow-sm shadow-blue-500/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <span className="truncate font-medium">{cat.name}</span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? 'text-blue-400 translate-x-0.5' : 'text-slate-500'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
