"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Sparkles,
  Play,
  CheckCircle2,
  Loader2,
  Inbox,
  Zap,
  Globe2,
  ShieldCheck,
  BarChart3,
  Plug,
  Check,
  Plus,
  Bot,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "@/components/demo-badge";

const EASE = [0.22, 1, 0.36, 1] as const;

function useFadeUp() {
  const reduce = useReducedMotion();
  return (delay = 0) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: reduce ? 0.15 : 0.6, delay: reduce ? 0 : delay, ease: EASE },
  });
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------- Nav ---------------------------------- */

function Nav() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = ["Product", "How it works", "Pricing", "FAQ"];
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300",
          scrolled ? "border-white/10 bg-[#0b0b12]/80 shadow-2xl shadow-black/40 backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <a href="#" className="flex items-center gap-2 pl-2 text-sm font-semibold tracking-tight text-white">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-indigo-600 shadow-lg shadow-indigo-500/30">
            <Bot className="size-4 text-white" />
          </span>
          Relay
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              className="rounded-full px-3.5 py-1.5 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <a href="#" className="px-3 text-sm text-white/70 hover:text-white">Sign in</a>
          <a
            href="#pricing"
            className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            Start free
          </a>
        </div>
        <button className="p-2 text-white md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-4 top-16 rounded-2xl border border-white/10 bg-[#0b0b12]/95 p-3 backdrop-blur-xl md:hidden"
          >
            {links.map((l) => (
              <a
                key={l}
                onClick={() => setOpen(false)}
                href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                className="block rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/5"
              >
                {l}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* --------------------------------- Hero ---------------------------------- */

const TICKETS = [
  {
    channel: "Email",
    from: "dana@brightcart.io",
    subject: "Charged twice for my March order",
    steps: ["Read order #48213 in Shopify", "Found duplicate charge of $64.00", "Issued refund via Stripe"],
    reply: "Hi Dana, you were charged twice by mistake. I've refunded $64.00; it'll show in 3–5 days. Sorry about that!",
    time: "11s",
  },
  {
    channel: "Chat",
    from: "Visitor from Austin",
    subject: "Can I change my delivery address?",
    steps: ["Order #48390 not shipped yet", "Verified identity via email code", "Updated address in Shopify"],
    reply: "Done! Your order will now ship to 2201 Lake Austin Blvd. You'll get tracking once it leaves the warehouse.",
    time: "8s",
  },
  {
    channel: "WhatsApp",
    from: "+1 (415) ··· 0192",
    subject: "Where is my package?",
    steps: ["Looked up tracking on UPS", "Package is out for delivery", "Sent live tracking link"],
    reply: "Good news, it's out for delivery today and should arrive before 6pm. Live tracking: ups.com/t/1Z92…",
    time: "6s",
  },
];

function AgentPreview() {
  const [idx, setIdx] = React.useState(0);
  const [phase, setPhase] = React.useState<"idle" | "working" | "done">("done");
  const [visibleSteps, setVisibleSteps] = React.useState(3);
  const t = TICKETS[idx];

  const run = React.useCallback((i: number) => {
    setIdx(i);
    setPhase("working");
    setVisibleSteps(0);
    let s = 0;
    const iv = setInterval(() => {
      s += 1;
      setVisibleSteps(s);
      if (s >= 3) {
        clearInterval(iv);
        setTimeout(() => setPhase("done"), 350);
      }
    }, 520);
  }, []);

  return (
    <div className="grid text-left md:grid-cols-[240px_1fr]">
      {/* Inbox */}
      <div className="border-b border-white/10 bg-white/[0.02] md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs font-medium text-white/50">
          <Inbox className="size-3.5" /> Inbox · 3 open
        </div>
        {TICKETS.map((tk, i) => (
          <button
            key={tk.subject}
            onClick={() => run(i)}
            className={cn(
              "block w-full border-b border-white/5 px-4 py-3 text-left transition-colors",
              i === idx ? "bg-indigo-500/10" : "hover:bg-white/[0.03]"
            )}
          >
            <div className="flex items-center justify-between text-[11px] text-white/40">
              <span>{tk.channel}</span>
              {i === idx && phase === "done" && <span className="text-emerald-400">Resolved</span>}
            </div>
            <div className="mt-0.5 truncate text-[13px] font-medium text-white/90">{tk.subject}</div>
            <div className="truncate text-[11px] text-white/40">{tk.from}</div>
          </button>
        ))}
      </div>

      {/* Agent workspace */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-white/40">{t.channel} · {t.from}</div>
            <div className="mt-1 text-sm font-medium text-white">{t.subject}</div>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
              phase === "working" ? "border-amber-400/30 bg-amber-400/10 text-amber-300" : "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
            )}
          >
            {phase === "working" ? <Loader2 className="size-3 animate-spin" /> : <CheckCircle2 className="size-3" />}
            {phase === "working" ? "Relay is working" : `Resolved in ${t.time}`}
          </span>
        </div>

        <div className="mt-5 space-y-2">
          {t.steps.map((s, i) => (
            <motion.div
              key={t.subject + s}
              initial={false}
              animate={{ opacity: i < visibleSteps ? 1 : 0.25, x: i < visibleSteps ? 0 : -4 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2.5 font-mono text-xs text-white/70"
            >
              <span className={cn("grid size-4 place-items-center rounded-full", i < visibleSteps ? "bg-indigo-500/30 text-indigo-200" : "bg-white/5")}>
                {i < visibleSteps ? <Check className="size-2.5" /> : null}
              </span>
              {s}
            </motion.div>
          ))}
        </div>

        <div className="mt-5 min-h-[92px] rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <AnimatePresence mode="wait">
            {phase === "done" ? (
              <motion.p
                key={"r" + idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[13px] leading-relaxed text-white/80"
              >
                <span className="mb-1 block text-[11px] font-medium text-indigo-300">Reply sent</span>
                {t.reply}
              </motion.p>
            ) : (
              <motion.div key="w" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
                <div className="h-2.5 w-11/12 animate-shimmer rounded bg-[linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.12),rgba(255,255,255,0.04))] bg-[length:200%_100%]" />
                <div className="h-2.5 w-3/4 animate-shimmer rounded bg-[linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.12),rgba(255,255,255,0.04))] bg-[length:200%_100%]" />
                <div className="h-2.5 w-1/2 animate-shimmer rounded bg-[linear-gradient(90deg,rgba(255,255,255,0.04),rgba(255,255,255,0.12),rgba(255,255,255,0.04))] bg-[length:200%_100%]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-3 text-[11px] text-white/35">Click a ticket on the left to watch Relay handle it.</p>
      </div>
    </div>
  );
}

function Hero() {
  const fadeUp = useFadeUp();
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_60%,transparent_100%)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[120px]" />
        <div className="absolute left-[20%] top-40 h-[220px] w-[320px] rounded-full bg-fuchsia-600/15 blur-[100px]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center">
        <motion.a
          {...fadeUp(0)}
          href="#how-it-works"
          className="group mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md hover:border-indigo-400/40"
        >
          <Sparkles className="size-3.5 text-indigo-300" />
          New: Relay now answers on WhatsApp
          <ArrowRight className="size-3.5 text-white/40 transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <motion.h1
          {...fadeUp(0.08)}
          className="max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.05]"
        >
          Support that resolves,{" "}
          <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
            not just replies
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.16)} className="mt-6 max-w-2xl text-pretty text-base text-white/60 sm:text-lg">
          Relay is an AI agent that reads your tickets, takes action in Shopify, Stripe and your helpdesk, and closes 68% of conversations on its own.
        </motion.p>

        <motion.div {...fadeUp(0.24)} className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#pricing"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black shadow-[0_0_40px_-8px_rgba(129,140,248,0.8)] transition-transform hover:scale-[1.03] sm:w-auto"
          >
            Start free trial <ArrowRight className="size-4" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/10 sm:w-auto"
          >
            <Play className="size-3.5" /> See how it works
          </a>
        </motion.div>
        <motion.p {...fadeUp(0.3)} className="mt-4 text-xs text-white/40">
          14-day trial · No credit card · Live in 10 minutes
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-14 w-full max-w-4xl md:mt-16">
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl sm:p-3">
            <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-indigo-500/30 to-transparent opacity-60 blur-sm" />
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d15]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="ml-2 font-mono text-[11px] text-white/40">app.relay.ai/inbox</span>
              </div>
              <AgentPreview />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- Logos ---------------------------------- */

const LOGOS = ["Brightcart", "Northwind", "Lumen&Co", "Parcelly", "Fable Goods", "Kinetic", "Oakhouse", "Tandem"];

function Logos() {
  return (
    <section className="border-y border-white/5 py-10">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-white/35">Built for e-commerce and SaaS support teams</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
        <div className="flex w-max animate-marquee-x gap-14 pr-14">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <span key={i} className="text-xl font-semibold tracking-tight text-white/30">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Features -------------------------------- */

function Features() {
  return (
    <section id="product" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-indigo-300">Product</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">An agent, not a chatbot</h2>
        <p className="mt-4 text-white/55">It doesn&apos;t paste help-center links. It looks things up, takes action, and only hands off when a human is really needed.</p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-2">
        <Reveal className="md:col-span-4" delay={0.05}>
          <Card className="h-full">
            <CardHead icon={Zap} title="Takes real actions" text="Refunds, address changes, cancellations and order lookups, done inside your tools with the permissions you set." />
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                ["Refund issued", "$64.00", "text-emerald-300"],
                ["Address updated", "#48390", "text-indigo-300"],
                ["Subscription paused", "2 months", "text-fuchsia-300"],
              ].map(([a, b, c]) => (
                <div key={a} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/40">{a}</div>
                  <div className={cn("mt-1 font-mono text-sm", c)}>{b}</div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.1}>
          <Card className="h-full">
            <CardHead icon={Globe2} title="Every channel" text="Email, live chat, WhatsApp and Instagram DMs in one inbox." />
            <div className="mt-6 flex flex-wrap gap-2">
              {["Email", "Chat", "WhatsApp", "Instagram", "SMS"].map((c) => (
                <span key={c} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">{c}</span>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.05}>
          <Card className="h-full">
            <CardHead icon={ShieldCheck} title="Guardrails you control" text="Refund limits, approval rules, and a full audit log of every action." />
          </Card>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.1}>
          <Card className="h-full">
            <CardHead icon={BarChart3} title="Clear reporting" text="See resolution rate, time saved and CSAT per topic, every week." />
            <div className="mt-6 flex h-16 items-end gap-1.5">
              {[30, 42, 38, 55, 61, 58, 68].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                  className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/40 to-violet-400/80"
                />
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.15}>
          <Card className="h-full">
            <CardHead icon={Plug} title="Connects in minutes" text="Shopify, Stripe, Zendesk, Gorgias, Intercom, HubSpot and more." />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition-colors hover:border-white/20",
        className
      )}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-indigo-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
      {children}
    </div>
  );
}

function CardHead({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <>
      <div className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5">
        <Icon className="size-4 text-indigo-300" />
      </div>
      <h3 className="mt-4 text-base font-medium text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/50">{text}</p>
    </>
  );
}

/* ----------------------------- How it works ------------------------------ */

function HowItWorks() {
  const steps = [
    ["Connect your tools", "Sign in to Shopify, Stripe and your helpdesk. Relay reads your past tickets and help center."],
    ["Set the rules", "Choose what Relay can do alone, what needs approval, and when to hand off to your team."],
    ["Go live", "Start on one channel, watch it work in the inbox, then turn on the rest."],
  ];
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-24">
      <Reveal className="max-w-xl">
        <p className="text-sm font-medium text-indigo-300">How it works</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">Live before lunch</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className="relative h-full rounded-2xl border border-white/10 p-6">
              <span className="font-mono text-sm text-indigo-300">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-medium text-white">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Stats />
    </section>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (n: number) => {
      const p = Math.min(1, (n - start) / 1200);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

function Stats() {
  const s: [number, string, string][] = [
    [68, "%", "of tickets resolved without a human"],
    [9, "s", "median time to first reply"],
    [41, "h", "saved per agent each month"],
  ];
  return (
    <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
      {s.map(([n, suf, l]) => (
        <div key={l} className="bg-[#08080d] p-8">
          <div className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            <CountUp to={n} suffix={suf} />
          </div>
          <div className="mt-2 text-sm text-white/50">{l}</div>
        </div>
      ))}
      <p className="col-span-full bg-[#08080d] px-8 pb-6 text-[11px] text-white/30">Sample figures for this demo.</p>
    </div>
  );
}

/* -------------------------------- Pricing -------------------------------- */

function Pricing() {
  const [yearly, setYearly] = React.useState(true);
  const plans = [
    { name: "Starter", m: 49, y: 39, desc: "For small shops getting started.", features: ["500 resolutions / mo", "Email + chat", "Shopify & Stripe", "Basic reports"] },
    { name: "Growth", m: 199, y: 159, desc: "For teams with real volume.", features: ["3,000 resolutions / mo", "All channels incl. WhatsApp", "Approval rules", "Weekly insights", "Priority support"], popular: true },
    { name: "Scale", m: null, y: null, desc: "For high-volume and custom setups.", features: ["Unlimited resolutions", "Custom actions & APIs", "SSO & audit export", "Dedicated manager"] },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
      <Reveal className="mx-auto max-w-xl text-center">
        <p className="text-sm font-medium text-indigo-300">Pricing</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">Pay for results</h2>
        <p className="mt-4 text-white/55">You only pay for tickets Relay fully resolves.</p>
        <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-sm">
          {["Monthly", "Yearly"].map((l) => {
            const active = (l === "Yearly") === yearly;
            return (
              <button key={l} onClick={() => setYearly(l === "Yearly")} className="relative rounded-full px-4 py-1.5">
                {active && <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className={cn("relative", active ? "text-black" : "text-white/60")}>
                  {l} {l === "Yearly" && <span className={active ? "text-indigo-600" : "text-indigo-300"}>-20%</span>}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl border p-7",
                p.popular ? "border-indigo-400/40 bg-gradient-to-b from-indigo-500/15 to-transparent" : "border-white/10 bg-white/[0.02]"
              )}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 rounded-full bg-indigo-400 px-2.5 py-0.5 text-[11px] font-medium text-black">Most popular</span>
              )}
              <h3 className="text-lg font-medium text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-white/50">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1 text-white">
                {p.m === null ? (
                  <span className="text-4xl font-semibold tracking-tight">Custom</span>
                ) : (
                  <>
                    <span className="text-4xl font-semibold tracking-tight">
                      $
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={yearly ? "y" : "m"}
                          initial={{ y: 12, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -12, opacity: 0 }}
                          className="inline-block"
                        >
                          {yearly ? p.y : p.m}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="text-sm text-white/40">/ month</span>
                  </>
                )}
              </div>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                    <Check className="size-4 text-indigo-300" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={cn(
                  "mt-8 inline-flex h-10 items-center justify-center rounded-full text-sm font-medium transition-colors",
                  p.popular ? "bg-white text-black hover:bg-white/90" : "border border-white/15 text-white hover:bg-white/5"
                )}
              >
                {p.m === null ? "Talk to sales" : "Start free trial"}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ ---------------------------------- */

function FAQ() {
  const items = [
    ["What happens when Relay can't solve something?", "It hands the conversation to your team with a short summary and everything it already checked, so nobody has to ask the customer twice."],
    ["Can it make mistakes with refunds?", "You set the limits. For example: refunds under $100 go through automatically, anything bigger waits for a human to approve."],
    ["Which helpdesks does it work with?", "Zendesk, Gorgias, Intercom, Freshdesk and HubSpot, or you can use Relay's own inbox."],
    ["How long does setup take?", "Most teams are live on one channel in under 10 minutes."],
  ];
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-24">
      <Reveal className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Questions</h2>
      </Reveal>
      <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10">
        {items.map(([q, a], i) => (
          <div key={q}>
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="text-[15px] font-medium text-white">{q}</span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.2 }}>
                <Plus className="size-4 text-white/50" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-white/55">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- CTA ---------------------------------- */

function CTA() {
  return (
    <section className="px-4 pb-24">
      <Reveal>
        <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 px-6 py-16 text-center sm:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.35),transparent_60%)]" />
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">Give your team its evenings back</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/55">Start on one channel. If Relay doesn&apos;t resolve at least 40% of tickets in two weeks, you don&apos;t pay.</p>
          <a href="#pricing" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-transform hover:scale-[1.03]">
            Start free trial <ArrowRight className="size-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/40 sm:flex-row">
        <span className="flex items-center gap-2 text-white/70">
          <Bot className="size-4" /> Relay
        </span>
        <span>Fictional product, built as a design demo.</span>
      </div>
    </footer>
  );
}

export function LaunchPage() {
  return (
    <main className="min-h-dvh bg-[#08080d] text-white selection:bg-indigo-500/40">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <DemoBadge dark />
    </main>
  );
}
