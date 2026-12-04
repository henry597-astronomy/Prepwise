import { useLiveQuery } from 'dexie-react-hooks';
import { Check, Download, LogOut, Moon, Sun, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '@/db/schema';

type Props = { theme: 'dark' | 'light'; onThemeChange: (theme: 'dark' | 'light') => void; onLogout: () => void };

export function ProfilePage({ theme, onThemeChange, onLogout }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const downloads = useLiveQuery(() => db.downloads.toArray(), [], []);
  const displayName = profile?.displayName ?? 'Student';

  return <><button className="drawer-backdrop" aria-label="Close profile" onClick={() => navigate('/')} /><aside className="profile-drawer" aria-label="Profile panel">
    <header className="drawer-header"><div><p className="eyebrow">Your account</p><h1>Profile</h1></div><button className="icon-button subtle" aria-label="Close profile" onClick={() => navigate('/')}><X size={20} /></button></header>
    <section className="profile-hero"><div className="profile-avatar">{displayName.charAt(0)}</div><h2>{displayName}</h2><span>{profile?.grade ?? 'Grade 12'} · Local account</span></section>
    <section className="profile-panel"><div className="panel-heading"><div><strong>Appearance</strong><p>Choose how Prepwise looks on this device.</p></div></div><div className="theme-toggle" role="group" aria-label="Theme"><button className={theme === 'light' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('light')}><Sun size={16} /> Light</button><button className={theme === 'dark' ? 'theme-option active' : 'theme-option'} onClick={() => onThemeChange('dark')}><Moon size={16} /> Dark</button></div></section>
    <section className="profile-panel"><div className="panel-heading"><Download size={18} /><div><strong>Offline storage</strong><p>Your study data stays available without internet.</p></div></div>{downloads.map((download) => <div className="download-row" key={download.id}><span className={`download-dot ${download.status}`} /><span>{download.label}<small>{download.kind === 'video' ? 'Video resource' : 'Exam package'} · {download.sizeLabel}</small></span><span className="download-state">{download.status === 'ready' ? <><Check size={14} /> Ready</> : 'Available'}</span></div>)}</section>
    <button className="profile-logout" onClick={onLogout}><LogOut size={17} /> Log out on this device</button>
  </aside></>;
}
