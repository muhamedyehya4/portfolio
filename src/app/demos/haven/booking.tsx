"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Clock, Leaf, MapPin, Star, User, CalendarPlus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "@/components/demo-badge";

const SERVICES = [
  { id: "deep", name: "Deep tissue massage", mins: 60, price: 95, desc: "Firm pressure for tight shoulders, back and legs.", tag: "Most booked" },
  { id: "swedish", name: "Swedish massage", mins: 60, price: 85, desc: "Long, gentle strokes to fully switch off." },
  { id: "facial", name: "Signature facial", mins: 45, price: 75, desc: "Cleanse, exfoliate, mask and a short face massage." },
  { id: "couples", name: "Couples massage", mins: 90, price: 180, desc: "Two therapists, side by side, in our double room." },
];

const STAFF = [
  { id: "any", name: "Any available", role: "Fastest availability", initials: "★", rating: null },
  { id: "maya", name: "Maya Lin", role: "Senior therapist", initials: "ML", rating: 4.9 },
  { id: "jonah", name: "Jonah Reyes", role: "Sports massage", initials: "JR", rating: 4.8 },
  { id: "elena", name: "Elena Park", role: "Skin specialist", initials: "EP", rating: 5.0 },
];

const STEPS = ["Service", "Specialist", "Time", "Details"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const BASE = new Date(2026, 11, 3);

function slotsFor(date: Date) {
  // Deterministic "taken" slots so it feels like a real calendar.
  const seed = date.getDate() * 7 + date.getMonth() * 31;
  const all = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "15:00", "15:30", "16:00", "17:00", "17:30"];
  return all.map((t, i) => ({ t, taken: (seed + i * 5) % 4 === 0 }));
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function fmt12(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/* -------------------------------- Calendar ------------------------------- */

function Calendar({ value, onChange }: { value: Date | null; onChange: (d: Date) => void }) {
  const [view, setView] = React.useState(new Date(BASE.getFullYear(), BASE.getMonth(), 1));
  const first = (view.getDay() + 6) % 7;
  const daysIn = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: first + daysIn }, (_, i) => (i < first ? null : new Date(view.getFullYear(), view.getMonth(), i - first + 1)));
  const canPrev = view > new Date(BASE.getFullYear(), BASE.getMonth(), 1);
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="font-medium text-[#1f3d2b]">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </span>
        <div className="flex gap-1">
          <button
            disabled={!canPrev}
            onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
            className="grid size-8 place-items-center rounded-full text-[#1f3d2b] hover:bg-[#1f3d2b]/5 disabled:opacity-30"
            aria-label="Previous month"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))} className="grid size-8 place-items-center rounded-full text-[#1f3d2b] hover:bg-[#1f3d2b]/5" aria-label="Next month">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-[#1f3d2b]/50">
        {DAYS.map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={view.getMonth()}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-1"
        >
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const past = d < BASE && !sameDay(d, BASE);
            const closed = d.getDay() === 0;
            const disabled = past || closed;
            const selected = value && sameDay(d, value);
            return (
              <button
                key={i}
                disabled={disabled}
                onClick={() => onChange(d)}
                className={cn(
                  "relative aspect-square rounded-full text-sm transition-colors",
                  disabled ? "cursor-not-allowed text-[#1f3d2b]/20" : "text-[#1f3d2b] hover:bg-[#1f3d2b]/8",
                  selected && "text-white"
                )}
              >
                {selected && <motion.span layoutId="day" className="absolute inset-0 rounded-full bg-[#1f3d2b]" transition={{ type: "spring", bounce: 0.25, duration: 0.4 }} />}
                <span className="relative">{d.getDate()}</span>
                {sameDay(d, BASE) && !selected && <span className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#c2703d]" />}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>
      <p className="mt-3 text-xs text-[#1f3d2b]/50">Closed on Sundays.</p>
    </div>
  );
}

/* --------------------------------- Main ---------------------------------- */

export function Booking() {
  const [step, setStep] = React.useState(0);
  const [dir, setDir] = React.useState(1);
  const [service, setService] = React.useState<string | null>(null);
  const [staff, setStaff] = React.useState<string>("any");
  const [date, setDate] = React.useState<Date | null>(null);
  const [time, setTime] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", notes: "" });
  const [touched, setTouched] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const svc = SERVICES.find((s) => s.id === service);
  const person = STAFF.find((s) => s.id === staff)!;
  const errors = {
    name: form.name.trim().length < 2 ? "Please enter your name" : "",
    email: /^\S+@\S+\.\S+$/.test(form.email) ? "" : "Please enter a valid email",
  };
  const canNext = [!!service, !!staff, !!date && !!time, !errors.name && !errors.email][step];

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };
  const next = () => {
    if (step === 3) {
      setTouched(true);
      if (errors.name || errors.email) return;
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setDone(true);
      }, 900);
      return;
    }
    if (canNext) go(step + 1);
  };

  const reset = () => {
    setDone(false);
    setStep(0);
    setService(null);
    setStaff("any");
    setDate(null);
    setTime(null);
    setForm({ name: "", email: "", phone: "", notes: "" });
    setTouched(false);
  };

  return (
    <div className="min-h-dvh bg-[#f6f1ea] text-[#1f3d2b]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-[#1f3d2b] text-[#f6f1ea]">
            <Leaf className="size-4" />
          </span>
          <div>
            <div className="text-lg font-semibold leading-none tracking-tight">Haven Studio</div>
            <div className="mt-1 flex items-center gap-1 text-xs text-[#1f3d2b]/60">
              <MapPin className="size-3" /> 214 Linden Ave · Open Mon–Sat
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 rounded-full border border-[#1f3d2b]/10 bg-white/60 px-3 py-1.5 text-xs sm:flex">
          <span className="size-1.5 rounded-full bg-emerald-500" /> Open today · 9 AM–6 PM
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-8 lg:grid-cols-[1fr_340px]">
        <section className="rounded-[28px] border border-[#1f3d2b]/10 bg-white/70 p-5 shadow-[0_30px_60px_-30px_rgba(31,61,43,0.25)] backdrop-blur sm:p-8">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="py-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, duration: 0.6, delay: 0.1 }}
                  className="mx-auto grid size-16 place-items-center rounded-full bg-[#1f3d2b] text-white"
                >
                  <Check className="size-7" strokeWidth={2.5} />
                </motion.div>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight">You&apos;re booked, {form.name.split(" ")[0]}</h2>
                <p className="mx-auto mt-2 max-w-sm text-[#1f3d2b]/60">
                  We sent a confirmation to {form.email}. You can reschedule for free up to 24 hours before.
                </p>
                <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-[#1f3d2b]/10 bg-[#f6f1ea] p-5 text-left text-sm">
                  <div className="font-medium">{svc?.name}</div>
                  <div className="mt-1 text-[#1f3d2b]/60">
                    {date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} · {time && fmt12(time)}
                  </div>
                  <div className="text-[#1f3d2b]/60">with {person.id === "any" ? "Maya Lin" : person.name}</div>
                </div>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f3d2b] px-6 text-sm font-medium text-white hover:bg-[#2a5139]">
                    <CalendarPlus className="size-4" /> Add to calendar
                  </button>
                  <button onClick={reset} className="h-11 rounded-full px-6 text-sm font-medium text-[#1f3d2b] hover:bg-[#1f3d2b]/5">
                    Book another
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="flow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Stepper */}
                <ol className="flex items-center gap-2">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex flex-1 items-center gap-2">
                      <button
                        onClick={() => i < step && go(i)}
                        disabled={i > step}
                        className={cn(
                          "flex items-center gap-2 text-sm transition-colors",
                          i === step ? "font-medium text-[#1f3d2b]" : i < step ? "text-[#1f3d2b]/70 hover:text-[#1f3d2b]" : "text-[#1f3d2b]/35"
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-6 place-items-center rounded-full text-xs transition-colors",
                            i < step ? "bg-[#1f3d2b] text-white" : i === step ? "border-2 border-[#1f3d2b]" : "border border-[#1f3d2b]/20"
                          )}
                        >
                          {i < step ? <Check className="size-3" /> : i + 1}
                        </span>
                        <span className="hidden sm:inline">{s}</span>
                      </button>
                      {i < STEPS.length - 1 && (
                        <span className="h-px flex-1 bg-[#1f3d2b]/10">
                          <motion.span className="block h-px bg-[#1f3d2b]" initial={false} animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
                        </span>
                      )}
                    </li>
                  ))}
                </ol>

                <div className="relative mt-8 min-h-[420px]">
                  <AnimatePresence mode="wait" custom={dir}>
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: 24 * dir }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 * dir }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {step === 0 && (
                        <div>
                          <h2 className="text-2xl font-semibold tracking-tight">Choose a treatment</h2>
                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {SERVICES.map((s) => (
                              <button
                                key={s.id}
                                onClick={() => setService(s.id)}
                                className={cn(
                                  "rounded-2xl border p-5 text-left transition-all",
                                  service === s.id ? "border-[#1f3d2b] bg-[#1f3d2b]/[0.04] ring-1 ring-[#1f3d2b]" : "border-[#1f3d2b]/10 bg-white hover:border-[#1f3d2b]/30"
                                )}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <span className="font-medium">{s.name}</span>
                                  {s.tag && <span className="shrink-0 rounded-full bg-[#c2703d]/10 px-2 py-0.5 text-[11px] font-medium text-[#c2703d]">{s.tag}</span>}
                                </div>
                                <p className="mt-1 text-sm text-[#1f3d2b]/60">{s.desc}</p>
                                <div className="mt-4 flex items-center gap-3 text-sm">
                                  <span className="flex items-center gap-1 text-[#1f3d2b]/60">
                                    <Clock className="size-3.5" /> {s.mins} min
                                  </span>
                                  <span className="font-semibold">${s.price}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 1 && (
                        <div>
                          <h2 className="text-2xl font-semibold tracking-tight">Who would you like?</h2>
                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {STAFF.map((p) => (
                              <button
                                key={p.id}
                                onClick={() => setStaff(p.id)}
                                className={cn(
                                  "flex items-center gap-4 rounded-2xl border p-4 text-left transition-all",
                                  staff === p.id ? "border-[#1f3d2b] bg-[#1f3d2b]/[0.04] ring-1 ring-[#1f3d2b]" : "border-[#1f3d2b]/10 bg-white hover:border-[#1f3d2b]/30"
                                )}
                              >
                                <span className={cn("grid size-12 shrink-0 place-items-center rounded-full text-sm font-semibold", p.id === "any" ? "bg-[#c2703d]/15 text-[#c2703d]" : "bg-[#e8dfd2] text-[#1f3d2b]")}>
                                  {p.id === "any" ? <Sparkles className="size-5" /> : p.initials}
                                </span>
                                <span>
                                  <span className="block font-medium">{p.name}</span>
                                  <span className="block text-sm text-[#1f3d2b]/60">{p.role}</span>
                                  {p.rating && (
                                    <span className="mt-0.5 flex items-center gap-1 text-xs text-[#1f3d2b]/60">
                                      <Star className="size-3 fill-[#c2703d] text-[#c2703d]" /> {p.rating.toFixed(1)}
                                    </span>
                                  )}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <h2 className="text-2xl font-semibold tracking-tight">Pick a time</h2>
                          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_220px]">
                            <Calendar
                              value={date}
                              onChange={(d) => {
                                setDate(d);
                                setTime(null);
                              }}
                            />
                            <div>
                              {date ? (
                                <motion.div key={date.toDateString()} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                                  <div className="text-sm font-medium">{date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</div>
                                  <div className="no-scrollbar mt-3 grid max-h-[320px] grid-cols-2 gap-2 overflow-y-auto md:grid-cols-1">
                                    {slotsFor(date).map(({ t, taken }) => (
                                      <button
                                        key={t}
                                        disabled={taken}
                                        onClick={() => setTime(t)}
                                        className={cn(
                                          "h-10 rounded-xl border text-sm transition-all",
                                          taken
                                            ? "cursor-not-allowed border-transparent bg-[#1f3d2b]/[0.03] text-[#1f3d2b]/25 line-through"
                                            : time === t
                                              ? "border-[#1f3d2b] bg-[#1f3d2b] text-white"
                                              : "border-[#1f3d2b]/15 bg-white hover:border-[#1f3d2b]"
                                        )}
                                      >
                                        {fmt12(t)}
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              ) : (
                                <div className="grid h-full min-h-40 place-items-center rounded-2xl border border-dashed border-[#1f3d2b]/15 p-6 text-center text-sm text-[#1f3d2b]/50">
                                  Choose a day to see open times
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <h2 className="text-2xl font-semibold tracking-tight">Your details</h2>
                          <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            {(
                              [
                                ["name", "Full name", "text", "Alex Morgan"],
                                ["email", "Email", "email", "alex@email.com"],
                                ["phone", "Phone (optional)", "tel", "(555) 010-2030"],
                              ] as const
                            ).map(([k, label, type, ph]) => (
                              <label key={k} className={cn("block", k === "phone" && "sm:col-span-2")}>
                                <span className="text-sm font-medium">{label}</span>
                                <input
                                  type={type}
                                  value={form[k]}
                                  placeholder={ph}
                                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                                  className={cn(
                                    "mt-1.5 h-11 w-full rounded-xl border bg-white px-4 text-sm outline-none transition placeholder:text-[#1f3d2b]/30 focus:ring-4",
                                    touched && k !== "phone" && errors[k as "name" | "email"]
                                      ? "border-rose-400 focus:ring-rose-100"
                                      : "border-[#1f3d2b]/15 focus:border-[#1f3d2b] focus:ring-[#1f3d2b]/10"
                                  )}
                                />
                                <AnimatePresence>
                                  {touched && k !== "phone" && errors[k as "name" | "email"] && (
                                    <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-1 block text-xs text-rose-600">
                                      {errors[k as "name" | "email"]}
                                    </motion.span>
                                  )}
                                </AnimatePresence>
                              </label>
                            ))}
                            <label className="block sm:col-span-2">
                              <span className="text-sm font-medium">Anything we should know?</span>
                              <textarea
                                value={form.notes}
                                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                rows={3}
                                placeholder="Injuries, pressure preference, allergies…"
                                className="mt-1.5 w-full rounded-xl border border-[#1f3d2b]/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#1f3d2b]/30 focus:border-[#1f3d2b] focus:ring-4 focus:ring-[#1f3d2b]/10"
                              />
                            </label>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#1f3d2b]/10 pt-6">
                  <button
                    onClick={() => go(step - 1)}
                    disabled={step === 0}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-opacity hover:bg-[#1f3d2b]/5 disabled:pointer-events-none disabled:opacity-0"
                  >
                    <ArrowLeft className="size-4" /> Back
                  </button>
                  <button
                    onClick={next}
                    disabled={(!canNext && step !== 3) || submitting}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1f3d2b] px-6 text-sm font-medium text-white transition-all hover:bg-[#2a5139] disabled:bg-[#1f3d2b]/20"
                  >
                    {submitting ? (
                      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="size-4 rounded-full border-2 border-white/30 border-t-white" />
                    ) : null}
                    {step === 3 ? (submitting ? "Booking…" : "Confirm booking") : "Continue"}
                    {step < 3 && <ArrowRight className="size-4" />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Summary */}
        <aside className="h-fit rounded-[28px] bg-[#1f3d2b] p-6 text-[#f6f1ea] lg:sticky lg:top-6">
          <h3 className="text-sm font-medium uppercase tracking-wider text-[#f6f1ea]/50">Your booking</h3>
          <dl className="mt-5 space-y-4 text-sm">
            {[
              ["Treatment", svc ? `${svc.name} · ${svc.mins} min` : null],
              ["Specialist", person.name],
              ["Date", date ? date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : null],
              ["Time", time ? fmt12(time) : null],
            ].map(([k, v]) => (
              <div key={k as string} className="flex items-start justify-between gap-4">
                <dt className="text-[#f6f1ea]/50">{k}</dt>
                <dd className="text-right">
                  <AnimatePresence mode="wait">
                    <motion.span key={(v as string) ?? "none"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className={cn("block", !v && "text-[#f6f1ea]/30")}>
                      {v ?? "Not selected"}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex items-end justify-between border-t border-[#f6f1ea]/10 pt-5">
            <span className="text-[#f6f1ea]/50">Total</span>
            <span className="text-3xl font-semibold tracking-tight">${svc?.price ?? 0}</span>
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs text-[#f6f1ea]/50">
            <User className="size-3.5 shrink-0" /> Pay at the studio. Free cancellation up to 24h before.
          </p>
        </aside>
      </main>
      <DemoBadge />
    </div>
  );
}
