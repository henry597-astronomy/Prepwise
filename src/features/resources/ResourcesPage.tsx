import { BookOpenText, Download, FileText, Lightbulb, PlayCircle, Sparkles } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/db/schema';

const resources = [
  { title: 'Mathematics formula sheet', type: 'Revision notes', helper: 'Key formulas for algebra, functions, geometry, and calculus.', icon: FileText, tone: 'resource-blue', meta: 'PDF · 12 pages' },
  { title: 'Chemistry quick revision', type: 'Study guide', helper: 'A compact guide to reactions, equations, and practical chemistry.', icon: Sparkles, tone: 'resource-green', meta: 'Guide · 8 topics' },
  { title: 'How to revise effectively', type: 'Study skills', helper: 'Simple techniques for building a routine that actually sticks.', icon: Lightbulb, tone: 'resource-amber', meta: 'Article · 5 min' },
  { title: 'Functions: quick revision', type: 'Video lesson', helper: 'A short visual refresher before you start practicing.', icon: PlayCircle, tone: 'resource-purple', meta: 'Video · 12 min' },
];

export function ResourcesPage() {
  const downloads = useLiveQuery(() => db.downloads.toArray(), [], []) ?? [];
  return <div className="page inner-page resources-page">
    <header className="inner-header"><div><p className="eyebrow">Shared study resources</p><h1>Library</h1><p className="muted">Helpful notes, guides, videos, and tips for your next study session.</p></div></header>
    <section className="resource-highlight"><div className="resource-highlight-icon"><BookOpenText size={23} /></div><div><p className="eyebrow">Ready when you are</p><h2>Learn a little. Practice a little.</h2><p className="muted">Everything here is saved for quick access on this device.</p></div></section>
    <div className="resource-grid">{resources.map(({ title, type, helper, icon: Icon, tone, meta }) => <article className={`resource-card ${tone}`} key={title}><div className="resource-card-top"><span className="resource-icon"><Icon size={20} /></span><span className="resource-type">{type}</span></div><h2>{title}</h2><p>{helper}</p><div className="resource-card-footer"><span>{meta}</span><button className="resource-open" type="button"><Download size={14} /> Save</button></div></article>)}</div>
    <section className="saved-resources"><div className="section-heading"><h2>On this device</h2><span className="muted">Offline access</span></div>{downloads.map((download) => <div className="saved-resource-row" key={download.id}><span className="saved-resource-icon"><Download size={15} /></span><span><strong>{download.label}</strong><small>{download.kind === 'video' ? 'Video resource' : 'Exam package'} · {download.sizeLabel}</small></span><span className="download-state">{download.status === 'ready' ? 'Ready' : 'Available'}</span></div>)}</section>
  </div>;
}
