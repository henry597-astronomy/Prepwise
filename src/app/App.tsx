import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/db/schema';
import { useConnectivity } from '@/hooks/useConnectivity';
import { BottomNav } from '@/components/BottomNav';
import { StatusStrip } from '@/components/StatusStrip';
import { AppErrorBoundary } from '@/components/AppErrorBoundary';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { PracticePage } from '@/features/practice/PracticePage';
import { ProfilePage } from '@/features/profiles/ProfilePage';
import { AuthPage, clearLocalSession, hasLocalSession } from '@/features/auth/AuthPage';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { ResourcesPage } from '@/features/resources/ResourcesPage';

function Shell({ onLogout }: { onLogout: () => void }) {
  const isOnline = useConnectivity();
  const pendingCount = useLiveQuery(() => db.syncQueue.where('status').equals('pending').count(), [], 0) ?? 0;
  const failedCount = useLiveQuery(() => db.syncQueue.where('status').equals('failed').count(), [], 0) ?? 0;
  const cloudConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

  useEffect(() => {
    document.documentElement.dataset.connection = isOnline ? 'online' : 'offline';
  }, [isOnline]);

  return <div className="app-frame">
    <div className="app-glow" aria-hidden="true" />
    <StatusStrip isOnline={isOnline} pendingCount={pendingCount} failedCount={failedCount} cloudConfigured={cloudConfigured} />
    <main className="app-main"><AppErrorBoundary><Outlet context={{ onLogout }} /></AppErrorBoundary></main>
    <BottomNav />
    <FloatingAssistant />
  </div>;
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(hasLocalSession);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('prepwise-theme') as 'dark' | 'light') ?? 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('prepwise-theme', theme);
  }, [theme]);

  if (!authenticated) return <AuthPage onAuthenticated={() => setAuthenticated(true)} />;

  function logout() {
    clearLocalSession();
    setAuthenticated(false);
  }

  return <BrowserRouter>
    <Routes>
      <Route element={<Shell onLogout={logout} />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/exams" element={<ResourcesPage />} />
        <Route path="/profile" element={<ProfilePage theme={theme} onThemeChange={setTheme} onLogout={logout} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>;
}
