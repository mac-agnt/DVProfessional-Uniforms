import { useState } from "react";
import { Btn, Chip, Empty, Menu, PageHead, Seg } from "../../../components/ui";
import {
  addFeedback, approveVersion, byId, clientName, confirmQuantities, decide, eur, fmtDay, garment, marginOf, pct, personName, projectReadiness,
  requestRevision, requestSignOff, setWorkstream, submitSample, unlockState, useDV,
} from "../../../dv/store";
import type { DesignVersion, Project, Workstream, WsStatus } from "../../../dv/types";
import { AgentTag, Img, Kv, Meter, RefLink, Status, Swatches, toast, useFocus } from "./parts";

/* Projects & Design: one workspace per rollout. Ready-to-wear skips the design
   stages, bespoke and customised work runs through the Design Studio, and
   production only unlocks once the sample, the commercial sign-off and the
   quantities are in. Nothing approved is ever overwritten. */

export default function Projects({ v }: { v: any }) {
  const s = useDV();
  const [sel, setSel] = useState("PRJ-1041");
  const [studio, setStudio] = useState("PRJ-1041:ASH-JKT");
  useFocus(["project", "version"], (id, kind) => {
    if (kind === "project") setSel(id);
    else {
      const ver = byId(s.versions, id);
      if (ver) setStudio(ver.projectId + ":" + ver.garmentId);
    }
  });
  const p = byId(s.projects, sel) || s.projects[0];
  return (
    <div className="ui-page is-wide dv-page">
      {v.dv.tab === "active" && <Active p={p} onPick={setSel} onStudio={(k) => { setStudio(k); v.dv.nav("Projects", "studio"); }} />}
      {v.dv.tab === "studio" && <Studio sel={studio} onPick={setStudio} />}
      {v.dv.tab === "approvals" && <DesignApprovals onStudio={(k) => { setStudio(k); v.dv.nav("Projects", "studio"); }} />}
      {v.dv.tab === "timeline" && <Timeline onOpen={(id) => { setSel(id); v.dv.nav("Projects", "active"); }} />}
    </div>
  );
}

/* ── active projects ───────────────────────────────────────────────────── */

function Active({ p, onPick, onStudio }: { p: Project; onPick: (id: string) => void; onStudio: (key: string) => void }) {
  const s = useDV();
  const live = s.projects.filter((x) => x.health !== "Done");
  return (
    <>
      <PageHead title="Active projects" sub={`${live.length} live · ${live.filter((x) => x.health !== "On track").length} at risk · ${live.reduce((a, x) => a + x.wearers, 0)} wearers in rollout`} />
      <div className="dv-projects">
        {s.projects.map((x) => {
          const r = projectReadiness(s, x);
          return (
            <button key={x.id} type="button" className={x.id === p.id ? "dv-proj is-on" : "dv-proj"} onClick={() => onPick(x.id)}>
              <Img k={x.boards[0] || "lounge"} alt={x.name} className="dv-proj-img" />
              <span className="dv-proj-body">
                <span className="dv-proj-top">
                  <b>{x.name}</b>
                  <Status s={x.health} />
                </span>
                <span>
                  {x.wearers} wearers · {x.models.join(", ")} · due {fmtDay(x.due)}
                </span>
                <Meter value={r.done} max={r.total} tone={x.health === "On track" ? "ok" : "warn"} label="Workstreams done" />
                <small>
                  {r.done} of {r.total} workstreams done · design {r.designReady} of {r.designTotal}
                </small>
              </span>
            </button>
          );
        })}
      </div>
      <Workspace p={p} onStudio={onStudio} />
    </>
  );
}

const WS_STATES: WsStatus[] = ["Not started", "In progress", "Waiting", "Blocked", "Done"];
const LANES: Workstream["lane"][] = ["Design", "Commercial", "Fitting", "Production"];

