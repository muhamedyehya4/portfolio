"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUp,
  Square,
  Paperclip,
  Copy,
  Check,
  RotateCcw,
  Plus,
  MessageSquare,
  ChevronDown,
  Sparkles,
  PanelLeft,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "@/components/demo-badge";
import { SUGGESTIONS, replyFor } from "./replies";

type Msg = { id: string; role: "user" | "assistant"; text: string; done: boolean };
type Chat = { id: string; title: string; messages: Msg[] };

const MODELS = [
  { id: "atlas-pro", name: "Atlas Pro", desc: "Best for complex tasks" },
  { id: "atlas-fast", name: "Atlas Fast", desc: "Quick everyday answers" },
];

const uid = () => Math.random().toString(36).slice(2, 10);

/* ----------------------------- Tiny markdown ----------------------------- */

function inline(text: string, key: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={key + i} className="font-semibold text-white">{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={key + i} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-violet-200">{p.slice(1, -1)}</code>;
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={key + i}>{p.slice(1, -1)}</em>;
    return <React.Fragment key={key + i}>{p}</React.Fragment>;
  });
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="my-3 overflow-hidden rounded-xl border border-white/10 bg-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[11px] text-white/40">
        <span className="font-mono">{lang || "code"}</span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="inline-flex items-center gap-1 hover:text-white"
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />} {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[12.5px] leading-relaxed text-emerald-100/90">{code}</pre>
    </div>
  );
}

