"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { ORG } from "@/content/site";
import {
  hubCauseOptions,
  hubGiveOptions,
  hubRoutes,
  type HubCauseId,
  type HubGiveId,
  type HubRoute,
} from "@/content/involve";

type Selection = { give: HubGiveId; cause: HubCauseId };
type Status = "loading" | "ready" | "empty" | "error";

const giveLabel = (id: string) => hubGiveOptions.find((o) => o.id === id)?.label ?? id;
const causeLabel = (id: string) => hubCauseOptions.find((o) => o.id === id)?.label ?? id;

function Chips({
  legend,
  options,
  active,
  onPick,
}: {
  legend: string;
  options: { id: string; label: string; icon?: string }[];
  active: string;
  onPick: (id: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--hub-muted)]">
        {legend}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={active === option.id}
            className="hub-chip"
            onClick={() => onPick(option.id)}
          >
            {option.icon && <Icon name={option.icon} size={15} />}
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function RouteCard({ route }: { route: HubRoute }) {
  return (
    <article className="hub-card hub-card-link flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[rgba(242,184,75,0.16)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[var(--hub-accent)]">
          {route.commitment}
        </span>
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--hub-muted)]">
          {route.give.map(giveLabel).join(" · ")}
        </span>
      </div>
      <h3 className="mt-4 text-[1.05rem] font-semibold leading-snug text-white">{route.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--hub-muted)]">{route.detail}</p>
      <Link
        href={route.href}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hub-accent)] hover:underline"
      >
        {route.cta}
        <Icon name="arrow" size={15} />
        <span className="sr-only"> — {route.title}</span>
      </Link>
    </article>
  );
}

