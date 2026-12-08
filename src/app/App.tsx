import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { BottomNav } from '@/components/BottomNav';
import { AppErrorBoundary } from '@/components/AppErrorBoundary';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { PracticePage } from '@/features/practice/PracticePage';
import { ProfilePage } from '@/features/profiles/ProfilePage';
import { AuthPage, clearLocalSession, hasLocalSession } from '@/features/auth/AuthPage';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { isPetAccessory, isPetAvatar, isPetOutfit, isPetTheme, type PetAccessory, type PetAvatar, type PetOutfit, type PetTheme } from '@/components/petPreferences';
import { ResourcesPage } from '@/features/resources/ResourcesPage';

type PetPreferences = {
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  petAccessory: PetAccessory;
  petOutfit: PetOutfit;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
  onPetAccessoryChange: (accessory: PetAccessory) => void;
  onPetOutfitChange: (outfit: PetOutfit) => void;
};

function Shell({ onLogout, petAvatar, petTheme, petAccessory, petOutfit }: { onLogout: () => void } & Pick<PetPreferences, 'petAvatar' | 'petTheme' | 'petAccessory' | 'petOutfit'>) {
  return <div className="app-frame">
    <div className="app-glow" aria-hidden="true" />
    <main className="app-main"><AppErrorBoundary><Outlet context={{ onLogout }} /></AppErrorBoundary></main>
    <BottomNav />
    <FloatingAssistant petAvatar={petAvatar} petTheme={petTheme} petAccessory={petAccessory} petOutfit={petOutfit} />
  </div>;
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(hasLocalSession);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('prepwise-theme') as 'dark' | 'light') ?? 'dark');
  const [petAvatar, setPetAvatar] = useState<PetAvatar>(() => {
    const stored = localStorage.getItem('prepwise-pet-avatar');
    return isPetAvatar(stored) ? stored : 'cat';
  });
  const [petTheme, setPetTheme] = useState<PetTheme>(() => {
    const stored = localStorage.getItem('prepwise-pet-theme');
    return isPetTheme(stored) ? stored : 'violet';
  });
  const [petAccessory, setPetAccessory] = useState<PetAccessory>(() => {
    const stored = localStorage.getItem('prepwise-pet-accessory');
    return isPetAccessory(stored) ? stored : 'none';
  });
  const [petOutfit, setPetOutfit] = useState<PetOutfit>(() => {
    const stored = localStorage.getItem('prepwise-pet-outfit');
    return isPetOutfit(stored) ? stored : 'none';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('prepwise-theme', theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem('prepwise-pet-avatar', petAvatar); }, [petAvatar]);
  useEffect(() => { localStorage.setItem('prepwise-pet-theme', petTheme); }, [petTheme]);
  useEffect(() => { localStorage.setItem('prepwise-pet-accessory', petAccessory); }, [petAccessory]);
  useEffect(() => { localStorage.setItem('prepwise-pet-outfit', petOutfit); }, [petOutfit]);

  if (!authenticated) return <AuthPage onAuthenticated={() => setAuthenticated(true)} />;

  function logout() {
    clearLocalSession();
    setAuthenticated(false);
  }

  const petPreferences: PetPreferences = {
    petAvatar,
    petTheme,
    petAccessory,
    petOutfit,
    onPetAvatarChange: setPetAvatar,
    onPetThemeChange: setPetTheme,
    onPetAccessoryChange: setPetAccessory,
    onPetOutfitChange: setPetOutfit,
  };

  return <BrowserRouter>
    <Routes>
      <Route element={<Shell onLogout={logout} petAvatar={petAvatar} petTheme={petTheme} petAccessory={petAccessory} petOutfit={petOutfit} />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/exams" element={<ResourcesPage />} />
        <Route path="/profile" element={<ProfilePage theme={theme} onThemeChange={setTheme} onLogout={logout} {...petPreferences} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>;
}
