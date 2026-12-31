import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Minus, RotateCcw } from 'lucide-react';

const MAX_QUERY_CHARS = 500;

const SUGGESTED_PROMPTS = [
  'Tell me about the My_Prints project',
  "Summarize Nagesha's Full Stack, Data Science & AI/ML skills",
  'Share education, CGPA, and contact info',
];

function SmileyAvatar({ size = 'md' }) {
  const dim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  return (
    <div
      className={`${dim} flex shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] p-1`}
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
        <circle cx="13" cy="14.5" r="2.2" fill="#FFFFFF" />
        <circle cx="23" cy="14.5" r="2.2" fill="#FFFFFF" />
        <path
          d="M11.5 22C13.2 25.2 22.8 25.2 24.5 22"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

const INITIAL_MESSAGE = {
  role: 'assistant',
  content:
    "Hi! I'm Smiley, Nagesha H's portfolio AI assistant. Ask me anything about Nagesha's skills, projects, education, certifications, or contact details.",
};

export default function SmileyChat({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onToggle();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  async function sendQuestion(questionText) {
    const trimmed = questionText.trim().slice(0, MAX_QUERY_CHARS);
    if (!trimmed || loading) return;

    const nextUserMsg = { role: 'user', content: trimmed };
    const updatedMessages = [...messages, nextUserMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const historyPayload = updatedMessages
        .slice(1, -1)
        .slice(-4)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.error || 'Unable to process your question right now. Please try again.',
          },
        ]);
        setLoading(false);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply || 'I could not generate a response. Please try asking again.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Unable to reach the server. Please make sure the backend is running on port 5000.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendQuestion(input);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {!isOpen ? (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Open Smiley AI Assistant"
          className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-left shadow-lg transition hover:-translate-y-0.5 hover:border-indigo-300"
        >
          <SmileyAvatar />
          <div>
            <span className="flex items-center gap-1 text-xs font-semibold text-[#111827]">
              Ask Smiley AI
              <Sparkles className="h-3.5 w-3.5 text-[#4F46E5]" />
            </span>
            <span className="block text-[11px] text-gray-500">Portfolio Assistant</span>
          </div>
        </button>
      ) : (
        <div className="flex h-[min(480px,calc(100dvh-2rem))] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[385px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <SmileyAvatar />
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">Smiley AI</h3>
                <p className="text-[11px] text-gray-500">Portfolio Q&amp;A Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset chat"
                aria-label="Reset chat"
                className="rounded-lg p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#111827]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onToggle}
                title="Minimize chat"
                aria-label="Minimize Smiley chat"
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2 py-1 text-xs font-medium text-gray-600 transition hover:bg-gray-100 hover:text-[#111827]"
              >
                <Minus className="h-3.5 w-3.5" />
                <span>Minimize</span>
              </button>
            </div>
          </div>

          {/* Scrollable Messages */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#FAFAFA] px-4 py-3">
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={`${msg.role}-${index}`}
                  className={`flex items-start gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && <SmileyAvatar size="sm" />}
                  <div
                    className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      isUser
                        ? 'bg-[#4F46E5] font-medium text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#111827]'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2">
                <SmileyAvatar size="sm" />
                <div className="rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs text-gray-500">
                  Smiley is thinking...
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* 3 Suggested Recruiter Prompt Chips */}
          {messages.length <= 2 && (
            <div className="flex shrink-0 flex-wrap gap-1.5 border-t border-[#E5E7EB] bg-white px-3 py-2">
              {SUGGESTED_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => sendQuestion(q)}
                  className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-medium text-gray-700 transition hover:border-[#4F46E5] hover:text-[#4F46E5] disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-[#E5E7EB] bg-white p-3">
            <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1.5 focus-within:border-[#4F46E5] focus-within:bg-white">
              <input
                type="text"
                maxLength={MAX_QUERY_CHARS}
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, MAX_QUERY_CHARS))}
                placeholder="Ask about skills, projects, or CGPA..."
                className="w-full bg-transparent py-1 text-xs text-[#111827] placeholder-gray-400 outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length === 0}
                aria-label="Send message to Smiley"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#4F46E5] text-white transition hover:bg-[#4338CA] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-0.5 text-[10px] text-gray-400">
              <span>Portfolio scope only · Esc to minimize</span>
              <span className="font-mono">
                {input.length}/{MAX_QUERY_CHARS}
              </span>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
