import React, { useState } from 'react';
import { Dialog } from '../ui/dialog';
import { Button, Input, Textarea } from '../ui/button';

export default function AIAssistantButton() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    const q = question.trim();
    if (!q) return;

    // Add user message and a temporary 'thinking' message
    setMessages((m) => [...m, { from: 'user', text: q }, { from: 'assistant', text: 'Thinking...' }]);
    setQuestion('');
    setLoading(true);
    try {
      const endpoint = process.env.REACT_APP_ASSISTANT_URL || '/api/assistant';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });

      if (!res.ok) throw new Error(`Network response was not ok: ${res.status}`);
      const data = await res.json();

      setMessages((m) => {
        const copy = [...m];
        const text = data.answer || 'Sorry, I could not find an answer.';
        const source = data.source || 'server';
        if (copy.length > 0 && copy[copy.length - 1].from === 'assistant' && copy[copy.length - 1].text === 'Thinking...') {
          copy[copy.length - 1] = { from: 'assistant', text, source };
        } else {
          copy.push({ from: 'assistant', text, source });
        }
        return copy;
      });
    } catch (err) {
      console.error('Assistant send error:', err);

      // Local fallback: simple keyword-based responses (works offline)
      const fallback = (() => {
        const qq = q.toLowerCase();
        if (!qq) return "Please enter a question and I'll try to help.";
        if (qq.includes('price') || qq.includes('cost') || qq.includes('fee')) {
          return "Our course prices start from PKR 12,000; contact us for current promotions or official pricing details. (local)";
        } else if (qq.includes('enroll') || qq.includes('enrol') || qq.includes('register')) {
          return "You can enroll from the Courses page — choose a course and click the Enroll button, or message us with your preferred course and we'll assist. (local)";
        } else if (qq.includes('test') || qq.includes('practice')) {
          return "We offer multiple practice tests — check the Practice Tests section for full mock tests and sample questions. (local)";
        } else if (qq.includes('duration') || qq.includes('length')) {
          return "Course durations vary; many short courses run for 4-8 weeks while full preparations may be longer. See course detail pages for specifics. (local)";
        }
        return "Sorry, the assistant is unavailable right now. (local)";
      })();

      setMessages((m) => {
        const copy = [...m];
        if (copy.length > 0 && copy[copy.length - 1].from === 'assistant' && copy[copy.length - 1].text === 'Thinking...') {
          copy[copy.length - 1] = { from: 'assistant', text: fallback, source: 'local' };
        } else {
          copy.push({ from: 'assistant', text: fallback, source: 'local' });
        }
        return copy;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Trigger button (above the WhatsApp button) */}
      <div className="fixed z-50 right-4 bottom-20 md:right-8 md:bottom-20">
        <button
          aria-label="Open AI Assistant"
          onClick={() => setOpen(true)}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-violet-600 hover:bg-violet-700 shadow-lg flex items-center justify-center transition-transform transform hover:scale-105"
          title="AI Assistant"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-7 h-7 text-white fill-current">
            <path d="M12 3C7.03 3 3 6.58 3 11c0 2.36 1.12 4.47 2.95 6.03-.09.67-.49 3.11-.7 3.97 0 0 .9-.25 1.9-.61C8.48 20.86 10.17 21 12 21c4.97 0 9-3.58 9-8s-4.03-10-9-10zM8 11c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" />
          </svg>
        </button>
      </div>

      {/* Dialog content */}
      <div>
        {open && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-black/40">
            <div className="w-full max-w-md rounded-t-lg sm:rounded-lg bg-white p-4 sm:p-6 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">AI Assistant</h3>
                <button className="text-xl" onClick={() => setOpen(false)}>×</button>
              </div>

              <div className="max-h-64 overflow-auto space-y-3 mb-3">
                {messages.length === 0 && (
                  <div className="text-sm text-slate-500">Ask me anything about courses, pricing, enrollment, or tests.</div>
                )}
                {messages.map((m, idx) => (
                  <div key={idx} className={`p-3 rounded-md ${m.from === 'user' ? 'bg-slate-100 text-slate-900 ml-auto max-w-[80%]' : 'bg-violet-50 text-slate-900 max-w-[80%]'}`}>
                    <div className="text-sm">{m.text}</div>
                    {m.from === 'assistant' && m.source && (
                      <div className="text-xs text-slate-400 mt-1">{m.source === 'llm' ? 'LLM' : m.source}</div>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Type your question..."
                />
                <div className="flex items-center justify-end space-x-2">
                  <Button variant="ghost" onClick={() => { setOpen(false); }}>Close</Button>
                  <Button onClick={send} disabled={loading}>{loading ? 'Thinking...' : 'Send'}</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Dialog>
  );
}
