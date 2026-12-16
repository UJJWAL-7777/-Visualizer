import { Link } from 'react-router-dom';
import { Box } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-space-950/90 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Box className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-semibold text-slate-200">AlgoVerse 3D</span>
          <span className="text-slate-600">•</span>
          <span>Interactive 3D DSA Learning Platform</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/algorithms" className="hover:text-white transition-colors">
            Algorithms
          </Link>
          <a href="/#learning-paths" className="hover:text-white transition-colors">
            Learning Paths
          </a>
          <Link to="/login" className="hover:text-white transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}
