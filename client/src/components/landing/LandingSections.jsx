import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  PlayCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DSA_CATEGORIES, LEARNING_PATHS } from '../../data/dsaCatalog';

export function ExploreSection() {
  return (
    <section id="explore" className="py-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
            Complete Curriculum
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
            Explore 12 DSA Categories
          </h2>
          <p className="text-slate-400 mt-2 max-w-2xl">
            From foundational arrays and sorting to self-balancing trees, graph shortest paths, and dynamic programming.
          </p>
        </div>
        <Link to="/algorithms" className="btn-secondary self-start md:self-auto">
          Browse Full Catalog
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {DSA_CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.03 }}
          >
            <Link
              to={`/algorithms?category=${encodeURIComponent(cat.name)}`}
              className="block h-full glass-card-hover p-5 group relative"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-500/15 border border-teal-200/70 dark:border-teal-500/30 flex items-center justify-center group-hover:scale-105 transition-transform`}
                >
                  <Layers className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                </div>
                <span className="font-mono text-lg font-semibold text-slate-300 dark:text-slate-700">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400">
                {cat.short}
              </span>
              <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors mt-0.5">
                {cat.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {cat.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-teal-600 dark:text-teal-400">
                Explore category <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function LearningPathsSection() {
  return (
    <section id="learning-paths" className="py-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
      <div className="mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-violet-400">
          Structured Roadmaps
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Guided Learning Paths
        </h2>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Follow curated topic sequences designed to build intuition step by step without gaps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {LEARNING_PATHS.map((path) => (
          <div key={path.title} className="glass-card-hover p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  {path.level}
                </span>
                <span className="text-xs font-mono text-slate-400">{path.topicsCount} topics</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{path.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{path.description}</p>
            </div>
            <Link
              to={`/algorithms?search=${encodeURIComponent(path.title.split(' ')[0])}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              Explore Path <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: Cpu,
    title: 'Event-Driven 3D Engine',
    description:
      'Reusable Three.js & React Three Fiber renderers translate structured algorithm events into smooth, deterministic 3D animations.',
  },
  {
    icon: PlayCircle,
    title: 'Reversible Step Execution',
    description:
      'Play, pause, step forward, step backward, and scrub execution speed without corrupting state.',
  },
  {
    icon: Code2,
    title: 'Multi-Language Code Sync',
    description:
      'Follow synchronized line-by-line highlights in C++, Java, Python, and JavaScript alongside beginner-friendly explanations.',
  },
  {
    icon: GitBranch,
    title: 'Interactive Playground',
    description:
      'Test custom arrays, trees, and weighted graphs, and compare algorithms side-by-side on identical inputs.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
          Built for Deep Understanding
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
          Why Learn in AlgoVerse 3D?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((feat) => {
          const Icon = feat.icon;
          return (
            <div key={feat.title} className="glass-card p-6">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white">{feat.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{feat.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const PLATFORM_STATS = [
  { label: 'DSA Categories', value: '12', icon: Layers },
  { label: 'Learning Paths', value: '7', icon: BookOpen },
  { label: 'Code Languages', value: '4', icon: Code2 },
  { label: 'Adaptive Render', value: '3D + 2D', icon: Zap },
];

export function StatsSection() {
  return (
    <section className="py-12 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
      <div className="glass-panel rounded-3xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {PLATFORM_STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <Icon className="w-5 h-5 text-violet-400 mb-2" />
              <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-xs font-medium text-blue-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Start Visualizing Today
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Stop Memorizing Code. Start Seeing Algorithms.
          </h2>
          <p className="text-slate-300 mt-3">
            Create a free account to track your progress, bookmark key algorithms, and master DSA visually.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register" className="btn-primary px-6 py-3">
              Create Free Account
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/algorithms" className="btn-secondary px-6 py-3">
              Explore Catalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
