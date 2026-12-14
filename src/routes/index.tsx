import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { calculateTip } from "../lib/tip";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corenna Canary — Tip Calculator" },
      { name: "description", content: "Enter your bill, pick a tip, split it between friends." },
      { property: "og:title", content: "Corenna Canary — Tip Calculator" },
      { property: "og:description", content: "Enter your bill, pick a tip, split it between friends." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const QUICK = [10, 15, 18, 20];
const fmt = (n: number) =>
  n.toLocaleString(undefined, { style: "currency", currency: "USD" });

function Index() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState("18");
  const [people, setPeople] = useState(1);
  const r = calculateTip(parseFloat(bill), parseFloat(tip), people);
  const field =
    "w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-lg font-medium outline-hidden focus:border-foreground";

  return (
    <main className="min-h-screen bg-background px-4 py-10 font-sans text-foreground">
      <div className="mx-auto max-w-md">
        <header className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-primary text-2xl" aria-hidden>
            🐤
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-none">Corenna Canary</h1>
            <p className="text-sm text-muted-foreground">Tip calculator</p>
          </div>
        </header>

        <section className="space-y-6 rounded-3xl border-2 border-border bg-card p-6 shadow-sm">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Bill amount</span>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">$</span>
              <input
                inputMode="decimal" type="number" min="0" step="0.01" placeholder="0.00"
                value={bill} onChange={(e) => setBill(e.target.value)}
                className={`${field} pl-8`} aria-label="Bill amount"
              />
            </div>
          </label>

          <div>
            <span className="mb-2 block text-sm font-semibold">Tip %</span>
            <div className="mb-3 grid grid-cols-4 gap-2">
              {QUICK.map((q) => {
                const active = parseFloat(tip) === q;
                return (
                  <button
                    key={q} type="button" onClick={() => setTip(String(q))} aria-pressed={active}
                    className={`rounded-xl border-2 py-3 font-semibold transition-colors ${
                      active ? "border-foreground bg-primary text-primary-foreground" : "border-input bg-card hover:bg-secondary"
                    }`}
                  >
                    {q}%
                  </button>
                );
              })}
            </div>
            <input
              inputMode="decimal" type="number" min="0" placeholder="Custom %"
              value={tip} onChange={(e) => setTip(e.target.value)}
              className={field} aria-label="Tip percent"
            />
          </div>

          <div>
            <span className="mb-2 block text-sm font-semibold">Number of people</span>
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
              <button type="button" aria-label="Fewer people" onClick={() => setPeople((p) => Math.max(1, p - 1))}
                className="size-12 rounded-xl border-2 border-input text-xl font-bold hover:bg-secondary">−</button>
              <input
                type="number" inputMode="numeric" min="1" aria-label="Number of people"
                value={people} onChange={(e) => setPeople(Math.max(1, parseInt(e.target.value) || 1))}
                className={`${field} text-center`}
              />
              <button type="button" aria-label="More people" onClick={() => setPeople((p) => p + 1)}
                className="size-12 rounded-xl border-2 border-input text-xl font-bold hover:bg-secondary">+</button>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-3xl bg-foreground p-6 text-background" aria-live="polite">
          <div className="flex items-baseline justify-between">
            <span className="text-sm opacity-80">Tip{people > 1 ? " per person" : ""}</span>
            <span className="text-2xl font-semibold" data-testid="tip">{fmt(r.tipPerPerson)}</span>
          </div>
          <div className="mt-4 flex items-baseline justify-between border-t border-background/20 pt-4">
            <span className="text-sm opacity-80">Total per person</span>
            <span className="font-display text-4xl font-extrabold text-primary" data-testid="per-person">{fmt(r.totalPerPerson)}</span>
          </div>
          {people > 1 && (
            <p className="mt-3 text-right text-xs opacity-70">Whole table: tip {fmt(r.tip)} · total {fmt(r.total)}</p>
          )}
        </section>
      </div>
    </main>
  );
}
