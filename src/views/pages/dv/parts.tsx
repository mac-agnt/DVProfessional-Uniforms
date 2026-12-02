import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import AgentFace from "../../../components/AgentFace";
import { Chip, type Tone } from "../../../components/ui";
import { setPersist, usePersist } from "../../../components/usePersist";
import { AGENT_DEFS } from "../../../logic/data";
import { IMG, type ImgKey } from "../../../dv/media";
import type { RefKind } from "../../../dv/types";
import "../../../styles/dv.css";

/* Shared pieces for the DVProfessional modules: photography that degrades to a
   swatch, record links that open the shared drawer, status chips, the agent tag,
   toasts and the focus a page should open on. */

const cls = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

/** DVProfessional's own photography. If it cannot load, a quiet swatch stands in. */
export function Img({ k, alt, className, style, label }: { k: ImgKey; alt: string; className?: string; style?: CSSProperties; label?: string }) {
  const [bad, setBad] = useState(false);
  if (bad)
    return (
      <div className={cls("dv-img is-fallback", className)} style={style} role="img" aria-label={alt}>
        <span>{label || alt}</span>
      </div>
    );
  return <img className={cls("dv-img", className)} style={style} src={IMG[k]} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} />;
}

/* ── the shared record drawer ───────────────────────────────────────────── */

export type Ref = { kind: RefKind; id: string };
export const openRecord = (kind: RefKind, id: string) => setPersist<Ref | null>("dv.drawer", { kind, id });
export const useDrawer = () => usePersist<Ref | null>("dv.drawer", null);

export function RefLink({ kind, id, children, className }: { kind: RefKind; id: string; children?: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      className={cls("dv-ref", className)}
      onClick={(e) => {
        e.stopPropagation();
        openRecord(kind, id);
      }}
    >
      {children || id}
    </button>
  );
}

