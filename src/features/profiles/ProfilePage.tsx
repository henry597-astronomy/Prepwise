import { useEffect, useState } from 'react';
import { Bookmark, Moon, Sun, X, LogOut, Check, ChevronRight } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useNavigate } from 'react-router-dom';
import { db, toggleBookmark, type Bookmark as BookmarkRecord, type Exam, type Question, type Subject } from '@/db/schema';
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
type SavedQuestion = { bookmark: BookmarkRecord; question: Question; exam?: Exam; subject?: Subject };

export function ProfilePage({ theme, onThemeChange, onLogout, petAvatar, petTheme, onPetAvatarChange, onPetThemeChange }: Props) {
  const navigate = useNavigate();
  const profile = useLiveQuery(() => db.profiles.get('local-demo'), [], undefined);
  const savedQuestions = useLiveQuery(async () => {
    const records = await db.bookmarks.where('profileId').equals('local-demo').sortBy('createdAt');
    const rows = await Promise.all(records.map(async (bookmark): Promise<SavedQuestion | null> => {
      const question = await db.questions.get(bookmark.questionId);
      if (!question) return null;
      const exam = await db.exams.get(question.examId);
      const subject = exam ? await db.subjects.get(exam.subjectId) : undefined;
      return { bookmark, question, exam, subject };
    }));
    return rows.filter((row): row is SavedQuestion => row !== null).reverse();
  }, [], [] as SavedQuestion[]) ?? [];
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const displayName = profile?.displayName ?? 'Student';
  const selectedAvatar = PET_AVATARS.find((option) => option.id === petAvatar) ?? PET_AVATARS[0];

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
    <section className="profile-panel profile-bookmark-panel">
      <div className="panel-heading"><Bookmark size={17} /><div><strong>Saved questions</strong><p>{savedQuestions.length ? 'Pick up where you left off.' : 'Bookmark a question while practicing to keep it here.'}</p></div><span className="profile-bookmark-count">{savedQuestions.length}</span></div>
      {savedQuestions.length ? <div className="profile-bookmark-list">{savedQuestions.map(({ bookmark, question, exam, subject }) => <div className="profile-bookmark-row" key={bookmark.id}>
        <button type="button" className="profile-bookmark-open" onClick={() => exam && navigate(`/practice?exam=${encodeURIComponent(exam.id)}&mode=practice&question=${encodeURIComponent(question.id)}`)} disabled={!exam}>
          <strong>{question.prompt}</strong><small>{subject?.shortName ?? 'Question'}{exam ? ` · ${exam.year}` : ''} · Q{question.order}</small>
        </button>
        <button type="button" className="profile-bookmark-remove" aria-label={`Remove bookmark for question ${question.order}`} onClick={() => void toggleBookmark('local-demo', question.id)}><X size={16} /></button>
      </div>)}</div> : <p className="profile-bookmark-empty">No bookmarks yet.</p>}
    </section>
    <section className="profile-panel pet-customization">
      <div className="panel-heading"><div><strong>AI pet</strong><p>Make your floating study buddy your own.</p></div></div>
      <button type="button" className="customize-pet-button" onClick={() => setCustomizeOpen(true)}>
        <span className={`customize-pet-preview pet-theme-${petTheme}`} aria-hidden="true">{petAvatar === 'cat' ? <img src="/icons/assistant-professor-cat.png" alt="" /> : selectedAvatar.emoji}</span>
        <span className="customize-pet-copy"><strong>Customize AI pet</strong><small>{selectedAvatar.label} · {PET_THEMES.find((option) => option.id === petTheme)?.label} aura</small></span>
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
      </div>
    </section>
  </div>}
  </>;
}