export default function HubMatcher() {
  const [selection, setSelection] = useState<Selection>({ give: "money", cause: "any" });
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const [matches, setMatches] = useState<HubRoute[]>([]);
  const [nearby, setNearby] = useState<HubRoute[]>([]);
  const [message, setMessage] = useState("");
  const latest = useRef(0);

  const load = useCallback(async (chosen: Selection) => {
    const requestId = ++latest.current;
    setStatus("loading");
    try {
      const res = await fetch(
        `/api/involve/match?give=${encodeURIComponent(chosen.give)}&cause=${encodeURIComponent(chosen.cause)}`,
        { headers: { accept: "application/json" } },
      );
      const data = (await res.json().catch(() => ({}))) as {
        matches?: HubRoute[];
        nearby?: HubRoute[];
        error?: { message?: string };
      };
      if (requestId !== latest.current) return;
      if (!res.ok) {
        setMessage(data.error?.message ?? "The board did not answer. Please try again.");
        setStatus("error");
        return;
      }
      const found = Array.isArray(data.matches) ? data.matches : [];
      setMatches(found);
      setNearby(Array.isArray(data.nearby) ? data.nearby : []);
      setStatus(found.length > 0 ? "ready" : "empty");
    } catch {
      if (requestId !== latest.current) return;
      setMessage("The connection dropped before the board could answer.");
      setStatus("error");
    }
  }, []);

  // A link from elsewhere on the site can carry a choice: /get-involved?give=time&cause=education
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const give = params.get("give");
    const cause = params.get("cause");
    if (give || cause) {
      setSelection({
        give: (give ?? "money") as HubGiveId,
        cause: (cause ?? "any") as HubCauseId,
      });
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void load(selection);
  }, [hydrated, selection, load]);

  const summary =
    status === "ready"
      ? `${matches.length} ${matches.length === 1 ? "route" : "routes"} · ${giveLabel(selection.give)} · ${causeLabel(selection.cause)}`
      : "";

  return (
    <section id="matcher" className="shell pb-16 lg:pb-24">
      <div className="hub-card p-6 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="hub-eyebrow">Match a contribution</p>
            <h2 className="mt-3 text-[clamp(1.55rem,1.1rem+1.6vw,2.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              What can you give, and where should it go?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--hub-muted)]">
              Two choices narrow the board to the routes that fit. Nothing is charged or booked here —
              each route opens the page that handles it.
            </p>
          </div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--hub-muted)]">
            {hubRoutes.length} routes on the board
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Chips
            legend="What you can give"
            options={hubGiveOptions}
            active={selection.give}
            onPick={(id) => setSelection((current) => ({ ...current, give: id as HubGiveId }))}
          />
          <Chips
            legend="Where it should go"
            options={hubCauseOptions}
            active={selection.cause}
            onPick={(id) => setSelection((current) => ({ ...current, cause: id as HubCauseId }))}
          />
        </div>

        <div
          className="mt-8 border-t border-[var(--hub-line)] pt-7"
          aria-live="polite"
          aria-busy={status === "loading"}
        >
          {status === "loading" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <p className="sr-only">Looking for routes that fit…</p>
              {[0, 1, 2].map((i) => (
                <div key={i} className="hub-card p-5" aria-hidden="true">
                  <div className="hub-skeleton h-5 w-24" />
                  <div className="hub-skeleton mt-4 h-4 w-3/4" />
                  <div className="hub-skeleton mt-2 h-3 w-full" />
                  <div className="hub-skeleton mt-2 h-3 w-5/6" />
                  <div className="hub-skeleton mt-5 h-4 w-20" />
                </div>
              ))}
            </div>
          )}

          {status === "error" && (
            <div className="hub-card max-w-2xl border-[rgba(242,184,75,0.45)] p-6">
              <div className="flex items-center gap-2 text-[var(--hub-accent)]">
                <Icon name="shield" size={18} />
                <h3 className="text-base font-semibold text-white">The board did not answer</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--hub-muted)]">
                {message} Nothing was sent or charged. Try again, or call the office and say what you have.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" className="hub-cta" onClick={() => void load(selection)}>
                  Try again
                  <Icon name="arrow" size={15} />
                </button>
                <a href={`tel:+91${ORG.landline.replace(/-/g, "")}`} className="hub-ghost">
                  <Icon name="phone" size={15} />
                  {ORG.landline}
                </a>
              </div>
            </div>
          )}

          {status === "empty" && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  No listed route takes {giveLabel(selection.give).toLowerCase()} for{" "}
                  {causeLabel(selection.cause).toLowerCase()} yet.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--hub-muted)]">
                  The board only lists what the Trust already runs, so it will not invent a match. Tell the
                  office what you have — a car for hospital runs, 50 kg of rice, a Sunday morning — and they
                  will say honestly whether it can be used.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={`tel:+91${ORG.landline.replace(/-/g, "")}`} className="hub-cta">
                    <Icon name="phone" size={15} />
                    Call {ORG.landline}
                  </a>
                  <a href={`https://wa.me/${ORG.whatsapp}`} className="hub-ghost">
                    <Icon name="whatsapp" size={15} />
                    WhatsApp the office
                  </a>
                </div>
              </div>
              {nearby.length > 0 && (
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--hub-muted)]">
                    Closest routes for {causeLabel(selection.cause).toLowerCase()}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {nearby.map((route) => (
                      <li key={route.id}>
                        <Link
                          href={route.href}
                          className="hub-card hub-card-link flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white"
                        >
                          <span>
                            {route.title}
                            <span className="mt-0.5 block text-xs font-medium text-[var(--hub-muted)]">
                              {route.commitment}
                            </span>
                          </span>
                          <Icon name="arrow" size={15} className="shrink-0 text-[var(--hub-accent)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {status === "ready" && (
            <>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--hub-accent)]">
                {summary}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches.slice(0, 6).map((route) => (
                  <RouteCard key={route.id} route={route} />
                ))}
              </div>
              {matches.length > 6 && (
                <p className="mt-4 text-sm leading-relaxed text-[var(--hub-muted)]">
                  Showing six of the {matches.length} routes that take {giveLabel(selection.give).toLowerCase()}.
                  Pick a cause above to see the rest.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
