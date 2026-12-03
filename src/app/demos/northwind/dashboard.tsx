"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { RevenueChart, Donut } from "./charts";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  BarChart3,
  Settings,
  Search,
  Bell,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ArrowUpDown,
  Download,
  Menu,
  X,
  CircleDollarSign,
  MousePointerClick,
  Receipt,
  Percent,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "@/components/demo-badge";
import { CHANNELS, ORDERS, PRODUCTS, slice, type OrderStatus, type Range } from "./data";

const money = (n: number, d = 0) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: d, minimumFractionDigits: d });
const num = (n: number) => n.toLocaleString("en-US");

const NAV = [
  { icon: LayoutDashboard, label: "Overview" },
  { icon: ShoppingBag, label: "Orders", count: 12 },
  { icon: Package, label: "Products" },
  { icon: Users, label: "Customers" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [active, setActive] = React.useState("Overview");
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-200/80 bg-white px-3 py-4 transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-3">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg bg-neutral-900 text-sm font-semibold text-white">N</div>
            <div>
              <div className="text-sm font-semibold text-neutral-900">Northwind</div>
              <div className="text-[11px] text-neutral-500">Home goods store</div>
            </div>
          </div>
          <button className="lg:hidden" onClick={onClose} aria-label="Close menu">
            <X className="size-4 text-neutral-500" />
          </button>
        </div>
        <nav className="mt-8 space-y-0.5">
          {NAV.map(({ icon: Icon, label, count }) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={cn(
                "relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active === label ? "text-neutral-900" : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
              )}
            >
              {active === label && (
                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-lg bg-neutral-100" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />
              )}
              <Icon className="relative size-4" />
              <span className="relative">{label}</span>
              {count && <span className="relative ml-auto rounded-md bg-indigo-50 px-1.5 text-[11px] font-medium text-indigo-600">{count}</span>}
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-xl border border-neutral-200 bg-gradient-to-br from-indigo-50 to-white p-4">
          <div className="text-sm font-medium text-neutral-900">Monthly goal</div>
          <div className="mt-1 text-xs text-neutral-500">$142k of $160k</div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-200">
            <motion.div initial={{ width: 0 }} animate={{ width: "89%" }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="h-full rounded-full bg-indigo-600" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-amber-200 to-rose-300 text-xs font-semibold text-neutral-800">JD</div>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium text-neutral-900">Jordan Diaz</div>
            <div className="truncate text-[11px] text-neutral-500">Store owner</div>
          </div>
        </div>
      </aside>
    </>
  );
}

function Sparkline({ data: raw, up }: { data: number[]; up: boolean }) {
  const size = Math.max(1, Math.ceil(raw.length / 12));
  const data: number[] = [];
  for (let i = 0; i < raw.length; i += size) {
    const c = raw.slice(i, i + size);
    data.push(c.reduce((a, b) => a + b, 0) / c.length);
  }
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26 - 2}`).join(" ");
  const color = up ? "#10b981" : "#f43f5e";
  const id = React.useId();
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-10 w-full">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,30 ${pts} 100,30`} fill={`url(#${id})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  delta,
  series,
  i,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  delta: number;
  series: number[];
  i: number;
}) {
  const up = delta >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm text-neutral-500">
          <Icon className="size-4" />
          {label}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
            up ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          )}
        >
          {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {up ? "+" : ""}
          {delta.toFixed(1)}%
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 tabular-nums"
        >
          {value}
        </motion.div>
      </AnimatePresence>
      <div className="mt-2">
        <Sparkline data={series} up={up} />
      </div>
    </motion.div>
  );
}

function pct(a: number, b: number) {
  return b === 0 ? 0 : ((a - b) / b) * 100;
}

const STATUS_STYLE: Record<OrderStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Shipped: "bg-indigo-50 text-indigo-700 ring-indigo-600/15",
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Refunded: "bg-neutral-100 text-neutral-600 ring-neutral-500/15",
};

function fmtDate(d: Date) {
  const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  const h = d.getHours();
  return `${m} ${d.getDate()}, ${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`;
}

function OrdersTable() {
  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState<OrderStatus | "All">("All");
  const [sort, setSort] = React.useState<{ key: "total" | "date"; dir: 1 | -1 }>({ key: "date", dir: -1 });
  const rows = React.useMemo(() => {
    return ORDERS.filter((o) => (status === "All" || o.status === status) && (o.customer + o.id).toLowerCase().includes(q.toLowerCase())).sort(
      (a, b) => (sort.key === "total" ? a.total - b.total : a.date.getTime() - b.date.getTime()) * sort.dir
    );
  }, [q, status, sort]);
  const toggle = (key: "total" | "date") => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : -1 }));
  return (
    <div className="rounded-2xl border border-neutral-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex flex-col gap-3 border-b border-neutral-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-neutral-900">Recent orders</h3>
          <p className="text-sm text-neutral-500">{rows.length} of {ORDERS.length} orders</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search orders"
              className="h-8 w-44 rounded-lg border border-neutral-200 bg-white pl-8 pr-3 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
            />
          </div>
          <div className="flex rounded-lg border border-neutral-200 p-0.5 text-xs">
            {(["All", "Paid", "Shipped", "Pending", "Refunded"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={cn("rounded-md px-2.5 py-1 transition-colors", status === s ? "bg-neutral-900 text-white" : "text-neutral-500 hover:text-neutral-900")}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs text-neutral-500">
              <th className="px-5 py-3 font-medium">Order</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">
                <button onClick={() => toggle("date")} className="inline-flex items-center gap-1 hover:text-neutral-900">
                  Date <ArrowUpDown className="size-3" />
                </button>
              </th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">
                <button onClick={() => toggle("total")} className="inline-flex items-center gap-1 hover:text-neutral-900">
                  Total <ArrowUpDown className="size-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {rows.map((o) => (
                <motion.tr
                  key={o.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-neutral-100 hover:bg-neutral-50/70"
                >
                  <td className="px-5 py-3 font-mono text-xs text-neutral-600">{o.id}</td>
                  <td className="px-5 py-3">
                    <div className="font-medium text-neutral-900">{o.customer}</div>
                    <div className="text-xs text-neutral-500">{o.items} item{o.items > 1 ? "s" : ""}</div>
                  </td>
                  <td className="px-5 py-3 text-neutral-600">{fmtDate(o.date)}</td>
                  <td className="px-5 py-3">
                    <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", STATUS_STYLE[o.status])}>{o.status}</span>
                  </td>
                  <td className="px-5 py-3 text-right font-medium tabular-nums text-neutral-900">{money(o.total, 2)}</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-10 text-center text-sm text-neutral-500">No orders match.</p>}
      </div>
    </div>
  );
}

export function Dashboard() {
  const [range, setRange] = React.useState<Range>("30d");
  const [menu, setMenu] = React.useState(false);
  const [compare, setCompare] = React.useState(true);
  const { cur, prev } = slice(range);

  const sum = (arr: typeof cur, k: "revenue" | "orders" | "visitors") => arr.reduce((a, b) => a + b[k], 0);
  const rev = sum(cur, "revenue");
  const prevRev = sum(prev, "revenue");
  const ord = sum(cur, "orders");
  const prevOrd = sum(prev, "orders");
  const vis = sum(cur, "visitors");
  const prevVis = sum(prev, "visitors");
  const conv = (ord / vis) * 100;
  const prevConv = (prevOrd / prevVis) * 100;
  const aov = rev / ord;
  const prevAov = prevRev / prevOrd;

  const chart = cur.map((d, i) => ({ label: d.label, revenue: d.revenue, prevRevenue: prev[i]?.revenue }));
  const step = (k: "revenue" | "orders" | "visitors") => cur.map((d) => d[k]);

  return (
    <div className="min-h-dvh bg-neutral-50 text-neutral-900">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-neutral-200/80 bg-white/80 px-4 backdrop-blur-xl sm:px-8">
          <button className="lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu">
            <Menu className="size-5 text-neutral-600" />
          </button>
          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
            <input
              placeholder="Search products, orders, customers…"
              className="h-9 w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-9 pr-12 text-sm outline-none transition focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-neutral-200 bg-white px-1.5 font-mono text-[10px] text-neutral-400">⌘K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative grid size-9 place-items-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50" aria-label="Notifications">
              <Bell className="size-4 text-neutral-600" />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose-500" />
            </button>
            <button className="hidden h-9 items-center gap-2 rounded-lg bg-neutral-900 px-3.5 text-sm font-medium text-white hover:bg-neutral-800 sm:inline-flex">
              <Download className="size-4" /> Export
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Good morning, Jordan</h1>
              <p className="mt-1 text-sm text-neutral-500">Here&apos;s how the store is doing.</p>
            </div>
            <div className="inline-flex rounded-xl border border-neutral-200 bg-white p-1 text-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              {(["7d", "30d", "90d"] as Range[]).map((r) => (
                <button key={r} onClick={() => setRange(r)} className="relative rounded-lg px-3.5 py-1.5">
                  {range === r && <motion.span layoutId="range" className="absolute inset-0 rounded-lg bg-neutral-900" transition={{ type: "spring", bounce: 0.15, duration: 0.4 }} />}
                  <span className={cn("relative", range === r ? "text-white" : "text-neutral-500")}>Last {r.replace("d", " days")}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi i={0} icon={CircleDollarSign} label="Revenue" value={money(rev)} delta={pct(rev, prevRev)} series={step("revenue")} />
            <Kpi i={1} icon={Receipt} label="Orders" value={num(ord)} delta={pct(ord, prevOrd)} series={step("orders")} />
            <Kpi i={2} icon={MousePointerClick} label="Visitors" value={num(vis)} delta={pct(vis, prevVis)} series={step("visitors")} />
            <Kpi i={3} icon={Percent} label="Conversion" value={conv.toFixed(2) + "%"} delta={pct(conv, prevConv)} series={cur.map((d) => d.orders / d.visitors)} />
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] xl:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Revenue</h3>
                  <p className="text-sm text-neutral-500">
                    Avg. order {money(aov, 2)}{" "}
                    <span className={aov >= prevAov ? "text-emerald-600" : "text-rose-600"}>
                      ({aov >= prevAov ? "+" : ""}
                      {pct(aov, prevAov).toFixed(1)}%)
                    </span>
                  </p>
                </div>
                <label className="flex cursor-pointer select-none items-center gap-2 text-sm text-neutral-600">
                  <span>Compare to previous</span>
                  <button
                    role="switch"
                    aria-checked={compare}
                    onClick={() => setCompare((c) => !c)}
                    className={cn("relative h-5 w-9 rounded-full transition-colors", compare ? "bg-indigo-600" : "bg-neutral-200")}
                  >
                    <motion.span layout transition={{ type: "spring", bounce: 0.3, duration: 0.3 }} className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow", compare ? "right-0.5" : "left-0.5")} />
                  </button>
                </label>
              </div>
              <div className="mt-6">
                <RevenueChart data={chart} compare={compare} />
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Traffic sources</h3>
                <button className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-900">
                  This period <ChevronDown className="size-3" />
                </button>
              </div>
              <div className="relative mx-auto mt-4 h-44 w-44">
                <Donut data={CHANNELS} />
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="text-xl font-semibold tabular-nums">{num(vis)}</div>
                    <div className="text-[11px] text-neutral-500">visitors</div>
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {CHANNELS.map((c) => (
                  <li key={c.name} className="flex items-center gap-3 text-sm">
                    <span className="size-2.5 rounded-full" style={{ background: c.color }} />
                    <span className="text-neutral-600">{c.name}</span>
                    <span className="ml-auto font-medium tabular-nums">{c.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <OrdersTable />
            </div>
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <h3 className="font-semibold">Top products</h3>
              <p className="text-sm text-neutral-500">By revenue, this period</p>
              <ul className="mt-5 space-y-4">
                {PRODUCTS.map((p, i) => (
                  <li key={p.sku}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <div className="truncate font-medium">{p.name}</div>
                        <div className="text-xs text-neutral-500">
                          {num(p.sold)} sold ·{" "}
                          <span className={p.stock < 15 ? "font-medium text-amber-600" : ""}>{p.stock < 15 ? `Only ${p.stock} left` : `${p.stock} in stock`}</span>
                        </div>
                      </div>
                      <span className="shrink-0 font-medium tabular-nums">{money(p.revenue)}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.revenue / PRODUCTS[0].revenue) * 100}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="pb-8 text-center text-xs text-neutral-400">Sample data. Northwind is a fictional store built for this demo.</p>
        </main>
      </div>
      <DemoBadge position="bottom-right" />
    </div>
  );
}
