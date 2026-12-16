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
      <section className="relative pt-14 pb-20 px-4 sm:px-6 max-w-[1440px] mx-auto w-full bg-radial-violet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-medium text-blue-300 mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive 3D DSA Education Platform
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Understand Algorithms in{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Living 3D
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-5 max-w-xl leading-relaxed">
              AlgoVerse 3D turns abstract data structures and algorithms into interactive,
              step-by-step 3D visualizations with synchronized code, complexity analysis, and
              reversible execution controls.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/algorithms" className="btn-primary px-6 py-3 text-base">
                <Play className="w-4 h-4" />
                Explore Algorithms
              </Link>
              <Link to="/register" className="btn-secondary px-6 py-3 text-base">
                Create Account
                <ArrowRight className="w-4 h-4" />
              </Link>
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
