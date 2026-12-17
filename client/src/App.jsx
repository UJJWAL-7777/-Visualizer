import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import ProtectedRoute from './components/common/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

const AlgorithmsCatalogPage = lazy(() => import('./pages/AlgorithmsCatalogPage'));
const AlgorithmDetailPage = lazy(() => import('./pages/AlgorithmDetailPage'));
const ComparePage = lazy(() => import('./pages/ComparePage'));
const LearningPathsPage = lazy(() => import('./pages/LearningPathsPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const EngineDemoPage = lazy(() => import('./pages/EngineDemoPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fbfb] dark:bg-[#071015]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
        <span className="text-xs font-mono text-slate-500">Loading module...</span>
      </div>
    </div>
  );
}

export default function App() {
  const hydrateAuth = useAuthStore((s) => s.hydrateAuth);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/algorithms" element={<AlgorithmsCatalogPage />} />
          <Route path="/algorithms/:slug" element={<AlgorithmDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/learning-paths" element={<LearningPathsPage />} />
          <Route path="/engine-demo" element={<EngineDemoPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
