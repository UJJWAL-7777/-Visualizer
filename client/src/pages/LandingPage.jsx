import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Hero3DPreview from '../components/landing/Hero3DPreview';
import {
  CTASection,
  ExploreSection,
  FeaturesSection,
  LearningPathsSection,
  StatsSection,
} from '../components/landing/LandingSections';

export default function LandingPage() {
  return (
    <AppLayout>
      <section className="relative pt-14 pb-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-500/10 border border-teal-200/80 dark:border-teal-500/30 text-xs font-medium text-teal-700 dark:text-teal-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Interactive 3D DSA Education Platform
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Understand Algorithms in{' '}
              <span className="text-teal-600 dark:text-teal-400">
                Living 3D.
              </span>
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg mt-5 max-w-xl leading-relaxed">
              AlgoVerse 3D turns abstract data structures and algorithms into interactive,
              step-by-step 3D visualizations with synchronized code, complexity analysis, and
              reversible execution controls.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/algorithms" className="btn-primary px-6 py-3 text-sm sm:text-base">
                <Play className="w-4 h-4" />
                Explore Algorithms
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/engine-demo" className="btn-secondary px-6 py-3 text-sm sm:text-base">
                Open 3D Engine
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="font-display text-xl font-bold text-slate-900 dark:text-white">12</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">DSA Categories</div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-slate-900 dark:text-white">18+</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Live Visualizers</div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-slate-900 dark:text-white">O(1)</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Step Replay</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <Hero3DPreview />
          </motion.div>
        </div>
      </section>

      <StatsSection />
      <ExploreSection />
      <FeaturesSection />
      <LearningPathsSection />
      <CTASection />
    </AppLayout>
  );
}
