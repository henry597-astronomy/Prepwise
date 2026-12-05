import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, ChevronUp, Send, Sparkles, X } from 'lucide-react';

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
  const [bottom, setBottom] = useState(92);
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [usingOfflineFallback, setUsingOfflineFallback] = useState(false);
  const dragRef = useRef<{ startY: number; startBottom: number; moved: boolean } | null>(null);

  useEffect(() => {
    function stopDrag() { dragRef.current = null; }
    function move(event: PointerEvent) {
      const drag = dragRef.current;
      if (!drag || expanded) return;
      const next = Math.max(82, Math.min(window.innerHeight - 92, drag.startBottom + drag.startY - event.clientY));
      if (Math.abs(event.clientY - drag.startY) > 5) drag.moved = true;
      setBottom(next);
    }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stopDrag);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', stopDrag); };
  }, [expanded]);

  function beginDrag(event: React.PointerEvent<HTMLButtonElement>) {
    dragRef.current = { startY: event.clientY, startBottom: bottom, moved: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function openFromTouch() {
    if (!dragRef.current?.moved) setExpanded(true);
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

  return <button className="floating-assistant collapsed" style={{ bottom }} onPointerDown={beginDrag} onPointerUp={openFromTouch} aria-label="Open Prepwise AI assistant"><span className="assistant-orb"><Bot size={19} /></span><span>Ask AI</span><ChevronUp size={15} /></button>;
}
