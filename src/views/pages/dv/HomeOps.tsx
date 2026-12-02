import type { CSSProperties } from "react";
import { Card, IconBtn } from "../../../components/ui";
import { byId, clientName, fmtTime, garment, inDays, needsCharlie, personName, useDV } from "../../../dv/store";
import type { RefKind } from "../../../dv/types";
import { Ico } from "../work/Ico";
import { openRecord } from "./parts";

/* Home's right-rail "Operations today" widget (the old site-visits slot). Everything the
   owner would otherwise chase: what needs Charlie, projects at risk, designs waiting on a
   client, production exceptions and today's fittings. Every row opens its record. The
   Home centre column stays clean. */

const cls = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");
const TONE: Record<string, string> = { bad: "var(--bad)", warn: "var(--warn)", info: "var(--accent)", ok: "var(--ok)" };

type Row = { key: string; title: string; detail: string; kind: RefKind; id: string; tone: string };

function Rows({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map((r) => (
        <button key={r.key} type="button" className="hm-visit hm-ops-row" onClick={() => openRecord(r.kind, r.id)}>
          <span className="hm-visit-what">
            <b>{r.title}</b>
            <small>{r.detail}</small>
          </span>
          <i className="hm-visit-dot" style={{ "--c": TONE[r.tone] } as CSSProperties} aria-hidden="true" />
        </button>
      ))}
    </>
  );
}

export default function HomeOps({ v, i, edit, leaving, remove }: { v: any; i: number; edit: boolean; leaving: boolean; remove: () => void }) {
  const s = useDV();
  const needs: Row[] = needsCharlie(s).map((n) => ({ key: n.key, title: n.title, detail: n.detail, kind: n.ref.kind, id: n.ref.id, tone: n.tone }));
  const risk: Row[] = s.projects
    .filter((p) => p.health === "At risk" || p.health === "Late")
    .map((p) => ({ key: p.id, title: p.name, detail: p.risk || `${p.health} · ${clientName(s, p.clientId)}`, kind: "project" as RefKind, id: p.id, tone: p.health === "Late" ? "bad" : "warn" }));
  const designs: Row[] = s.versions
    .filter((x) => x.status === "In client review" || x.status === "Delayed")
    .map((x) => {
      const p = byId(s.projects, x.projectId);
      return { key: x.id, title: `${garment(s, x.garmentId).name} ${x.label}`, detail: `${x.status} · ${p ? clientName(s, p.clientId) : ""}`, kind: "version" as RefKind, id: x.id, tone: x.status === "Delayed" ? "bad" : "info" };
    });
  const production: Row[] = s.batches
    .filter((b) => b.stage !== "Received" && (b.materials.some((m) => !m.ok) || (b.stage === "Locked" && b.unlockNeeds?.length)))
    .map((b) => {
      const late = b.materials.find((m) => !m.ok);
      return { key: b.id, title: `${b.id} · ${garment(s, b.garmentId).name}`, detail: late ? `${late.name} late` : `Locked: ${b.unlockNeeds![0]}`, kind: "batch" as RefKind, id: b.id, tone: late ? "bad" : "warn" };
    });
  const fittings: Row[] = s.fittings
    .filter((f) => f.status === "Booked" && inDays(f.at) === 0)
    .sort((a, b) => a.at - b.at)
    .map((f) => ({ key: f.id, title: `${fmtTime(f.at)} ${byId(s.employees, f.employeeId)?.name}`, detail: `${f.place} · ${personName(s, f.fitter)}`, kind: "fitting" as RefKind, id: f.id, tone: "ok" }));
  const groups: [string, Row[], string, string][] = [
    ["Needs you", needs.slice(0, 4), "Desk", "inbox"],
    ["Projects at risk", risk.slice(0, 2), "Projects", "active"],
    ["Designs with clients", designs.slice(0, 2), "Projects", "approvals"],
    ["Production exceptions", production.slice(0, 2), "Production", "board"],
    ["Fittings today", fittings.slice(0, 3), "Fittings", "calendar"],
  ];
  const total = needs.length + risk.length + production.length;
  return (
      <Card
        className={cls("hm-w hm-ops", edit && "is-edit", leaving && "is-leaving")}
        style={{ "--i": i } as CSSProperties}
        title="Operations today"
        meta={total ? `${total} things want a decision or a look` : "Nothing needs you right now"}
        actions={
          edit ? (
            <IconBtn label="Remove Operations today" className="hm-x" onClick={remove}>
              <Ico d="x" size={12} sw={2.4} />
            </IconBtn>
          ) : undefined
        }
      >
        {groups
          .filter((g) => g[1].length)
          .map(([label, rows, page, tab]) => (
            <section key={label} className="hm-ops-group">
              <button type="button" className="hm-ops-head" onClick={() => v.dv?.nav(page, tab)}>
                {label}
                <Ico d="M9 6l6 6-6 6" size={11} sw={2.2} />
              </button>
              <Rows rows={rows} />
            </section>
          ))}
      </Card>
  );
}
