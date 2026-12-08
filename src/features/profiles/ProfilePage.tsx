import { Moon, Sun, X, LogOut, Check } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import { db } from '@/db/schema';
import { PET_AVATARS, PET_THEMES, type PetAvatar, type PetTheme } from '@/components/petPreferences';

type Props = {
  theme: 'dark' | 'light';
  onThemeChange: (theme: 'dark' | 'light') => void;
  onLogout: () => void;
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
};

export function ProfilePage({ theme, onThemeChange, onLogout, petAvatar, petTheme, onPetAvatarChange, onPetThemeChange }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const displayName = profile?.displayName ?? 'Student';

  return <><button className="drawer-backdrop" aria-label="Close profile" onClick={() => navigate('/')} /><aside className="profile-drawer" aria-label="Profile panel">
    <header className="drawer-header"><div><p className="eyebrow">Your account</p><h1>Profile</h1></div><button className="icon-button subtle" aria-label="Close profile" onClick={() => navigate('/')}><X size={20} /></button></header>
    <section className="profile-hero"><div className="profile-avatar">{displayName.charAt(0)}</div><h2>{displayName}</h2></section>
    <section className="profile-panel"><div className="panel-heading"><div><strong>Appearance</strong><p>Choose how Prepwise looks on this device.</p></div></div><div className="theme-toggle" role="group" aria-label="Theme"><button className={theme === 'light' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('light')}><Sun size={16} /> Light</button><button className={theme === 'dark' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('dark')}><Moon size={16} /> Dark</button></div></section>
    <section className="profile-panel pet-customization">
      <div className="panel-heading"><div><strong>AI pet</strong><p>Pick a character and a color theme for your floating study buddy.</p></div></div>
      <div className="pet-avatar-options" role="group" aria-label="AI pet character">
        {PET_AVATARS.map((avatar) => <button key={avatar.id} type="button" className={`pet-avatar-option${petAvatar === avatar.id ? ' active' : ''}`} aria-pressed={petAvatar === avatar.id} onClick={() => onPetAvatarChange(avatar.id)}>
          <span className="pet-avatar-preview">{avatar.id === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : avatar.emoji}</span>
          <span>{avatar.label}</span>
          {petAvatar === avatar.id && <Check className="pet-avatar-check" size={14} />}
        </button>)}
      </div>
      <p className="pet-theme-label">Pet color</p>
      <div className="pet-theme-options" role="group" aria-label="AI pet color theme">
        {PET_THEMES.map((option) => <button key={option.id} type="button" className={`pet-theme-option pet-theme-${option.id}${petTheme === option.id ? ' active' : ''}`} aria-label={`${option.label} pet theme`} aria-pressed={petTheme === option.id} onClick={() => onPetThemeChange(option.id)}>
          <span style={{ background: option.color }} />{petTheme === option.id && <Check size={13} />}
        </button>)}
      </div>
    </section>
    <button className="profile-logout" onClick={onLogout}><LogOut size={17} /> Log out on this device</button>
  </aside></>;
}
