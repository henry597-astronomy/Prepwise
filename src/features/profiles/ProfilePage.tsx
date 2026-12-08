import { useEffect, useState } from 'react';
import { Moon, Sun, X, LogOut, Check, Sparkles, ChevronRight } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import { db } from '@/db/schema';
import { PET_ACCESSORIES, PET_AVATARS, PET_OUTFITS, PET_THEMES, type PetAccessory, type PetAvatar, type PetOutfit, type PetTheme } from '@/components/petPreferences';

type Props = {
  theme: 'dark' | 'light';
  onThemeChange: (theme: 'dark' | 'light') => void;
  onLogout: () => void;
  petAvatar: PetAvatar;
  petTheme: PetTheme;
  petAccessory: PetAccessory;
  petOutfit: PetOutfit;
  onPetAvatarChange: (avatar: PetAvatar) => void;
  onPetThemeChange: (theme: PetTheme) => void;
  onPetAccessoryChange: (accessory: PetAccessory) => void;
  onPetOutfitChange: (outfit: PetOutfit) => void;
};

export function ProfilePage({ theme, onThemeChange, onLogout, petAvatar, petTheme, petAccessory, petOutfit, onPetAvatarChange, onPetThemeChange, onPetAccessoryChange, onPetOutfitChange }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const displayName = profile?.displayName ?? 'Student';
  const selectedAvatar = PET_AVATARS.find((option) => option.id === petAvatar) ?? PET_AVATARS[0];
  const selectedAccessory = PET_ACCESSORIES.find((option) => option.id === petAccessory) ?? PET_ACCESSORIES[0];
  const selectedOutfit = PET_OUTFITS.find((option) => option.id === petOutfit) ?? PET_OUTFITS[0];

  useEffect(() => {
    if (!customizeOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setCustomizeOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [customizeOpen]);

  return <><button className="drawer-backdrop" aria-label="Close profile" onClick={() => navigate('/')} /><aside className="profile-drawer" aria-label="Profile panel">
    <header className="drawer-header"><div><p className="eyebrow">Your account</p><h1>Profile</h1></div><button className="icon-button subtle" aria-label="Close profile" onClick={() => navigate('/')}><X size={20} /></button></header>
    <section className="profile-hero"><div className="profile-avatar">{displayName.charAt(0)}</div><h2>{displayName}</h2></section>
    <section className="profile-panel"><div className="panel-heading"><div><strong>Appearance</strong><p>Choose how Prepwise looks on this device.</p></div></div><div className="theme-toggle" role="group" aria-label="Theme"><button className={theme === 'light' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('light')}><Sun size={16} /> Light</button><button className={theme === 'dark' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('dark')}><Moon size={16} /> Dark</button></div></section>
    <section className="profile-panel pet-customization">
      <div className="panel-heading"><div><strong>AI pet</strong><p>Make your floating study buddy your own.</p></div></div>
      <button type="button" className="customize-pet-button" onClick={() => setCustomizeOpen(true)}>
        <span className={`customize-pet-preview pet-theme-${petTheme}`} aria-hidden="true">{petAvatar === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : selectedAvatar.emoji}<span className="customize-pet-preview-badge">{selectedAccessory.emoji || selectedOutfit.emoji || <Sparkles size={13} />}</span></span>
        <span className="customize-pet-copy"><strong>Customize AI pet</strong><small>{selectedAvatar.label}{selectedAccessory.id !== 'none' ? ` · ${selectedAccessory.label}` : ''}{selectedOutfit.id !== 'none' ? ` · ${selectedOutfit.label}` : ''}</small></span>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </section>
    <button className="profile-logout" onClick={onLogout}><LogOut size={17} /> Log out on this device</button>
  </aside>
  {customizeOpen && <div className="pet-customize-layer">
    <button type="button" className="pet-customize-backdrop" aria-label="Close AI pet customization" onClick={() => setCustomizeOpen(false)} />
    <section className="pet-customize-dialog" role="dialog" aria-modal="true" aria-labelledby="pet-customize-title">
      <header className="pet-customize-header"><div><p className="eyebrow">Make it yours</p><h2 id="pet-customize-title">Customize AI pet</h2></div><button autoFocus type="button" className="icon-button subtle" aria-label="Close customization" onClick={() => setCustomizeOpen(false)}><X size={19} /></button></header>
      <div className="pet-customize-content">
        <p className="pet-customize-section-label">Choose a character</p>
        <div className="pet-avatar-options" role="group" aria-label="AI pet character">
          {PET_AVATARS.map((avatar) => <button key={avatar.id} type="button" className={`pet-avatar-option${petAvatar === avatar.id ? ' active' : ''}`} aria-pressed={petAvatar === avatar.id} onClick={() => onPetAvatarChange(avatar.id)}>
            <span className="pet-avatar-preview">{avatar.id === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : avatar.emoji}</span>
            <span>{avatar.label}</span>
            {petAvatar === avatar.id && <Check className="pet-avatar-check" size={14} />}
          </button>)}
        </div>
        <p className="pet-customize-section-label">Aura color</p>
        <div className="pet-theme-options" role="group" aria-label="AI pet aura color">
          {PET_THEMES.map((option) => <button key={option.id} type="button" className={`pet-theme-option pet-theme-${option.id}${petTheme === option.id ? ' active' : ''}`} aria-label={`${option.label} aura`} aria-pressed={petTheme === option.id} onClick={() => onPetThemeChange(option.id)}>
            <span style={{ background: option.color }} />{petTheme === option.id && <Check size={13} />}
          </button>)}
        </div>
        <p className="pet-customize-section-label">Accessories</p>
        <div className="pet-style-options" role="group" aria-label="AI pet accessory">
          {PET_ACCESSORIES.map((option) => <button key={option.id} type="button" className={`pet-style-option${petAccessory === option.id ? ' active' : ''}`} aria-pressed={petAccessory === option.id} onClick={() => onPetAccessoryChange(option.id)}><span className="pet-style-emoji">{option.emoji || '—'}</span><span>{option.label}</span>{petAccessory === option.id && <Check size={13} />}</button>)}
        </div>
        <p className="pet-customize-section-label">Clothing</p>
        <div className="pet-style-options" role="group" aria-label="AI pet clothing">
          {PET_OUTFITS.map((option) => <button key={option.id} type="button" className={`pet-style-option${petOutfit === option.id ? ' active' : ''}`} aria-pressed={petOutfit === option.id} onClick={() => onPetOutfitChange(option.id)}><span className="pet-style-emoji">{option.emoji || '—'}</span><span>{option.label}</span>{petOutfit === option.id && <Check size={13} />}</button>)}
        </div>
      </div>
    </section>
  </div>}
  </>;
}
