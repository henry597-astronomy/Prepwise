import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { BottomNav } from '@/components/BottomNav';
import { AppErrorBoundary } from '@/components/AppErrorBoundary';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { PracticePage } from '@/features/practice/PracticePage';
import { ProfilePage } from '@/features/profiles/ProfilePage';
import { AuthPage, clearLocalSession, hasLocalSession } from '@/features/auth/AuthPage';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { isPetAvatar, isPetTheme, type PetAvatar, type PetTheme } from '@/components/petPreferences';
import { ResourcesPage } from '@/features/resources/ResourcesPage';
import { SettingsPage, type TextSize } from '@/features/settings/SettingsPage';

type PetPreferences = {
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
};

function Shell({ onLogout, petAvatar, petTheme }: { onLogout: () => void; petAvatar: PetAvatar; petTheme: PetTheme }) {
  return <div className="app-frame">
    <div className="app-glow" aria-hidden="true" />
    <main className="app-main"><AppErrorBoundary><Outlet context={{ onLogout }} /></AppErrorBoundary></main>
    <BottomNav />
    <FloatingAssistant petAvatar={petAvatar} petTheme={petTheme} />
  </div>;
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(hasLocalSession);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('prepwise-theme') as 'dark' | 'light') ?? 'dark');
  const [textSize, setTextSize] = useState<TextSize>(() => {
    const stored = localStorage.getItem('prepwise-text-size');
    return stored === 'small' || stored === 'large' ? stored : 'medium';
  });
  const [petAvatar, setPetAvatar] = useState<PetAvatar>(() => {
    const stored = localStorage.getItem('prepwise-pet-avatar');
    return isPetAvatar(stored) ? stored : 'cat';
  });
  const [petTheme, setPetTheme] = useState<PetTheme>(() => {
    const stored = localStorage.getItem('prepwise-pet-theme');
    return isPetTheme(stored) ? stored : 'violet';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('prepwise-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
    localStorage.setItem('prepwise-text-size', textSize);
  }, [textSize]);

  useEffect(() => { localStorage.setItem('prepwise-pet-avatar', petAvatar); }, [petAvatar]);
  useEffect(() => { localStorage.setItem('prepwise-pet-theme', petTheme); }, [petTheme]);
  useEffect(() => {
    localStorage.removeItem('prepwise-pet-accessory');
    localStorage.removeItem('prepwise-pet-outfit');
  }, []);

  if (!authenticated) return <AuthPage onAuthenticated={() => setAuthenticated(true)} />;

  function logout() {
    clearLocalSession();
    setAuthenticated(false);
  }

  const petPreferences: PetPreferences = { petAvatar, petTheme, onPetAvatarChange: setPetAvatar, onPetThemeChange: setPetTheme };

  return <BrowserRouter>
    <Routes>
      <Route element={<Shell onLogout={logout} petAvatar={petAvatar} petTheme={petTheme} />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/exams" element={<ResourcesPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage theme={theme} onThemeChange={setTheme} textSize={textSize} onTextSizeChange={setTextSize} onLogout={logout} {...petPreferences} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>;
}
