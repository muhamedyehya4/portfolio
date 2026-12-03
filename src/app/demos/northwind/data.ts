// Deterministic sample data so the demo looks the same on every load.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export type Range = "7d" | "30d" | "90d";
export const RANGE_DAYS: Record<Range, number> = { "7d": 7, "30d": 30, "90d": 90 };

const r = rng(42);
const TODAY = new Date(2026, 11, 3);

export const DAILY = Array.from({ length: 180 }, (_, i) => {
  const d = new Date(TODAY);
  d.setDate(d.getDate() - (179 - i));
  const trend = 3200 + i * 18;
  const weekly = d.getDay() === 0 || d.getDay() === 6 ? -650 : 220;
  const revenue = Math.round(trend + weekly + (r() - 0.5) * 1100);
  const orders = Math.round(revenue / (58 + r() * 14));
  const visitors = Math.round(orders * (32 + r() * 9));
  return {
    date: d,
    label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    revenue,
    orders,
    visitors,
  };
});

export function slice(range: Range) {
  const n = RANGE_DAYS[range];
  const cur = DAILY.slice(-n);
  const prev = DAILY.slice(-2 * n, -n);
  return { cur, prev };
}

export const CHANNELS = [
  { name: "Organic search", value: 38, color: "#4f46e5" },
  { name: "Paid social", value: 24, color: "#8b5cf6" },
  { name: "Email", value: 19, color: "#06b6d4" },
  { name: "Direct", value: 12, color: "#f59e0b" },
  { name: "Referral", value: 7, color: "#e5e7eb" },
];

export const PRODUCTS = [
  { name: "Linen throw blanket", sku: "LT-204", sold: 842, revenue: 50520, stock: 64 },
  { name: "Ceramic pour-over set", sku: "CP-118", sold: 611, revenue: 34827, stock: 12 },
  { name: "Walnut desk organizer", sku: "WD-077", sold: 498, revenue: 31872, stock: 140 },
  { name: "Wool slippers", sku: "WS-310", sold: 455, revenue: 22295, stock: 7 },
  { name: "Brass candle holder", sku: "BC-052", sold: 389, revenue: 13615, stock: 88 },
];

export type OrderStatus = "Paid" | "Pending" | "Refunded" | "Shipped";
const NAMES = ["Ava Thompson", "Liam Carter", "Noah Patel", "Emma Rossi", "Olivia Chen", "Mason Reed", "Sophia Brooks", "Lucas Meyer", "Isabella Cruz", "Ethan Wallace", "Mia Novak", "James Ortiz", "Harper Kim", "Benjamin Shaw"];
const STATUSES: OrderStatus[] = ["Paid", "Shipped", "Paid", "Pending", "Shipped", "Refunded", "Paid"];
const r2 = rng(7);
export const ORDERS = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(TODAY);
  d.setHours(d.getHours() - i * 5 - Math.round(r2() * 4));
  return {
    id: `#${48420 - i}`,
    customer: NAMES[i],
    email: NAMES[i].toLowerCase().replace(" ", ".") + "@example.com",
    date: d,
    items: 1 + Math.floor(r2() * 4),
    total: Math.round((30 + r2() * 260) * 100) / 100,
    status: STATUSES[Math.floor(r2() * STATUSES.length)],
  };
});
