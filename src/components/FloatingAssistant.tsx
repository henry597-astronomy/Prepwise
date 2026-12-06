import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUp, Send, Sparkles, X } from 'lucide-react';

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

export function FloatingAssistant() {
  const [expanded, setExpanded] = useState(false);
  const [position, setPosition] = useState<PetPosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [question, setQuestion] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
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
    setLastQuestion(clean);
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
    <header className="assistant-chat-header">
      <span className="assistant-chat-logo"><Sparkles size={19} /></span>
      <div className="assistant-chat-title"><div><strong>Prepwise AI</strong><span className="assistant-live-dot" /></div><small>{usingOfflineFallback ? 'Offline study support' : 'Your personal study companion'}</small></div>
      <button className="assistant-close" aria-label="Collapse AI assistant" onClick={() => setExpanded(false)}><X size={18} /></button>
    </header>
    <div className="assistant-chat-scroll">
      {!lastQuestion && <div className="assistant-welcome-card"><span className="assistant-welcome-sparkle"><Sparkles size={16} /></span><p className="assistant-chat-eyebrow">YOUR STUDY COMPANION</p><h3>What are we learning today?</h3><p>Ask for a clear explanation, a helpful hint, or a plan for your next study session.</p></div>}
      {lastQuestion && <div className="assistant-chat-user"><span>{lastQuestion}</span></div>}
      <div className="assistant-chat-answer">
        <span className="assistant-answer-avatar"><Sparkles size={14} /></span>
        <div className="assistant-answer-card"><div className="assistant-answer-meta"><strong>Prepwise AI</strong><small>{isThinking ? 'Thinking' : usingOfflineFallback ? 'Offline mode' : 'Study support'}</small></div><p>{isThinking ? <span className="assistant-thinking"><i /><i /><i />Thinking it through…</span> : reply || 'I’m here to help you understand it, one step at a time.'}</p></div>
      </div>
      {!lastQuestion && <div className="floating-suggestions">{starterPrompts.map((prompt) => <button key={prompt} onClick={() => setQuestion(prompt)}>{prompt}<ArrowUp size={11} /></button>)}</div>}
    </div>
    <form className="floating-assistant-input" onSubmit={submit}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question or share a topic…" aria-label="Type your question" disabled={isThinking} /><button type="submit" aria-label="Send question" disabled={isThinking || !question.trim()}><Send size={17} /></button></form>
    <p className="assistant-chat-footnote">Made for learning, not just answers</p>
  </section>;

  const petStyle = position
    ? { left: position.left, top: position.top, right: 'auto' as const, bottom: 'auto' as const }
    : { bottom: 92 };

  return <button
    className={`floating-assistant collapsed professor-pet${isDragging ? ' dragging' : ''}`}
    style={petStyle}
    onPointerDown={beginDrag}
    onPointerUp={finishDrag}
    onPointerCancel={finishDrag}
    aria-label="Open Prepwise AI professor assistant"
  ><img src="/icons/assistant-professor-cat.png" alt="Professor cat AI assistant" /></button>;
}
