import { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';

const suggestions = ['Explain a difficult step', 'Give me a study plan'];

function localAnswer(question: string) {
  const text = question.toLowerCase();
  if (text.includes('chem')) return 'For Chemistry, name the topic first, then write the equation or definition you remember. Check one step at a time and look for balanced atoms and charges.';
  if (text.includes('math') || text.includes('equation') || text.includes('calculate')) return 'Break the problem into known values, the formula, and one small step at a time. Write the units beside each value before calculating.';
  if (text.includes('study') || text.includes('plan')) return 'Try a focused 25-minute block: 15 minutes reviewing one topic, 8 minutes answering questions, then 2 minutes writing what to revisit.';
  return 'I’m your offline study helper. Ask about Chemistry, Mathematics, a difficult step, or a revision plan and I’ll give you a focused hint.';
}

export function AssistantPage() {
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const clean = question.trim();
    if (!clean) return;
    setReply(localAnswer(clean));
    setQuestion('');
  }

  return <div className="page inner-page assistant-page"><header className="inner-header"><div><p className="eyebrow">Study support</p><h1>AI assistant</h1><p className="muted">Private, bundled, and available without internet.</p></div><span className="assistant-mark"><Bot size={22} /></span></header><section className="assistant-card"><div className="assistant-bubble"><Sparkles size={20} /><div><strong>Prepwise AI</strong><p>{reply || 'Ask for a hint, not a shortcut. Your question stays on this device.'}</p></div></div><div className="suggestion-row">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => setQuestion(suggestion)}>{suggestion}</button>)}</div><form className="assistant-input" onSubmit={submit}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about a topic or study plan…" aria-label="Ask the offline study helper" /><button type="submit" aria-label="Send question"><Send size={18} /></button></form></section></div>;
}
