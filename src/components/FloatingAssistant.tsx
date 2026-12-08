import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { PET_ACCESSORIES, PET_AVATARS, PET_OUTFITS, type PetAccessory, type PetAvatar, type PetOutfit, type PetTheme } from './petPreferences';

type PetPosition = { left: number; top: number };
type DragState = PetPosition & {
  startX: number;
  startY: number;
  startLeft: number;
  startTop: number;
  width: number;
  height: number;
  moved: boolean;
};

const starterPrompts = ['Explain this topic', 'Give me a study tip', 'Help me revise'];

function offlineAnswer(question: string) {
  const text = question.toLowerCase();
  if (text.includes('chem')) return 'For Chemistry, start by naming the topic, then write the equation or definition you remember. I can help you check each step.';
  if (text.includes('math') || text.includes('equation')) return 'Break the problem into known values, the formula, and one small step at a time. Share the exact question and I’ll guide you without giving away the answer.';
  if (text.includes('study') || text.includes('plan')) return 'Try a focused 25-minute block: 15 minutes reviewing one topic, 8 minutes answering questions, then 2 minutes writing what to revisit.';
  return 'I’m here to help you study offline. Ask about a topic, an exam question, or a revision plan and I’ll guide you step by step.';
}

async function askOnline(question: string) {
  const response = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) });
  if (!response.ok) throw new Error('Online assistant unavailable');
  const result = await response.json() as { answer?: string };
  if (!result.answer) throw new Error('Empty assistant response');
  return result.answer;
}

type FloatingAssistantProps = { petAvatar: PetAvatar; petTheme: PetTheme; petAccessory: PetAccessory; petOutfit: PetOutfit };

export function FloatingAssistant({ petAvatar, petTheme, petAccessory, petOutfit }: FloatingAssistantProps) {
  const [expanded, setExpanded] = useState(false);
  const [position, setPosition] = useState<PetPosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [usingOfflineFallback, setUsingOfflineFallback] = useState(false);
  const dragRef = useRef<DragState | null>(null);

  useEffect(() => {
    function move(event: PointerEvent) {
      const drag = dragRef.current;
      if (!drag || expanded) return;

      const deltaX = event.clientX - drag.startX;
      const deltaY = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(deltaX, deltaY) <= 5) return;
      drag.moved = true;

      const margin = 8;
      const maxLeft = Math.max(margin, window.innerWidth - drag.width - margin);
      const maxTop = Math.max(margin, window.innerHeight - drag.height - margin);
      drag.left = Math.max(margin, Math.min(maxLeft, drag.startLeft + deltaX));
      drag.top = Math.max(margin, Math.min(maxTop, drag.startTop + deltaY));
      setPosition({ left: drag.left, top: drag.top });
    }

    function keepPetVisible() {
      setPosition((current) => {
        if (!current) return current;
        const pet = document.querySelector('.floating-assistant.professor-pet');
        const width = pet?.getBoundingClientRect().width ?? 82;
        const height = pet?.getBoundingClientRect().height ?? 92;
        const margin = 8;
        return {
          left: Math.max(margin, Math.min(window.innerWidth - width - margin, current.left)),
          top: Math.max(margin, Math.min(window.innerHeight - height - margin, current.top)),
        };
      });
    }

    window.addEventListener('pointermove', move);
    window.addEventListener('resize', keepPetVisible);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', keepPetVisible);
    };
  }, [expanded]);

  function beginDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      startLeft: bounds.left,
      startTop: bounds.top,
      left: bounds.left,
      top: bounds.top,
      width: bounds.width,
      height: bounds.height,
      moved: false,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function finishDrag() {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setIsDragging(false);

    if (!drag.moved) {
      setExpanded(true);
      return;
    }

    const margin = 8;
    const maxLeft = Math.max(margin, window.innerWidth - drag.width - margin);
    const left = drag.left + drag.width / 2 < window.innerWidth / 2 ? margin : maxLeft;
    const top = Math.max(margin, Math.min(window.innerHeight - drag.height - margin, drag.top));
    setPosition({ left, top });
  }

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    const clean = question.trim();
    if (!clean || isThinking) return;
    setQuestion('');
    setIsThinking(true);
    setUsingOfflineFallback(false);
    try {
      setReply(await askOnline(clean));
    } catch {
      setReply(offlineAnswer(clean));
      setUsingOfflineFallback(true);
    } finally {
      setIsThinking(false);
    }
  }

  if (expanded) return <section className="floating-assistant expanded" aria-label="Prepwise AI assistant">
    <button className="assistant-close" aria-label="Collapse AI assistant" onClick={() => setExpanded(false)}><X size={18} /></button>
    <div className="floating-assistant-heading"><span className="assistant-orb"><Sparkles size={18} /></span><div><strong>Prepwise AI</strong><small>{usingOfflineFallback ? 'Offline study support' : 'Online study support with offline fallback'}</small></div></div>
    <div className="floating-assistant-body"><div className="floating-reply">{isThinking ? 'Thinking…' : reply || 'Ask me about a topic, exam question, or revision plan.'}</div><div className="floating-suggestions">{starterPrompts.map((prompt) => <button key={prompt} onClick={() => setQuestion(prompt)}>{prompt}</button>)}</div></div>
    <form className="floating-assistant-input" onSubmit={submit}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Type your question…" aria-label="Type your question" disabled={isThinking} /><button type="submit" aria-label="Send question" disabled={isThinking}><Send size={17} /></button></form>
  </section>;

  const petStyle = position
    ? { left: position.left, top: position.top, right: 'auto' as const, bottom: 'auto' as const }
    : { bottom: 92 };
  const avatar = PET_AVATARS.find((option) => option.id === petAvatar) ?? PET_AVATARS[0];
  const accessory = PET_ACCESSORIES.find((option) => option.id === petAccessory) ?? PET_ACCESSORIES[0];
  const outfit = PET_OUTFITS.find((option) => option.id === petOutfit) ?? PET_OUTFITS[0];

  return <button
    className={`floating-assistant collapsed professor-pet pet-theme-${petTheme} pet-avatar-${petAvatar} pet-accessory-${petAccessory} pet-outfit-${petOutfit}${isDragging ? ' dragging' : ''}`}
    style={petStyle}
    onPointerDown={beginDrag}
    onPointerUp={finishDrag}
    onPointerCancel={finishDrag}
    aria-label={`Open Prepwise AI ${avatar.label.toLowerCase()} assistant${accessory.id !== 'none' ? ` wearing ${accessory.label.toLowerCase()}` : ''}${outfit.id !== 'none' ? ` in a ${outfit.label.toLowerCase()}` : ''}`}
  ><span className="pet-character-stage" aria-hidden="true">
      {petAvatar === 'cat'
        ? <img className="pet-image" src="/icons/assistant-professor-cat.png" alt="" />
        : <span className="pet-character">{avatar.emoji}</span>}
      {accessory.emoji && <span className="pet-accessory-overlay">{accessory.emoji}</span>}
      {outfit.emoji && <span className="pet-outfit-overlay">{outfit.emoji}</span>}
    </span>
  </button>;
}
