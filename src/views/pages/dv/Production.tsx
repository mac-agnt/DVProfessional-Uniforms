import { useState } from "react";
import { Btn, Chip, Empty, PageHead, Seg } from "../../../components/ui";
import {
  advanceBatch, byId, capacity, clientName, decide, deliverOrder, dispatchOrder, fmtDay, garment, inDays, orderTotal, eur, personName, rebalance, toggleTask,
  undoMove, unlockState, useDV, weekStart,
} from "../../../dv/store";
import type { Batch } from "../../../dv/types";
import { AgentTag, RefLink, Status, toast, useFocus } from "./parts";

/* Production & Delivery: every batch across the Dublin studio and the partners
   in Portugal and Poland, the hours each team has against what is committed,
   and what leaves Ballymount this week. Client dates are never moved by Pulse. */

export default function Production({ v }: { v: any }) {
  return (
    <div className="ui-page is-wide dv-page">
      {v.dv.tab === "board" && <Board />}
      {v.dv.tab === "capacity" && <Capacity />}
      {v.dv.tab === "fulfilment" && <Fulfilment />}
    </div>
  );
}

const STAGES: Batch["stage"][] = ["Locked", "Ready", "Cutting", "Sewing", "Quality check", "In transit", "Received"];
const PARTNERS = ["All", "Dublin studio", "Ave Tailoring Atelier, Guimarães", "Szwalnia Wisła, Łódź", "RTW supplier"];
const SHORTP: Record<string, string> = { All: "All partners", "Dublin studio": "Dublin", "Ave Tailoring Atelier, Guimarães": "Guimarães", "Szwalnia Wisła, Łódź": "Łódź", "RTW supplier": "Ready-to-wear" };

function Board() {
  const s = useDV();
  const [partner, setPartner] = useState("All");
  useFocus(["batch"], () => setPartner("All"));
  const list = s.batches.filter((b) => partner === "All" || b.partner === partner);
  const late = s.batches.filter((b) => b.materials.some((m) => !m.ok));
  const locked = s.batches.filter((b) => b.stage === "Locked");
  const threatened = s.projects.filter((p) => p.health !== "On track" && p.health !== "Done");
  const a3 = byId(s.approvals, "a3");
  return (
    <>
      <PageHead title="Production board" sub={`${s.batches.filter((b) => b.stage !== "Received").length} batches open across Dublin, Guimarães and Łódź · ${late.length} with late materials`}>
        <Seg label="Partner" size="sm" value={partner} onPick={setPartner} items={PARTNERS.map((p) => ({ id: p, label: SHORTP[p], count: p === "All" ? undefined : s.batches.filter((b) => b.partner === p && b.stage !== "Received").length || undefined }))} />
      </PageHead>
      <div className="dv-figs">
        <div className={"dv-fig" + (late.length ? " is-bad" : "")}>
          <span>Late materials</span>
          <b>{late.length}</b>
          <small>{late.map((b) => b.id).join(", ") || "None"}</small>
        </div>
        <div className="dv-fig">
          <span>Locked, waiting on inputs</span>
          <b>{locked.length}</b>
          <small>Sample, sign-off or quantities</small>
        </div>
        <div className={"dv-fig" + (threatened.length ? " is-warn" : "")}>
          <span>Fittings or deliveries at risk</span>
          <b>{threatened.length}</b>
          <small>{threatened.map((p) => p.name).join(", ") || "None"}</small>
        </div>
        <div className="dv-fig">
          <span>In transit</span>
          <b>{s.batches.filter((b) => b.stage === "In transit").length}</b>
          <small>{s.batches.filter((b) => b.shipment).map((b) => b.shipment).join(", ") || "Nothing on the road"}</small>
        </div>
      </div>
      {a3 && a3.status === "Awaiting Charlie" && (
        <div className="dv-route">
          <AgentTag id="production" state="attention" note={a3.detail} />
          <div className="dv-row-gap" style={{ marginLeft: "auto" }}>
            <Btn size="sm" variant="solid" onClick={() => { decide(a3.id, true); toast("PO-6121 approved and sent to the mill (simulated)"); }}>
              Approve PO-6121
            </Btn>
            <Btn size="sm" variant="ghost" onClick={() => decide(a3.id, false)}>
              Decline
            </Btn>
          </div>
        </div>
      )}
      <div className="dv-kanban">
        {STAGES.map((st) => {
          const col = list.filter((b) => b.stage === st);
          return (
            <section key={st} className="dv-col">
              <header>
                <b>{st}</b>
                <span>{col.reduce((a, b) => a + b.qty, 0) || ""}</span>
              </header>
              {col.map((b) => (
                <BatchCard key={b.id} b={b} />
              ))}
            </section>
          );
        })}
      </div>
    </>
  );
}

