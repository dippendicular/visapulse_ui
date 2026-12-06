'use client';
import { MessageCircle, Send, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { cn } from '@/components/ui';
import { WELCOME, aroraReply } from './replies';

interface Msg { id: number; from: 'arora' | 'user'; text: string }

const STORAGE = 'vp-arora-chat';
const AVATAR = '/assets/arora.svg';

/** Floating chat assistant (bottom-right). Conversation persists for the browser session. */
export function ChatWidget() {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: 'arora', text: WELCOME }]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [unread, setUnread] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE);
      if (saved) setMsgs(JSON.parse(saved) as Msg[]);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => { sessionStorage.setItem(STORAGE, JSON.stringify(msgs)); }, [msgs]);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' }); }, [msgs, typing, open]);
  useEffect(() => { if (open) { setUnread(false); input.current?.focus(); } }, [open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setMsgs((m) => [...m, { id: Date.now(), from: 'user', text }]);
    setDraft('');
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { id: Date.now() + 1, from: 'arora', text: aroraReply(text) }]);
      setTyping(false);
      if (!document.getElementById(panelId)) setUnread(true);
    }, 700 + Math.min(text.length * 15, 900));
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => { if (e.key === 'Escape') close(); };

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6" onKeyDown={onKey}>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Chat with Arora"
          className="flex h-[min(560px,calc(100svh-8rem))] w-[min(380px,calc(100vw-2rem))] origin-bottom-right animate-[chat-in_.25s_ease-out] flex-col overflow-hidden rounded-(--radius-panel) border border-line bg-card text-fg shadow-[0_30px_80px_-20px_rgb(40_20_10/0.4)]"
        >
          <header className="flex items-center gap-3 border-b border-line bg-band px-4 py-3">
            <span className="relative">
              <Image unoptimized src={AVATAR} alt="" width={40} height={40} className="rounded-full" />
              <span aria-hidden className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-band bg-emerald-500" />
            </span>
            <div className="flex-1">
              <p className="font-medium leading-tight">Arora</p>
              <p className="text-xs text-muted">Visa Pulse assistant · automated</p>
            </div>
            <button type="button" onClick={close} aria-label="Close chat" className="grid size-9 place-items-center rounded-full hover:bg-current/10">
              <X size={18} aria-hidden />
            </button>
          </header>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" role="log" aria-live="polite" aria-label="Conversation">
            {msgs.map((m) => (
              <div key={m.id} className={cn('flex items-end gap-2', m.from === 'user' && 'justify-end')}>
                {m.from === 'arora' ? <Image unoptimized src={AVATAR} alt="" width={24} height={24} className="shrink-0 rounded-full" /> : null}
                <p className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed',
                  m.from === 'user' ? 'rounded-br-md bg-accent text-white' : 'rounded-bl-md bg-band text-fg',
                )}>
                  <span className="sr-only">{m.from === 'user' ? 'You: ' : 'Arora: '}</span>{m.text}
                </p>
              </div>
            ))}
            {typing ? (
              <div className="flex items-end gap-2">
                <Image unoptimized src={AVATAR} alt="" width={24} height={24} className="rounded-full" />
                <p className="flex gap-1 rounded-2xl rounded-bl-md bg-band px-4 py-3" aria-label="Arora is typing">
                  {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </p>
              </div>
            ) : null}
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-line p-3">
            <label htmlFor={`${panelId}-input`} className="sr-only">Message Arora</label>
            <input
              ref={input}
              id={`${panelId}-input`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message…"
              autoComplete="off"
              maxLength={500}
              className="min-h-11 flex-1 rounded-full border border-line bg-surface px-4 text-sm outline-none focus:border-accent"
            />
            <button type="submit" disabled={!draft.trim() || typing} aria-label="Send" className="grid size-11 place-items-center rounded-full bg-accent text-white transition disabled:opacity-40">
              <Send size={18} aria-hidden />
            </button>
          </form>
          <p className="px-4 pb-3 text-center text-[11px] text-muted">Arora can give guidance but can make mistakes. Check important details with a licensed consultant.</p>
        </div>
      ) : null}

      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? 'Close chat with Arora' : 'Chat with Arora'}
        className="btn-glow group relative grid size-14 place-items-center rounded-full bg-accent text-white transition-transform hover:scale-105"
      >
        {open ? <X aria-hidden /> : (
          <>
            <Image unoptimized src={AVATAR} alt="" width={56} height={56} className="rounded-full ring-2 ring-accent" />
            <span aria-hidden className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full bg-accent ring-2 ring-surface"><MessageCircle size={13} /></span>
          </>
        )}
        {unread && !open ? <span aria-hidden className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-surface" /> : null}
      </button>
    </div>
  );
}
