import { useEffect, useState } from 'react';
import { ArrowLeft, Check, LogOut, Moon, ShieldCheck, Sparkles, Sun, Type, X } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import { db } from '@/db/schema';
import { PET_AVATARS, PET_THEMES, type PetAvatar, type PetTheme } from '@/components/petPreferences';

export type TextSize = 'small' | 'medium' | 'large';

type Props = {
  theme: 'dark' | 'light';
  onThemeChange: (theme: 'dark' | 'light') => void;
  textSize: TextSize;
  onTextSizeChange: (size: TextSize) => void;
  onLogout: () => void;
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
};

const textSizeOptions: { id: TextSize; label: string }[] = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
];

export function SettingsPage({ theme, onThemeChange, textSize, onTextSizeChange, onLogout, petAvatar, petTheme, onPetAvatarChange, onPetThemeChange }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const pendingSync = useLiveQuery(() => db.syncQueue.where('status').equals('pending').count(), [], 0) ?? 0;
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const selectedAvatar = PET_AVATARS.find((option) => option.id === petAvatar) ?? PET_AVATARS[0];

  useEffect(() => {
    if (!customizeOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setCustomizeOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [customizeOpen]);

  return <>
    <div className="page settings-page">
      <header className="profile-page-header settings-header">
        <div><p className="eyebrow">Your account</p><h1>Settings</h1></div>
        <button type="button" className="icon-button subtle" aria-label="Back to profile" onClick={() => navigate('/profile')}><ArrowLeft size={20} /></button>
      </header>

      <section className="profile-dashboard-card settings-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Appearance</p><h2>Theme</h2></div>{theme === 'dark' ? <Moon size={19} /> : <Sun size={19} />}</div>
        <div className="settings-row"><div><strong>Dark or light</strong><p>Choose how Prepwise looks on this device.</p></div><div className="theme-toggle" role="group" aria-label="Theme"><button type="button" className={theme === 'light' ? 'theme-option active' : 'theme-option'} aria-pressed={theme === 'light'} onClick={() => onThemeChange('light')}><Sun size={16} /> Light</button><button type="button" className={theme === 'dark' ? 'theme-option active' : 'theme-option'} aria-pressed={theme === 'dark'} onClick={() => onThemeChange('dark')}><Moon size={16} /> Dark</button></div></div>
      </section>

      <section className="profile-dashboard-card settings-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Readability</p><h2>Text size</h2></div><Type size={19} /></div>
        <div className="text-size-options" role="group" aria-label="Text size">
          {textSizeOptions.map((option) => <button type="button" key={option.id} className={`text-size-option${textSize === option.id ? ' active' : ''}`} aria-pressed={textSize === option.id} onClick={() => onTextSizeChange(option.id)}>
            <span className={`text-size-sample text-size-sample-${option.id}`}>Aa</span><span>{option.label}</span>{textSize === option.id && <Check size={14} />}
          </button>)}
        </div>
        <p className="settings-help">Applies to text throughout Prepwise.</p>
      </section>

      <section className="profile-dashboard-card settings-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Make it yours</p><h2>AI pet</h2></div><Sparkles size={19} /></div>
        <button type="button" className="profile-pet-row" onClick={() => setCustomizeOpen(true)}>
          <span className={`customize-pet-preview pet-theme-${petTheme}`} aria-hidden="true">{petAvatar === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : selectedAvatar.emoji}</span>
          <span className="profile-pet-copy"><strong>Customize AI pet</strong><small>{selectedAvatar.label} · {PET_THEMES.find((option) => option.id === petTheme)?.label} aura</small></span>
          <span className="settings-row-action">Customize</span>
        </button>
      </section>

      <section className="profile-dashboard-card settings-card settings-account-card">
        <div className="profile-card-heading"><div><p className="eyebrow">Privacy & data</p><h2>Local account</h2></div><ShieldCheck size={19} /></div>
        <div className="profile-privacy-row"><div><strong>{profile?.displayName ?? 'Local profile'}</strong><p>Your profile and study activity are stored on this device.</p></div><span className={`profile-sync-pill${pendingSync ? ' pending' : ''}`}>{pendingSync ? `${pendingSync} pending` : 'Saved locally'}</span></div>
        <button type="button" className="profile-logout" onClick={onLogout}><LogOut size={17} /> Log out on this device</button>
      </section>
    </div>

    {customizeOpen && <div className="pet-customize-layer">
      <button type="button" className="pet-customize-backdrop" aria-label="Close AI pet customization" onClick={() => setCustomizeOpen(false)} />
      <section className="pet-customize-dialog" role="dialog" aria-modal="true" aria-labelledby="pet-customize-title">
        <header className="pet-customize-header"><div><p className="eyebrow">Make it yours</p><h2 id="pet-customize-title">Customize AI pet</h2></div><button autoFocus type="button" className="icon-button subtle" aria-label="Close customization" onClick={() => setCustomizeOpen(false)}><X size={19} /></button></header>
        <div className="pet-customize-content">
          <p className="pet-customize-section-label">Choose a character</p>
          <div className="pet-avatar-options" role="group" aria-label="AI pet character">
            {PET_AVATARS.map((avatar) => <button key={avatar.id} type="button" className={`pet-avatar-option${petAvatar === avatar.id ? ' active' : ''}`} aria-pressed={petAvatar === avatar.id} onClick={() => onPetAvatarChange(avatar.id)}>
              <span className="pet-avatar-preview">{avatar.id === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : avatar.emoji}</span><span>{avatar.label}</span>{petAvatar === avatar.id && <Check size={14} className="pet-avatar-check" />}
            </button>)}
          </div>
          <p className="pet-customize-section-label">Aura color</p>
          <div className="pet-theme-options" role="group" aria-label="AI pet aura color">
            {PET_THEMES.map((option) => <button key={option.id} type="button" className={`pet-theme-option pet-theme-${option.id}${petTheme === option.id ? ' active' : ''}`} aria-label={`${option.label} aura`} aria-pressed={petTheme === option.id} onClick={() => onPetThemeChange(option.id)}><span style={{ background: option.color }} />{petTheme === option.id && <Check size={13} />}</button>)}
          </div>
        </div>
      </section>
    </div>}
  </>;
}