function BatchCard({ b }: { b: Batch }) {
  const s = useDV();
  const g = garment(s, b.garmentId);
  const needs = b.stage === "Locked" ? unlockState(s, b) : [];
  const lateMat = b.materials.some((m) => !m.ok);
  const p = b.projectId ? byId(s.projects, b.projectId) : undefined;
  return (
    <article className={"dv-batch" + (lateMat ? " is-late" : "")}>
      <div className="dv-batch-top">
        <RefLink kind="batch" id={b.id} />
        <span className="dv-mono">{b.po?.replace(" (draft)", " draft") || ""}</span>
      </div>
      <b style={{ fontSize: 12.5 }}>
        {b.qty} × {g.name}
      </b>
      <span>
        {SHORTP[b.partner] || b.partner} · due {fmtDay(b.due)}
      </span>
      {p ? (
        <span>
          <RefLink kind="project" id={p.id}>{p.name}</RefLink>
        </span>
      ) : b.orderId ? (
        <span>
          Order <RefLink kind="order" id={b.orderId} />
        </span>
      ) : null}
      {b.materials.length > 0 && (
        <ul className="dv-mats">
          {b.materials.map((m) => (
            <li key={m.name} className={m.ok ? undefined : "is-late"}>
              {m.name}: {m.ok ? (m.eta < Date.now() ? "in" : "due " + fmtDay(m.eta)) : "late, now " + fmtDay(m.eta)}
            </li>
          ))}
        </ul>
      )}
      {needs.length > 0 && (
        <div className="dv-needs">
          {needs.map((n) => (
            <Chip key={n} tone="warn">
              {n}
            </Chip>
          ))}
        </div>
      )}
      {b.qc && <small>QC: {b.qc}</small>}
      {b.stage !== "Locked" && b.stage !== "Received" && (
        <Btn size="sm" onClick={() => advanceBatch(b.id)}>
          {b.stage === "Ready" ? "Release to cutting" : "Move to " + STAGES[STAGES.indexOf(b.stage) + 1].toLowerCase()}
        </Btn>
      )}
    </article>
  );
}

/* ── capacity ──────────────────────────────────────────────────────────── */