/** A page opens on the record another page sent it to (Home, the drawer, Helios). */
export function useFocus(kinds: RefKind[], onFocus: (id: string, kind: RefKind) => void) {
  const [focus] = usePersist<(Ref & { at: number }) | null>("dv.focus", null);
  useEffect(() => {
    if (focus && kinds.includes(focus.kind)) {
      onFocus(focus.id, focus.kind);
      setPersist("dv.focus", null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus?.at]);
}

/* ── status chips ───────────────────────────────────────────────────────── */

const TONES: Record<string, Tone> = {
  New: "accent", Routed: "neutral", Waiting: "warn", Done: "ok",
  Draft: "warn", Approved: "ok", "In production": "info", Picking: "info", Dispatched: "info", Delivered: "ok",
  synced: "ok", failed: "bad", none: "neutral", queued: "info",
  "On track": "ok", "At risk": "warn", Late: "bad",
  "In client review": "info", "Revision requested": "warn", Superseded: "neutral", Delayed: "bad",
  Locked: "neutral", Ready: "accent", Cutting: "info", Sewing: "info", "Quality check": "info", "In transit": "info", Received: "ok",
  "In progress": "info", Blocked: "bad", "Not started": "neutral", "Not needed": "neutral",
  Booked: "info", "No show": "warn",
  Invited: "neutral", Choosing: "info", "Awaiting approval": "warn", Issued: "info", Active: "ok", Leaving: "warn", Left: "neutral",
  Paid: "ok", Outstanding: "neutral", Overdue: "bad", Queried: "warn",
  "Awaiting Charlie": "warn", Declined: "neutral", Rejected: "neutral", Ordered: "ok",
  High: "bad", Normal: "neutral", Low: "neutral",
};
const LABEL: Record<string, string> = { synced: "In Zedonk", failed: "Sync failed", none: "Not in Zedonk", queued: "Queued" };
export function Status({ s, dot = true }: { s: string; dot?: boolean }) {
  return (
    <Chip tone={TONES[s] || "neutral"} dot={dot}>
      {LABEL[s] || s}
    </Chip>
  );
}

/* ── agents ─────────────────────────────────────────────────────────────── */

type AgentDef = { id: string; name: string; shape?: string; tint?: string };
const FALLBACK: Record<string, AgentDef> = {
  briefing: { id: "briefing", name: "Executive Intelligence", shape: "crown-pebble", tint: "#1a2756" },
  desk: { id: "desk", name: "Client Desk Agent", shape: "rim-capsule", tint: "#2f5d8a" },
  ops: { id: "ops", name: "Operations Coordinator", shape: "crown-pebble", tint: "#4b6a5a" },
  commercial: { id: "commercial", name: "Commercial Assistant", shape: "rim-capsule", tint: "#8c6a3f" },
  production: { id: "production", name: "Production Coordinator", shape: "crown-pebble", tint: "#6a4b7a" },
  uniforms: { id: "uniforms", name: "Uniform Management Agent", shape: "rim-capsule", tint: "#3d6b74" },
};
export function agentDef(id: string): AgentDef {
  const d = (AGENT_DEFS as AgentDef[]).find((a) => a.id === id);
  return d ? { ...FALLBACK[id], ...d } : FALLBACK[id] || { id, name: id };
}
export function AgentTag({ id, state = "idle", note }: { id: string; state?: string; note?: ReactNode }) {
  const a = agentDef(id);
  return (
    <span className="dv-agent">
      <AgentFace shape={a.shape} tint={a.tint} state={state} size={22} />
      <span>
        <b>{a.name}</b>
        {note && <small>{note}</small>}
      </span>
    </span>
  );
}

/* ── small layout pieces ────────────────────────────────────────────────── */

export function Kv({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className="dv-kv">
      {rows.map(([k, v], i) => (
        <div key={i}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A filled share of a whole. Width is set once, not animated. */
export function Meter({ value, max, tone = "accent", label }: { value: number; max: number; tone?: "accent" | "ok" | "warn" | "bad"; label?: string }) {
  const pct = Math.max(0, Math.min(1, max ? value / max : 0));
  return (
    <span className={"dv-meter is-" + tone} role="meter" aria-valuenow={value} aria-valuemax={max} aria-label={label}>
      <i style={{ transform: `scaleX(${pct})` }} />
    </span>
  );
}

export function Trail({ items }: { items: { at: number; text: ReactNode; who: string }[] }) {
  return (
    <ol className="dv-trail">
      {items.map((h, i) => (
        <li key={i}>
          <span>{new Date(h.at).toLocaleString("en-IE", { weekday: "short", hour: "2-digit", minute: "2-digit" })}</span>
          <p>
            {h.text}
            <small>{h.who}</small>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Swatches({ palette }: { palette: { name: string; hex: string }[] }) {
  return (
    <div className="dv-swatches">
      {palette.map((p) => (
        <span key={p.name} title={p.name}>
          <i style={{ background: p.hex }} />
          <small>{p.name}</small>
        </span>
      ))}
    </div>
  );
}

/* ── toasts ─────────────────────────────────────────────────────────────── */

type Toast = { id: number; text: string; tone: "ok" | "warn" | "bad" | "info" };
export function toast(text: string, tone: Toast["tone"] = "ok") {
  const id = Date.now() + Math.random();
  setPersist<Toast[]>("dv.toasts", (t) => [...(t || []), { id, text, tone }].slice(-3));
  window.setTimeout(() => setPersist<Toast[]>("dv.toasts", (t) => (t || []).filter((x) => x.id !== id)), 4200);
}
export function Toasts() {
  const [items] = usePersist<Toast[]>("dv.toasts", []);
  if (!items.length) return null;
  return (
    <div className="dv-toasts" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={"dv-toast is-" + t.tone}>
          {t.text}
        </div>
      ))}
    </div>
  );
}

/** Two-pane list and detail used by several modules. */
export function Split({ list, detail, className }: { list: ReactNode; detail: ReactNode; className?: string }) {
  return (
    <div className={cls("dv-split", className)}>
      <div className="dv-split-list">{list}</div>
      <div className="dv-split-detail">{detail}</div>
    </div>
  );
}

export const SIMULATED = "Simulated: no live connection";