function Workspace({ p, onStudio }: { p: Project; onStudio: (key: string) => void }) {
  const s = useDV();
  const r = projectReadiness(s, p);
  const m = marginOf(p.collection);
  const signOff = s.approvals.find((a) => a.ref.kind === "project" && a.ref.id === p.id && a.kind === "Commercial sign-off" && a.status === "Awaiting Charlie");
  const batches = s.batches.filter((b) => b.projectId === p.id);
  const tasks = s.tasks.filter((t) => t.ref?.id === p.id && t.status === "Open");
  const rtwOnly = p.models.length === 1 && p.models[0] === "Ready-to-wear";
  const designDone = r.designReady === r.designTotal;
  return (
    <section className="dv-ws-wrap" aria-label={p.name}>
      <div className="dv-hero">
        <Img k={p.boards[0] || "lounge"} alt={p.name + " mood board"} className="dv-hero-img" />
        <div className="dv-hero-body">
          <div className="dv-row-gap is-wrap">
            <Status s={p.health} />
            {p.models.map((x) => (
              <Chip key={x}>{x}</Chip>
            ))}
            <span className="dv-mono">{p.id}{p.quoteId ? " · " + p.quoteId : ""}</span>
          </div>
          <h2>{p.name}</h2>
          <p className="dv-p">{p.brief}</p>
          {p.risk && <div className="dv-alert is-warn">{p.risk}</div>}
          <Kv rows={[["Client", <RefLink key="c" kind="client" id={p.clientId}>{clientName(s, p.clientId)}</RefLink>], ["Lead", `${personName(s, p.owner)}, design ${personName(s, p.designLead)}`], ["Value", `${eur(m.value)} at ${pct(m.margin)} margin`], ["Due", fmtDay(p.due)]]} />
        </div>
      </div>

      <div className="dv-two dv-section">
        <div>
          <h4 className="dv-h4">Ready for production</h4>
          <div className="dv-ready">
            <ul>
              {r.lines.map((l) => (
                <li key={l.c.garmentId} className={l.ready ? "is-done" : "is-block"}>
                  <i />
                  <span>
                    {l.g.name}: {l.c.model === "Ready-to-wear" ? "ready-to-wear, no sample needed" : l.approved ? `${l.approved.label} approved` : l.latest ? `${l.latest.label} ${l.latest.status.toLowerCase()}` : "no sample yet"}
                  </span>
                  {!l.ready && (
                    <button type="button" className="dv-link" onClick={() => onStudio(p.id + ":" + l.c.garmentId)}>
                      Open in studio
                    </button>
                  )}
                </li>
              ))}
              <li className={p.commercialSignOff ? "is-done" : "is-block"}>
                <i />
                <span>Commercial sign-off {p.commercialSignOff ? "given" : signOff ? "with Charlie" : "not requested"}</span>
                {!p.commercialSignOff && signOff && (
                  <button type="button" className="dv-link" onClick={() => { decide(signOff.id, true); toast(`Signed off ${p.name}`); }}>
                    Sign off {eur(signOff.amount || p.value)}
                  </button>
                )}
                {!p.commercialSignOff && !signOff && (
                  <button type="button" className="dv-link" onClick={() => requestSignOff(p.id)}>
                    Request sign-off
                  </button>
                )}
              </li>
              <li className={p.quantitiesConfirmed ? "is-done" : "is-block"}>
                <i />
                <span>Quantities {p.quantitiesConfirmed ? `confirmed, ${p.wearers}` : "not confirmed yet"}</span>
                {!p.quantitiesConfirmed && (
                  <button type="button" className="dv-link" onClick={() => { confirmQuantities(p.id); toast("Quantities confirmed"); }}>
                    Confirm {p.wearers}
                  </button>
                )}
              </li>
            </ul>
            {designDone && p.commercialSignOff && p.quantitiesConfirmed ? (
              <p className="dv-note">Everything is in. Production batches are released to Tomás.</p>
            ) : (
              <p className="dv-note">Production stays locked until all three are in. A sample approval alone never starts a batch.</p>
            )}
          </div>
        </div>
        <div>
          <h4 className="dv-h4">Collection</h4>
          <table className="dv-table">
            <thead>
              <tr>
                <th>Garment</th>
                <th>Model</th>
                <th className="num">Qty</th>
                <th className="num">Price</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              {p.collection.map((c) => (
                <tr key={c.garmentId}>
                  <td>
                    <RefLink kind="garment" id={c.garmentId}>{garment(s, c.garmentId).name}</RefLink>
                  </td>
                  <td>{c.model}</td>
                  <td className="num">{c.qty}</td>
                  <td className="num">{eur(c.unitPrice)}</td>
                  <td className="num">{eur(c.unitCost)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  {eur(m.value)} · cost {eur(m.cost)}
                </td>
                <td className="num" colSpan={2}>
                  {pct(m.margin)}
                </td>
              </tr>
            </tfoot>
          </table>
          <Swatches palette={p.palette} />
        </div>
      </div>

      <h4 className="dv-h4 dv-section">Workstreams{rtwOnly ? ": ready-to-wear skips design and sampling" : ", running side by side"}</h4>
      <div className="dv-lanes">
        {LANES.map((lane) => {
          const items = p.workstreams.filter((w) => w.lane === lane);
          if (!items.length) return null;
          return (
            <div key={lane} className="dv-lane">
              <h4>{lane}</h4>
              <div className="dv-lane-items">
                {items.map((w) => (
                  <div key={w.id} className={"dv-ws is-" + (w.status === "Not needed" ? "skip" : w.status === "Done" ? "done" : w.status === "Blocked" ? "blocked" : w.status === "Waiting" ? "waiting" : "open")}>
                    <b>{w.name}</b>
                    <span>{w.note}</span>
                    <div className="dv-row-gap is-wrap">
                      {w.status === "Not needed" ? (
                        <Chip>Not needed</Chip>
                      ) : (
                        <Menu
                          label="Status"
                          trigger={(op, t) => (
                            <button type="button" className="dv-link" style={{ marginLeft: 0 }} onClick={t} aria-expanded={op}>
                              <Status s={w.status} />
                            </button>
                          )}
                          items={WS_STATES.filter((x) => x !== w.status).map((x) => ({ label: x, onSelect: () => setWorkstream(p.id, w.id, x) }))}
                        />
                      )}
                      <small style={{ margin: 0 }}>
                        {personName(s, w.owner)} · {fmtDay(w.end)}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {batches.length > 0 && (
        <>
          <h4 className="dv-h4 dv-section">Production</h4>
          <div className="dv-cards">
            {batches.map((b) => {
              const needs = b.stage === "Locked" ? unlockState(s, b) : [];
              return (
                <div key={b.id} className="dv-batch">
                  <div className="dv-batch-top">
                    <RefLink kind="batch" id={b.id} />
                    <Status s={b.stage} />
                  </div>
                  <span>
                    {b.qty} × {garment(s, b.garmentId).name} · {b.partner}
                  </span>
                  {needs.length > 0 && (
                    <div className="dv-needs">
                      {needs.map((n) => (
                        <Chip key={n} tone="warn">
                          Needs {n.toLowerCase()}
                        </Chip>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="dv-two dv-section">
        <div>
          <h4 className="dv-h4">Fabrics and trims</h4>
          <ul className="dv-lines">
            {p.fabrics.map((f) => (
              <li key={f.name}>
                <span>
                  <b>{f.name}</b>
                  <small>{f.detail}</small>
                </span>
                <span className={/Late/.test(f.status) ? "is-bad" : undefined}>{f.status}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="dv-h4">Open tasks</h4>
          {tasks.length ? (
            <ul className="dv-lines">
              {tasks.map((t) => (
                <li key={t.id}>
                  <span>{t.title}</span>
                  <span>
                    {personName(s, t.owner)}, {fmtDay(t.due)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dv-note">Nothing open on this project.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── design studio ─────────────────────────────────────────────────────── */

function Studio({ sel, onPick }: { sel: string; onPick: (key: string) => void }) {
  const s = useDV();
  const keys = Array.from(new Set(s.versions.map((x) => x.projectId + ":" + x.garmentId)));
  const key = keys.includes(sel) ? sel : keys[0];
  const [pid, gid] = key.split(":");
  const p = byId(s.projects, pid)!;
  const g = garment(s, gid);
  const versions = s.versions.filter((x) => x.projectId === pid && x.garmentId === gid);
  const inReview = s.versions.filter((x) => x.status === "In client review").length;
  return (
    <>
      <PageHead title="Design Studio" sub={`${keys.length} garments in design · ${inReview} with clients for review · approved versions are kept, never overwritten`} />
      <div className="dv-studio">
        <nav className="dv-studio-nav" aria-label="Garments in design">
          {keys.map((k) => {
            const [kp, kg] = k.split(":");
            const vs = s.versions.filter((x) => x.projectId === kp && x.garmentId === kg);
            const top = vs.find((x) => x.status === "Approved") || vs.filter((x) => x.status !== "Superseded").slice(-1)[0];
            const gg = garment(s, kg);
            return (
              <button key={k} type="button" className={k === key ? "is-on" : undefined} onClick={() => onPick(k)}>
                <Img k={top?.image || gg.image} alt={gg.name} />
                <span>
                  <b>{gg.name}</b>
                  <small>
                    {byId(s.projects, kp)?.name} · {top ? `${top.label} ${top.status.toLowerCase()}` : ""}
                  </small>
                </span>
              </button>
            );
          })}
        </nav>
        <div>
          <div className="dv-row-gap is-wrap" style={{ marginBottom: 14 }}>
            <AgentTag id="ops" state={versions.some((x) => x.status === "Delayed") ? "attention" : "idle"} note={p.name} />
            <Chip>{p.collection.find((c) => c.garmentId === gid)?.model || g.model}</Chip>
            <span className="dv-mono">{g.fabric}</span>
          </div>
          <div className="dv-versions">
            {versions.map((ver) => (
              <VersionCard key={ver.id} ver={ver} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function VersionCard({ ver }: { ver: DesignVersion }) {
  const s = useDV();
  const [note, setNote] = useState("");
  const g = garment(s, ver.garmentId);
  const p = byId(s.projects, ver.projectId)!;
  const contact = s.contacts.find((c) => c.clientId === p.clientId);
  const live = ver.status !== "Approved" && ver.status !== "Superseded";
  return (
    <article className={"dv-version" + (ver.status === "Approved" ? " is-approved" : ver.status === "Superseded" ? " is-superseded" : "")}>
      <Img k={ver.image} alt={`${g.name} ${ver.label}`} className="dv-version-img" />
      <div className="dv-version-body">
        <div className="dv-version-top">
          <b>{ver.label}</b>
          <Status s={ver.status} />
        </div>
        <p className="dv-p" style={{ margin: 0 }}>{ver.changes}</p>
        {ver.submittedAt && <small>Sent {fmtDay(ver.submittedAt)}{ver.decidedAt ? ` · decided ${fmtDay(ver.decidedAt)}` : ""}</small>}
        {ver.feedback.length > 0 && (
          <ul className="dv-feedback">
            {ver.feedback.map((f, i) => (
              <li key={i}>
                <b>{f.who}</b> {f.text}
              </li>
            ))}
          </ul>
        )}
        {live && (
          <>
            <div className="dv-compose">
              <input className="dv-input" value={note} placeholder="Feedback or revision note" aria-label="Feedback" onChange={(e) => setNote(e.target.value)} />
              <Btn size="sm" disabled={!note.trim()} onClick={() => { addFeedback(ver.id, "Deborah Veale", note.trim()); setNote(""); }}>
                Add
              </Btn>
            </div>
            <div className="dv-version-actions">
              {(ver.status === "Draft" || ver.status === "Revision requested") && (
                <Btn size="sm" variant="solid" onClick={() => { submitSample(ver.id); toast(`${ver.label} sent to ${contact?.name || "the client"} for review (simulated)`); }}>
                  Send to {contact?.name.split(" ")[0] || "client"}
                </Btn>
              )}
              {ver.status === "In client review" && (
                <Btn size="sm" variant="solid" onClick={() => { approveVersion(ver.id); toast(`${g.name} ${ver.label} approved. Earlier versions kept on record.`); }}>
                  Record approval
                </Btn>
              )}
              {(ver.status === "In client review" || ver.status === "Delayed") && (
                <Btn size="sm" onClick={() => { const id = requestRevision(ver.id, note.trim()); setNote(""); toast(`Revision opened as a new version (${byId(s.versions, id)?.label || "next"})`); }}>
                  Request revision
                </Btn>
              )}
            </div>
          </>
        )}
      </div>
    </article>
  );
}

/* ── design approvals ──────────────────────────────────────────────────── */

function DesignApprovals({ onStudio }: { onStudio: (key: string) => void }) {
  const s = useDV();
  const review = s.versions.filter((x) => x.status === "In client review" || x.status === "Delayed" || x.status === "Draft");
  const commercial = s.approvals.filter((a) => a.ref.kind === "project" || a.ref.kind === "opp" || a.ref.kind === "batch");
  return (
    <>
      <PageHead title="Approvals" sub={`${review.filter((x) => x.status === "In client review").length} designs with clients · ${commercial.filter((a) => a.status === "Awaiting Charlie").length} decisions with Charlie`} />
      <h4 className="dv-h4">Designs</h4>
      {review.length ? (
        <table className="dv-table is-rows">
          <thead>
            <tr>
              <th>Garment</th>
              <th>Version</th>
              <th>Project</th>
              <th>Status</th>
              <th>Sent</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {review.map((x) => (
              <tr key={x.id} className="is-click" onClick={() => onStudio(x.projectId + ":" + x.garmentId)}>
                <td>
                  <b>{garment(s, x.garmentId).name}</b>
                </td>
                <td>{x.label}</td>
                <td>{byId(s.projects, x.projectId)?.name}</td>
                <td>
                  <Status s={x.status} />
                </td>
                <td>{x.submittedAt ? fmtDay(x.submittedAt) : "Not sent"}</td>
                <td className="num">
                  <span className="dv-link">Open</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Empty title="No designs waiting" sub="Every sample in this season is approved or superseded." />
      )}
      <h4 className="dv-h4 dv-section">Commercial and purchasing</h4>
      <table className="dv-table">
        <thead>
          <tr>
            <th>Decision</th>
            <th>Raised by</th>
            <th className="num">Amount</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {commercial.map((a) => (
            <tr key={a.id}>
              <td>
                <b>{a.title}</b>
                <small>{a.detail}</small>
              </td>
              <td>{personName(s, a.raisedBy) === a.raisedBy ? <AgentTag id={a.raisedBy} /> : personName(s, a.raisedBy)}</td>
              <td className="num">{a.amount ? eur(a.amount) : ""}</td>
              <td>
                <Status s={a.status} />
              </td>
              <td className="num">
                {a.status === "Awaiting Charlie" && (
                  <div className="dv-row-gap" style={{ justifyContent: "flex-end" }}>
                    <Btn size="sm" variant="solid" onClick={() => { decide(a.id, true); toast(`Approved: ${a.title}`); }}>
                      Approve
                    </Btn>
                    <Btn size="sm" variant="ghost" onClick={() => decide(a.id, false)}>
                      Decline
                    </Btn>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* ── timeline ──────────────────────────────────────────────────────────── */

function Timeline({ onOpen }: { onOpen: (id: string) => void }) {
  const s = useDV();
  const [lane, setLane] = useState("All");
  const all = s.projects.flatMap((p) => p.workstreams.map((w) => ({ p, w })));
  const start = Math.min(...all.map((x) => x.w.start));
  const end = Math.max(...all.map((x) => x.w.end), ...s.projects.map((p) => p.due));
  const span = end - start || 1;
  const at = (t: number) => ((t - start) / span) * 100 + "%";
  const today = Date.now();
  const months: number[] = [];
  const d = new Date(start);
  d.setDate(1);
  d.setMonth(d.getMonth() + 1);
  while (d.getTime() < end) {
    months.push(d.getTime());
    d.setMonth(d.getMonth() + 1);
  }
  return (
    <>
      <PageHead title="Timeline" sub={`${s.projects.length} projects · ${all.filter((x) => x.w.status === "Blocked").length} blocked · today marked`}>
        <Seg label="Lane" size="sm" value={lane} onPick={setLane} items={["All", ...LANES].map((x) => ({ id: x, label: x }))} />
      </PageHead>
      <div className="dv-tl">
        <div className="dv-tl-axis">
          <span />
          <div>
            {months.map((mo) => (
              <span key={mo} style={{ left: at(mo) }}>
                {new Date(mo).toLocaleDateString("en-IE", { month: "short" })}
              </span>
            ))}
          </div>
        </div>
        {s.projects.map((p) => (
          <div key={p.id}>
            <div className="dv-tl-group">
              <button type="button" className="dv-ref" onClick={() => onOpen(p.id)}>
                {p.name}
              </button>{" "}
              <Status s={p.health} />
            </div>
            {p.workstreams
              .filter((w) => lane === "All" || w.lane === lane)
              .map((w) => (
                <div key={w.id} className="dv-tl-row">
                  <span title={w.note}>
                    <b>{w.name}</b>
                  </span>
                  <div className="dv-tl-track">
                    <div
                      className={"dv-tl-bar is-" + (w.status === "Done" ? "done" : w.status === "Blocked" ? "blocked" : w.status === "Waiting" ? "waiting" : w.status === "Not needed" ? "skip" : "open")}
                      style={{ left: at(w.start), width: `calc(${at(w.end)} - ${at(w.start)})` }}
                      title={`${w.status} · ${fmtDay(w.start)} to ${fmtDay(w.end)}`}
                    />
                    <i className="dv-tl-today" style={{ left: at(today) }} aria-hidden />
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </>
  );
}