function Capacity() {
  const s = useDV();
  const [week, setWeek] = useState(1);
  const [last, setLast] = useState<string[]>([]);
  const alt = [0, 1, 2, 3].map((w) => capacity(s, "res-alt", w));
  const sg = byId(s.suggestions, "sg-ops");
  const wk = (n: number) => (n === 0 ? "This week" : n === 1 ? "Next week" : "Week of " + fmtDay(weekStart(n)));
  const over = capacity(s, "res-alt", week);
  const moved = s.commitments.filter((c) => c.moved && c.id.startsWith("res-alt:"));
  return (
    <>
      <PageHead title="Capacity" sub="Hours each team has against what is committed, four weeks ahead. Movable work can shift; client dates cannot." />
      <div className="dv-weeks">
        {alt.map((c, i) => (
          <button key={i} type="button" className={"dv-week" + (i === week ? " is-on" : "") + (c.over ? " is-over" : "")} onClick={() => setWeek(i)} aria-pressed={i === week}>
            <span>{wk(i)}</span>
            <b className={c.over ? "is-bad" : undefined}>
              {c.committed} of {c.available}h
            </b>
            <span>{c.over ? `Dublin alterations ${c.over}h over` : `Dublin alterations, ${c.free}h free`}</span>
          </button>
        ))}
      </div>

      {over.over > 0 && week < 3 && (
        <div className="dv-route dv-section">
          <AgentTag id="ops" state="attention" note={sg && sg.state === "Proposed" && week === 1 ? sg.proposal : `${over.over} hours over. Pulse looks for movable work whose client date still holds after the move.`} />
          <div className="dv-row-gap" style={{ marginLeft: "auto" }}>
            <Btn
              size="sm"
              variant="solid"
              onClick={() => {
                const r = rebalance("res-alt", week);
                setLast(r.moved);
                toast(r.hours ? `Moved ${r.hours}h (${r.moved.join(", ")}). No client date changed.` : "Nothing movable fits without moving a client date. Over to you.", r.hours ? "ok" : "warn");
              }}
            >
              Rebalance {over.over}h
            </Btn>
          </div>
        </div>
      )}
      {over.over === 0 && last.length > 0 && week === 1 && <div className="dv-alert is-ok">Next week is back within capacity. Moved: {last.join(", ")}. Every client date still holds.</div>}

      <div className="dv-cap dv-section">
        <div className="dv-cap-legend">
          <span><i />Fixed to a client date</span>
          <span><i className="is-movable" />Movable</span>
          <span><i className="is-over" />Over capacity</span>
          <span><i className="is-moved" />Moved in</span>
        </div>
        {s.resources.map((r) => {
          const c = capacity(s, r.id, week);
          const scale = Math.max(c.available, c.committed) * 1.08;
          let run = 0;
          return (
            <div key={r.id} className="dv-cap-row">
              <div>
                <b>{r.name}</b>
                <small>{r.team}</small>
              </div>
              <div className="dv-cap-bar" role="img" aria-label={`${r.name}: ${c.committed} of ${c.available} hours`}>
                {c.items.map((it) => {
                  const startH = run;
                  run += it.hours;
                  const overPart = Math.max(0, run - Math.max(startH, c.available));
                  const cls = it.moved ? " is-moved" : run > c.available && startH >= c.available ? " is-over" : it.movable ? " is-movable" : "";
                  return (
                    <span
                      key={it.id}
                      className={"dv-cap-seg" + cls}
                      style={{ width: (it.hours / scale) * 100 + "%" }}
                      title={`${it.label}: ${it.hours}h${it.clientDate ? ", client date " + fmtDay(it.clientDate) : ""}${it.movable ? ", movable" : ""}${overPart ? `, ${overPart}h over` : ""}`}
                    >
                      {it.hours >= 8 ? it.hours + "h" : ""}
                    </span>
                  );
                })}
                <i className="dv-cap-line" style={{ left: (c.available / scale) * 100 + "%" }} data-label={c.available + "h"} aria-hidden />
              </div>
              <div>
                <b className={c.over ? "is-bad" : undefined}>
                  {c.committed} / {c.available}h
                </b>
                <small>{c.over ? `${c.over}h over` : `${c.free}h free`}</small>
              </div>
            </div>
          );
        })}
      </div>

      <h4 className="dv-h4 dv-section">Dublin alterations, {wk(week).toLowerCase()}</h4>
      <table className="dv-table">
        <thead>
          <tr>
            <th>Work</th>
            <th>Client</th>
            <th className="num">Hours</th>
            <th>Client date</th>
            <th>Can move</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {over.items.map((c) => (
            <tr key={c.id}>
              <td>
                <b>{c.label}</b>
                {c.projectId && <small><RefLink kind="project" id={c.projectId} /></small>}
              </td>
              <td>{clientName(s, c.clientId) || "Internal"}</td>
              <td className="num">{c.hours}</td>
              <td>{c.clientDate ? fmtDay(c.clientDate) : "None"}</td>
              <td>{c.moved ? <Chip tone="info">Moved in</Chip> : c.movable ? "Yes" : <Chip>Fixed</Chip>}</td>
              <td className="num">
                {c.moved && (
                  <button type="button" className="dv-link" onClick={() => undoMove(c.id)}>
                    Undo
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {moved.length > 0 && week !== 1 && <p className="dv-note">{moved.length} item{moved.length > 1 ? "s" : ""} moved into the week after next week. Undo from that week.</p>}
    </>
  );
}

/* ── fulfilment ────────────────────────────────────────────────────────── */

function Fulfilment() {
  const s = useDV();
  const open = s.orders.filter((o) => o.status !== "Draft" && o.status !== "Delivered");
  const delivered = s.orders.filter((o) => o.status === "Delivered").slice(0, 4);
  const tasks = s.tasks.filter((t) => t.status === "Open" && ["paul", "sinead", "tomas"].includes(t.owner));
  return (
    <>
      <PageHead title="Fulfilment" sub={`${open.length} orders between approval and delivery · ${tasks.length} open tasks for dispatch, embroidery and production`} />
      {open.length ? (
        <table className="dv-table is-rows">
          <thead>
            <tr>
              <th>Order</th>
              <th>Deliver to</th>
              <th className="num">Items</th>
              <th className="num">Value</th>
              <th>Zedonk</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {open.map((o) => (
              <tr key={o.id}>
                <td>
                  <RefLink kind="order" id={o.id} />
                  <small>
                    {clientName(s, o.clientId)} · {o.source}
                  </small>
                </td>
                <td>
                  {byId(s.properties, o.propertyId)?.name}
                  <small>{o.needBy ? "Needed " + fmtDay(o.needBy) : "No date given"}</small>
                </td>
                <td className="num">{o.lines.reduce((a, l) => a + l.qty, 0)}</td>
                <td className="num">{eur(orderTotal(o))}</td>
                <td>
                  <Status s={o.zedonk.state} />
                </td>
                <td>
                  <Status s={o.status} />
                </td>
                <td className="num">
                  {(o.status === "Approved" || o.status === "Picking" || o.status === "In production") && (
                    <Btn size="sm" disabled={o.zedonk.state !== "synced"} title={o.zedonk.state !== "synced" ? "Write it to Zedonk first" : undefined} onClick={() => { dispatchOrder(o.id); toast(`${o.id} dispatched from Ballymount`); }}>
                      Dispatch
                    </Btn>
                  )}
                  {o.status === "Dispatched" && (
                    <Btn size="sm" onClick={() => { deliverOrder(o.id); toast(`${o.id} delivered`); }}>
                      Mark delivered
                    </Btn>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Empty title="Nothing waiting to leave" sub="Approved orders appear here until they are delivered." />
      )}

      <div className="dv-two dv-section">
        <div>
          <h4 className="dv-h4">Tasks</h4>
          {tasks.length ? (
            <ul className="dv-lines">
              {tasks.map((t) => (
                <li key={t.id}>
                  <span>
                    <label className="dv-demo-toggle" style={{ color: "var(--body)" }}>
                      <input type="checkbox" checked={false} onChange={() => toggleTask(t.id)} />
                      {t.title}
                    </label>
                  </span>
                  <span>
                    {personName(s, t.owner)}, {inDays(t.due) <= 0 ? "today" : fmtDay(t.due)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dv-note">No open dispatch or studio tasks.</p>
          )}
        </div>
        <div>
          <h4 className="dv-h4">Recently delivered</h4>
          <ul className="dv-lines">
            {delivered.map((o) => (
              <li key={o.id}>
                <span>
                  <RefLink kind="order" id={o.id} /> {clientName(s, o.clientId)}
                </span>
                <span>{eur(orderTotal(o))}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
