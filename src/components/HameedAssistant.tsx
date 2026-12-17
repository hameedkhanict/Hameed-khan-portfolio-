import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Globe,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  { label: 'Services & Stack', prompt: 'What services and technologies does Hameed work with?' },
  { label: 'اردو میں پوچھیں', prompt: 'حمید خان کون سی ویب ڈویلپمنٹ سروسز فراہم کرتے ہیں؟' },
  { label: 'हिन्दी में पूछें', prompt: 'हमीद खान कौन-सी सेवाएँ और तकनीकें प्रदान करते हैं?' },
  { label: 'اسأل بالعربية', prompt: 'ما هي الخدمات والتقنيات التي يقدمها حميد خان؟' },
];

function AnimatedAIIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="ai-orb-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C4B5FD" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="12"
        stroke="url(#ai-orb-grad)"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        className="origin-center animate-[spin_12s_linear_infinite]"
      />
      <path
        d="M16 6.5L18.4 13.6L25.5 16L18.4 18.4L16 25.5L13.6 18.4L6.5 16L13.6 13.6L16 6.5Z"
        fill="url(#ai-orb-grad)"
      />
      <circle cx="16" cy="16" r="2.2" fill="#F8FAFC" />
    </svg>
  );
}

export function HameedAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    canRetry: boolean;
  } | null>(null);
  const [lastPayload, setLastPayload] = useState<ChatMessage[] | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 160);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, errorState]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open]);

  const dispatchConversation = async (conversation: ChatMessage[]) => {
    setLoading(true);
    setErrorState(null);
    setLastPayload(conversation);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversation.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        code?: string;
      };

      if (!res.ok || !data.reply) {
        setErrorState({
          message:
            data.error ||
            'Unable to get a response right now. Please try again.',
          canRetry: data.code !== 'AI_NOT_CONFIGURED',
        });
        return;
      }

      const replyMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, replyMessage]);
      setLastPayload(null);
    } catch {
      setErrorState({
        message: 'Network error while reaching Hameed AI. Please retry.',
        canRetry: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextConversation = [...messages, userMsg];
    setMessages(nextConversation);
    if (!textToSend) setInput('');
    void dispatchConversation(nextConversation);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  const handleRetry = () => {
    if (!lastPayload || loading) return;
    void dispatchConversation(lastPayload);
  };

  return (
    <>
      {/* Glassmorphism Chat Window */}
      <div
        role="dialog"
        aria-modal="false"
        aria-label="Hameed AI Assistant"
        aria-hidden={!open}
        className={`fixed inset-x-4 bottom-20 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11111B]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(139,92,246,0.18)] backdrop-blur-xl transition-all duration-200 sm:inset-x-auto sm:left-7 sm:bottom-24 sm:h-[500px] sm:w-[390px] ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-gradient-to-r from-[#8B5CF6]/15 via-[#11111B] to-[#3B82F6]/15 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#08080D]/80 shadow-[0_0_18px_rgba(139,92,246,0.28)]">
              <AnimatedAIIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#F8FAFC]">
                Hameed AI Assistant
              </h3>
              <p className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                <Globe className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                <span>Multilingual · English, Urdu, Hindi, Arabic</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close AI assistant"
            onClick={() => setOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
          {messages.length === 0 && (
            <div className="space-y-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#08080D]/70 p-3.5 text-sm leading-relaxed text-[#E2E8F0]">
                Hello! Ask me anything about Hameed Khan&apos;s skills, web
                development services, or how to start a project. Feel free to
                write in English, Urdu, Hindi, Arabic, or your preferred
                language.
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#A1A1AA]">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleSend(item.prompt)}
                      className="rounded-lg border border-white/[0.1] bg-[#08080D]/75 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90 transition-colors hover:border-[#8B5CF6]/55 hover:bg-[#19192A] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                dir="auto"
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'rounded-br-sm bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-[#F8FAFC] shadow-[0_6px_20px_rgba(139,92,246,0.28)]'
                    : 'rounded-bl-sm border border-white/[0.08] bg-[#08080D]/85 text-[#E2E8F0]'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex justify-start">
              <div
                aria-label="Hameed AI is typing"
                className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/[0.08] bg-[#08080D]/85 px-4 py-3"
              >
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#A78BFA] [animation-delay:-0.25s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#8B5CF6] [animation-delay:-0.12s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#3B82F6]" />
              </div>
            </div>
          )}

          {/* Error & Retry State */}
          {errorState && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-200"
            >
              <div className="flex items-start gap-2">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                  aria-hidden="true"
                />
                <div className="flex-1 space-y-2">
                  <p>{errorState.message}</p>
                  {errorState.canRetry && lastPayload && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.15] bg-[#11111B] px-2.5 py-1 text-xs font-semibold text-[#F8FAFC] hover:border-[#8B5CF6]/55 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-white/[0.08] bg-[#08080D]/75 p-3"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              dir="auto"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in any language..."
              aria-label="Message Hameed AI Assistant"
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-white/[0.1] bg-[#11111B] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A1A1AA]/60 outline-none transition-colors focus:border-[#8B5CF6] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-[#F8FAFC] shadow-[0_4px_16px_rgba(139,92,246,0.35)] transition-all hover:brightness-110 disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      {/* Floating AI Assistant Trigger */}
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-7 sm:left-7">
        <div className="group relative flex items-center">
          <button
            type="button"
            aria-label={
              open ? 'Close Hameed AI Assistant' : 'Open Hameed AI Assistant'
            }
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-gradient-to-br from-[#17142B] via-[#11111B] to-[#121A33] text-[#F8FAFC] shadow-[0_10px_32px_rgba(139,92,246,0.35)] transition-all duration-200 hover:scale-105 hover:border-[#8B5CF6]/80 hover:shadow-[0_12px_38px_rgba(59,130,246,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:h-14 sm:w-14 cursor-pointer"
          >
            {open ? (
              <X className="h-5 w-5 text-[#F8FAFC]" aria-hidden="true" />
            ) : (
              <AnimatedAIIcon className="h-7 w-7" />
            )}
          </button>

          <span
            role="tooltip"
            className="pointer-events-none ml-3 hidden rounded-lg border border-white/[0.12] bg-[#11111B]/95 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#F8FAFC] opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block"
          >
            Ask Hameed AI
          </span>
        </div>
      </div>
    </>
  );
}
