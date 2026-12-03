import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Live demos" };
import { ArrowUpRight, Bot, LayoutDashboard, MessageSquare, CalendarDays } from "lucide-react";

const DEMOS = [
  {
    href: "/demos/relay",
    title: "SaaS landing page",
    name: "Relay",
    desc: "Marketing site for an AI support product: interactive product preview, animated pricing toggle, bento features, FAQ.",
    icon: Bot,
    bg: "bg-[#08080d]",
    accent: "from-indigo-500/40 to-fuchsia-500/20",
  },
  {
    href: "/demos/northwind",
    title: "Analytics dashboard",
    name: "Northwind",
    desc: "Store admin with KPIs, revenue chart with period comparison, traffic sources and a searchable, sortable orders table.",
    icon: LayoutDashboard,
    bg: "bg-neutral-100",
    accent: "from-indigo-400/30 to-cyan-300/20",
  },
  {
    href: "/demos/atlas",
    title: "AI chat app",
    name: "Atlas",
    desc: "ChatGPT-style interface: streaming answers, markdown and code blocks, stop and regenerate, model picker, chat history.",
    icon: MessageSquare,
    bg: "bg-[#0f0f12]",
    accent: "from-violet-500/40 to-fuchsia-500/20",
  },
  {
    href: "/demos/haven",
    title: "Booking app",
    name: "Haven Studio",
    desc: "Appointment flow for a service business: treatments, specialist, live calendar slots, form validation, confirmation.",
    icon: CalendarDays,
    bg: "bg-[#f6f1ea]",
    accent: "from-emerald-700/25 to-amber-500/20",
  },
];

export default function Home() {
  return (
    <main className="min-h-dvh bg-white px-4 py-16 text-neutral-900 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-indigo-600">Live demos</p>
        <h1 className="mt-2 animate-text-focus-in text-4xl font-semibold tracking-tight sm:text-5xl">Things I can build for you</h1>
        <p className="mt-4 max-w-xl text-neutral-500">
          Clickable front-end demos of the projects clients ask for most. Fictional brands, sample data, real interfaces.{" "}
          <a href="/" className="font-medium text-neutral-900 underline underline-offset-4">
            Back to portfolio
          </a>
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {DEMOS.map(({ href, title, name, desc, icon: Icon, bg, accent }, i) => (
            <Link
              key={href}
              href={href}
              style={{ animationDelay: `${i * 80}ms` }}
              className="group animate-scale-in-center overflow-hidden rounded-3xl border border-neutral-200 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-neutral-200"
            >
              <div className={`relative grid h-44 place-items-center overflow-hidden ${bg}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-80 transition-opacity group-hover:opacity-100`} />
                <div className="relative flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
                  <Icon className={`size-5 ${bg.includes("#0") ? "text-white" : "text-neutral-800"}`} />
                  <span className={`text-lg font-semibold ${bg.includes("#0") ? "text-white" : "text-neutral-800"}`}>{name}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">{title}</h2>
                  <ArrowUpRight className="size-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-900" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
