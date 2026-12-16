import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import ProtectedRoute from './components/common/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AlgorithmsCatalogPage from './pages/AlgorithmsCatalogPage';
import AlgorithmDetailPage from './pages/AlgorithmDetailPage';
import DashboardPage from './pages/DashboardPage';
import EngineDemoPage from './pages/EngineDemoPage';

export default function App() {
  const hydrateAuth = useAuthStore((s) => s.hydrateAuth);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/algorithms" element={<AlgorithmsCatalogPage />} />
        <Route path="/algorithms/:slug" element={<AlgorithmDetailPage />} />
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
    </BrowserRouter>
  );
}