function Markdown({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  const blocks = text.split(/```/);
  blocks.forEach((block, bi) => {
    if (bi % 2 === 1) {
      const nl = block.indexOf("\n");
      out.push(<CodeBlock key={"c" + bi} lang={block.slice(0, nl).trim()} code={block.slice(nl + 1).replace(/\n$/, "")} />);
      return;
    }
    const lines = block.split("\n");
    let list: { ordered: boolean; items: string[] } | null = null;
    const flush = (k: string) => {
      if (!list) return;
      const L = list;
      out.push(
        L.ordered ? (
          <ol key={k} className="my-2 list-decimal space-y-1 pl-5 marker:text-white/40">{L.items.map((it, i) => <li key={i}>{inline(it, k + i)}</li>)}</ol>
        ) : (
          <ul key={k} className="my-2 list-disc space-y-1 pl-5 marker:text-white/40">{L.items.map((it, i) => <li key={i}>{inline(it, k + i)}</li>)}</ul>
        )
      );
      list = null;
    };
    lines.forEach((line, li) => {
      const k = `b${bi}l${li}`;
      const ol = line.match(/^\d+\.\s+(.*)/);
      const ul = line.match(/^[-*]\s+(.*)/);
      if (ol || ul) {
        const ordered = !!ol;
        if (list && list.ordered !== ordered) flush(k + "f");
        if (!list) list = { ordered, items: [] };
        list.items.push((ol || ul)![1]);
        return;
      }
      flush(k + "f");
      if (line.trim() === "") return;
      out.push(<p key={k} className="my-2 first:mt-0">{inline(line, k)}</p>);
    });
    flush(`b${bi}end`);
  });
  return <>{out}</>;
}

/* ------------------------------- Messages -------------------------------- */

function AssistantMessage({ msg, onRegenerate, streaming }: { msg: Msg; onRegenerate: () => void; streaming: boolean }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
      <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500">
        <Sparkles className="size-3.5 text-white" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[15px] leading-relaxed text-white/80">
          {msg.text ? <Markdown text={msg.text} /> : <ThinkingDots />}
          {!msg.done && msg.text && <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-blink bg-violet-300" />}
        </div>
        {msg.done && !streaming && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 flex items-center gap-1 text-white/40">
            {[
              {
                icon: copied ? Check : Copy,
                label: "Copy",
                fn: () => {
                  navigator.clipboard?.writeText(msg.text);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                },
              },
              { icon: RotateCcw, label: "Regenerate", fn: onRegenerate },
              { icon: ThumbsUp, label: "Good", fn: () => {} },
              { icon: ThumbsDown, label: "Bad", fn: () => {} },
            ].map(({ icon: I, label, fn }) => (
              <button key={label} onClick={fn} aria-label={label} title={label} className="rounded-md p-1.5 transition-colors hover:bg-white/5 hover:text-white">
                <I className="size-3.5" />
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-white/50"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/* --------------------------------- Input --------------------------------- */

function Composer({ onSend, onStop, streaming, model, setModel }: { onSend: (t: string) => void; onStop: () => void; streaming: boolean; model: string; setModel: (m: string) => void }) {
  const [value, setValue] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLTextAreaElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);
  const send = () => {
    if (!value.trim() || streaming) return;
    onSend(value.trim());
    setValue("");
  };
  const current = MODELS.find((m) => m.id === model)!;
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-black/40 backdrop-blur-xl transition-colors focus-within:border-violet-400/40">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            send();
          }
        }}
        rows={1}
        placeholder="Ask Atlas anything…"
        className="block max-h-[200px] w-full resize-none bg-transparent px-3 pt-2 pb-1 text-[15px] text-white outline-none placeholder:text-white/35"
      />
      <div className="flex items-center justify-between px-1 pt-1">
        <div className="flex items-center gap-1">
          <button className="grid size-8 place-items-center rounded-full text-white/50 hover:bg-white/5 hover:text-white" aria-label="Attach file">
            <Paperclip className="size-4" />
          </button>
          <div className="relative">
            <button onClick={() => setOpen((o) => !o)} className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-medium text-white/60 hover:bg-white/5 hover:text-white">
              {current.name} <ChevronDown className="size-3" />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-10 left-0 z-20 w-56 rounded-2xl border border-white/10 bg-[#1a1a1f] p-1.5 shadow-2xl"
                >
                  {MODELS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setModel(m.id);
                        setOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-white/5"
                    >
                      <span>
                        <span className="block text-sm text-white">{m.name}</span>
                        <span className="block text-xs text-white/40">{m.desc}</span>
                      </span>
                      {m.id === model && <Check className="size-4 text-violet-300" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {streaming ? (
          <button onClick={onStop} className="grid size-8 place-items-center rounded-full bg-white text-black" aria-label="Stop">
            <Square className="size-3 fill-current" />
          </button>
        ) : (
          <button
            onClick={send}
            disabled={!value.trim()}
            className="grid size-8 place-items-center rounded-full bg-white text-black transition-all disabled:bg-white/10 disabled:text-white/30"
            aria-label="Send"
          >
            <ArrowUp className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------- App ---------------------------------- */

const SEED: Chat[] = [
  { id: "s1", title: "Pricing page copy ideas", messages: [] },
  { id: "s2", title: "Refund policy draft", messages: [] },
  { id: "s3", title: "Weekly team update", messages: [] },
];

export function Assistant() {
  const [chats, setChats] = React.useState<Chat[]>([]);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [streaming, setStreaming] = React.useState(false);
  const [model, setModel] = React.useState("atlas-pro");
  const [side, setSide] = React.useState(true);
  const timer = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const bottom = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (window.innerWidth < 768) setSide(false);
  }, []);

  const active = chats.find((c) => c.id === activeId) ?? null;
  const messages = active?.messages ?? [];

  React.useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, messages[messages.length - 1]?.text.length]);

  const stream = (chatId: string, msgId: string, full: string) => {
    setStreaming(true);
    let i = 0;
    const start = setTimeout(() => {
      timer.current = setInterval(() => {
        i = Math.min(full.length, i + 2 + Math.floor(Math.random() * 5));
        setChats((cs) =>
          cs.map((c) =>
            c.id !== chatId ? c : { ...c, messages: c.messages.map((m) => (m.id === msgId ? { ...m, text: full.slice(0, i), done: i >= full.length } : m)) }
          )
        );
        if (i >= full.length) {
          clearInterval(timer.current!);
          timer.current = null;
          setStreaming(false);
        }
      }, 22);
    }, 650);
    timer.current = start as unknown as ReturnType<typeof setInterval>;
  };

  const stop = () => {
    if (timer.current) {
      clearInterval(timer.current);
      clearTimeout(timer.current as unknown as ReturnType<typeof setTimeout>);
    }
    timer.current = null;
    setStreaming(false);
    setChats((cs) => cs.map((c) => (c.id !== activeId ? c : { ...c, messages: c.messages.map((m) => (m.done ? m : { ...m, done: true })) })));
  };

  const send = (text: string) => {
    let chatId = activeId;
    const userMsg: Msg = { id: uid(), role: "user", text, done: true };
    const botMsg: Msg = { id: uid(), role: "assistant", text: "", done: false };
    if (!chatId) {
      chatId = uid();
      const title = text.length > 34 ? text.slice(0, 34) + "…" : text;
      setChats((cs) => [{ id: chatId!, title, messages: [userMsg, botMsg] }, ...cs]);
      setActiveId(chatId);
    } else {
      setChats((cs) => cs.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, userMsg, botMsg] } : c)));
    }
    stream(chatId, botMsg.id, replyFor(text));
  };

  const regenerate = () => {
    if (!active) return;
    const lastUser = [...active.messages].reverse().find((m) => m.role === "user");
    const lastBot = [...active.messages].reverse().find((m) => m.role === "assistant");
    if (!lastUser || !lastBot) return;
    setChats((cs) => cs.map((c) => (c.id === active.id ? { ...c, messages: c.messages.map((m) => (m.id === lastBot.id ? { ...m, text: "", done: false } : m)) } : c)));
    stream(active.id, lastBot.id, replyFor(lastUser.text));
  };

  const newChat = () => {
    if (streaming) stop();
    setActiveId(null);
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#0f0f12] text-white">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {side && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 264, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 z-30 shrink-0 overflow-hidden border-r border-white/5 bg-[#0a0a0c] md:relative"
          >
            <div className="flex h-full w-[264px] flex-col p-3">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-violet-400 to-fuchsia-500">
                    <Sparkles className="size-3.5" />
                  </span>
                  Atlas
                </span>
                <button onClick={() => setSide(false)} className="rounded-md p-1.5 text-white/50 hover:bg-white/5 hover:text-white" aria-label="Close sidebar">
                  <PanelLeft className="size-4" />
                </button>
              </div>
              <button onClick={newChat} className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/5">
                <Plus className="size-4" /> New chat
              </button>
              <div className="mt-6 px-2 text-[11px] font-medium uppercase tracking-wider text-white/30">Recent</div>
              <div className="no-scrollbar mt-2 flex-1 space-y-0.5 overflow-y-auto">
                <AnimatePresence initial={false}>
                  {[...chats, ...SEED].map((c) => (
                    <motion.button
                      key={c.id}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      onClick={() => c.messages.length && setActiveId(c.id)}
                      className={cn(
                        "flex w-full items-center gap-2 truncate rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                        c.id === activeId ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <MessageSquare className="size-3.5 shrink-0" />
                      <span className="truncate">{c.title}</span>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-3 text-xs text-white/60">
                <div className="font-medium text-white">Demo workspace</div>
                Answers are pre-written so you can try the interface.
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 px-4">
          {!side && (
            <button onClick={() => setSide(true)} className="rounded-md p-1.5 text-white/50 hover:bg-white/5 hover:text-white" aria-label="Open sidebar">
              <PanelLeft className="size-4" />
            </button>
          )}
          <span className="text-sm text-white/50">{active ? active.title : "New chat"}</span>
        </header>

        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center px-4 pb-24">
              <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />
              <h1 className="animate-text-focus-in text-center text-3xl font-semibold tracking-tight sm:text-4xl">What can I help with?</h1>
              <div className="mt-8 grid w-full gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s, i) => (
                  <motion.button
                    key={s.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06 }}
                    onClick={() => send(s.prompt)}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <div className="text-sm font-medium text-white">{s.title}</div>
                    <div className="text-sm text-white/45">{s.sub}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-8 px-4 py-6">
              {messages.map((m) =>
                m.role === "user" ? (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                    <div className="max-w-[80%] rounded-3xl rounded-br-lg bg-white/10 px-4 py-2.5 text-[15px] leading-relaxed text-white">{m.text}</div>
                  </motion.div>
                ) : (
                  <AssistantMessage key={m.id} msg={m} onRegenerate={regenerate} streaming={streaming} />
                )
              )}
              <div ref={bottom} className="h-4" />
            </div>
          )}
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 pb-5">
          <Composer onSend={send} onStop={stop} streaming={streaming} model={model} setModel={setModel} />
          <p className="mt-2 text-center text-[11px] text-white/30">Atlas is a demo. Answers are pre-written.</p>
        </div>
      </div>
      <DemoBadge dark position="top-right" />
    </div>
  );
}
