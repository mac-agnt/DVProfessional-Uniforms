import { useState } from "react";
import { Btn, Chip, Menu, PageHead, Seg } from "../../../components/ui";
import {
  byId, clientName, draftNarrative, eur, fmtDay, garment, marginOf, MARGIN_FLOOR, moveOpp, pct, personName, requestMarginApproval, setOppLine, useDV, winOpp,
} from "../../../dv/store";
import type { Opportunity, OppStage } from "../../../dv/types";
import { AgentTag, Img, Kv, RefLink, Status, Swatches, toast, useFocus } from "./parts";
import { IMG } from "../../../dv/media";

/* Sales & Proposals: the pipeline from first enquiry to a won project, and a
   visual proposal builder priced from Zedonk costings (simulated). Winning
   opens the project with the collection already in it. */

const STAGES: OppStage[] = ["Enquiry", "Consultation", "Design direction", "Proposal", "Commercial approval", "Won", "Lost"];

export default function Sales({ v }: { v: any }) {
  const s = useDV();
  const [sel, setSel] = useState("OPP-2211");
  useFocus(["opp"], (id) => setSel(id));
  const open = (id: string, tab = "builder") => {
    setSel(id);
    v.dv.nav("Sales", tab);
  };
  return (
    <div className="ui-page is-wide dv-page">
      {v.dv.tab === "pipeline" && <Pipeline onOpen={open} />}
      {v.dv.tab === "opportunities" && <Opps onOpen={open} />}
      {v.dv.tab === "builder" && <Builder id={byId(s.opps, sel) ? sel : "OPP-2211"} onPick={setSel} v={v} />}
    </div>
  );
}

function Pipeline({ onOpen }: { onOpen: (id: string) => void }) {
  const s = useDV();
  const live = s.opps.filter((o) => o.stage !== "Won" && o.stage !== "Lost");
  return (
    <>
      <PageHead title="Pipeline" sub={`${live.length} live opportunities · ${eur(live.reduce((a, o) => a + o.value, 0))} in play · ${s.opps.filter((o) => o.stage === "Won").length} won this season`} />
      <div className="dv-kanban">
        {STAGES.map((st) => {
          const col = s.opps.filter((o) => o.stage === st);
          return (
            <section key={st} className={"dv-col" + (st === "Lost" ? " is-quiet" : "")}>
              <header>
                <b>{st}</b>
                <span>{col.length ? eur(col.reduce((a, o) => a + o.value, 0)) : ""}</span>
              </header>
              {col.map((o) => {
                const m = marginOf(o.lines);
                const low = o.lines.length > 0 && m.margin < MARGIN_FLOOR;
                return (
                  <article key={o.id} className="dv-opp" onClick={() => onOpen(o.id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onOpen(o.id)}>
                    <b>{o.property}</b>
                    <span>
                      {o.wearers} wearers · {o.model}
                    </span>
                    <span className="dv-opp-value">{eur(o.value)}</span>
                    {o.lines.length > 0 && <Chip tone={low ? "warn" : "ok"}>{pct(m.margin)} margin</Chip>}
                    {o.marginApproval === "requested" && <Chip tone="warn">With Charlie</Chip>}
                    <small>
                      {o.next} · {fmtDay(o.nextDue)}
                    </small>
                    {st !== "Won" && st !== "Lost" && (
                      <div onClick={(e) => e.stopPropagation()}>
                        <Menu
                          label="Move"
                          trigger={(op, t) => (
                            <button type="button" className="dv-link" onClick={t} aria-expanded={op}>
                              Move to
                            </button>
                          )}
                          items={STAGES.filter((x) => x !== st).map((x) => ({
                            label: x,
                            onSelect: () => {
                              if (x === "Won") {
                                const pid = winOpp(o.id);
                                toast(`${o.property} won. ${pid} opened with the collection carried over.`);
                              } else moveOpp(o.id, x);
                            },
                          }))}
                        />
                      </div>
                    )}
                    {o.projectId && (
                      <span onClick={(e) => e.stopPropagation()}>
                        Project <RefLink kind="project" id={o.projectId} />
                      </span>
                    )}
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
    </>
  );
}

function Opps({ onOpen }: { onOpen: (id: string) => void }) {
  const s = useDV();
  return (
    <>
      <PageHead title="Opportunities" sub={`${s.opps.length} on record · owner, value, margin and next step for each`} />
      <table className="dv-table is-rows">
        <thead>
          <tr>
            <th>Opportunity</th>
            <th>Stage</th>
            <th>Departments</th>
            <th className="num">Wearers</th>
            <th>Model</th>
            <th className="num">Value</th>
            <th className="num">Margin</th>
            <th>Next</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          {s.opps.map((o) => {
            const m = marginOf(o.lines);
            return (
              <tr key={o.id} onClick={() => onOpen(o.id)} className="is-click">
                <td>
                  <b>{o.property}</b>
                  <small className="dv-mono">
                    {o.id} · {o.contact}
                  </small>
                </td>
                <td>
                  <Status s={o.stage === "Won" ? "Done" : o.stage === "Lost" ? "Declined" : "In progress"} dot={false} /> <small>{o.stage}</small>
                </td>
                <td>{o.departments.join(", ")}</td>
                <td className="num">{o.wearers}</td>
                <td>{o.model}</td>
                <td className="num">{eur(o.value)}</td>
                <td className={"num" + (o.lines.length && m.margin < MARGIN_FLOOR ? " is-bad" : "")}>{o.lines.length ? pct(m.margin) : ""}</td>
                <td>
                  {o.next}
                  <small>{fmtDay(o.nextDue)}</small>
                </td>
                <td>{personName(s, o.owner)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function Builder({ id, onPick, v }: { id: string; onPick: (id: string) => void; v: any }) {
  const s = useDV();
  const o = byId(s.opps, id)!;
  const [view, setView] = useState("build");
  const m = marginOf(o.lines);
  const low = o.lines.length > 0 && m.margin < MARGIN_FLOOR;
  const locked = o.stage === "Won" || o.stage === "Lost";
  const catalogue = s.garments.filter((g) => g.category !== "Embroidery" && (!g.clientId || g.clientId === o.clientId));
  return (
    <>
      <PageHead
        title="Proposal builder"
        sub={`${o.property} · ${o.wearers} wearers · ${o.collection} · costs from Zedonk (simulated)`}
        actions={
          <>
            <Menu
              label="Opportunity"
              align="end"
              trigger={(op, t) => (
                <Btn onClick={t} on={op}>
                  {o.id}
                </Btn>
              )}
              items={s.opps.filter((x) => x.stage !== "Lost").map((x) => ({ label: `${x.property} · ${x.stage}`, onSelect: () => onPick(x.id) }))}
            />
            {!locked && (
              <Btn
                variant="solid"
                disabled={!o.lines.length || (low && o.marginApproval !== "approved")}
                title={low && o.marginApproval !== "approved" ? "Below the margin floor: needs Charlie's approval first" : undefined}
                onClick={() => {
                  const pid = winOpp(o.id);
                  toast(`Won. ${pid} opened with ${o.lines.length} garments carried over.`);
                  v.dv.nav("Projects", "active", { kind: "project", id: pid });
                }}
              >
                Mark as won
              </Btn>
            )}
          </>
        }
      >
        <Seg label="View" size="sm" value={view} onPick={setView} items={[{ id: "build", label: "Build" }, { id: "preview", label: "Client preview" }]} />
      </PageHead>

      {view === "build" ? (
        <div className="dv-builder">
          <div className="dv-builder-main">
            <section className="dv-section">
              <h4 className="dv-h4">Collection</h4>
              <div className="dv-garments">
                {catalogue.map((g) => {
                  const line = o.lines.find((l) => l.garmentId === g.id);
                  return (
                    <article key={g.id} className={line ? "dv-garment is-on" : "dv-garment"}>
                      <Img k={g.image} alt={g.name} className="dv-garment-img" />
                      <div className="dv-garment-body">
                        <b>{g.name}</b>
                        <span>
                          {g.model} · {g.fabric}
                        </span>
                        {line ? (
                          <div className="dv-garment-edit">
                            <label>
                              Qty
                              <input className="dv-input is-num" type="number" min={1} disabled={locked} value={line.qty} onChange={(e) => setOppLine(o.id, g.id, { qty: Math.max(1, Number(e.target.value) || 1) })} />
                            </label>
                            <label>
                              Price
                              <input className="dv-input is-num" type="number" min={1} disabled={locked} value={line.unitPrice} onChange={(e) => setOppLine(o.id, g.id, { unitPrice: Math.max(1, Number(e.target.value) || 1) })} />
                            </label>
                            <span className={line.unitPrice - line.unitCost < line.unitPrice * MARGIN_FLOOR ? "is-bad" : undefined}>cost {eur(line.unitCost)}</span>
                            {!locked && (
                              <button type="button" className="dv-link" onClick={() => setOppLine(o.id, g.id, null)}>
                                Remove
                              </button>
                            )}
                          </div>
                        ) : (
                          !locked && (
                            <Btn size="sm" onClick={() => setOppLine(o.id, g.id, {})}>
                              Add at {eur(g.price)}
                            </Btn>
                          )
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
            <section className="dv-section dv-two">
              <div>
                <h4 className="dv-h4">Mood and palette</h4>
                <div className="dv-boards">
                  {o.boards.map((b) => (
                    <Img key={b} k={b} alt="Mood board" className="dv-board" />
                  ))}
                </div>
                <Swatches palette={o.palette} />
              </div>
              <div>
                <h4 className="dv-h4">Brief and delivery</h4>
                <p className="dv-p">{o.requirements}</p>
                <Kv rows={[["Delivery", o.delivery || "To confirm"], ["Departments", o.departments.join(", ")], ["Contact", o.contact], ["Owner", personName(s, o.owner)]]} />
              </div>
            </section>
          </div>

          <aside className="dv-builder-side">
            <div className={"dv-sum" + (low ? " is-low" : "")}>
              <Kv rows={[["Proposal", eur(m.value)], ["Direct cost", eur(m.cost)], ["Gross profit", eur(m.profit)], ["Margin", <b key="m" className={low ? "is-bad" : "is-ok"}>{o.lines.length ? pct(m.margin) : "None yet"}</b>]]} />
              {low && (
                <div className="dv-alert is-warn">
                  Below the {pct(MARGIN_FLOOR)} floor.{" "}
                  {o.marginApproval === "requested" ? "With Charlie for approval." : o.marginApproval === "approved" ? "Charlie approved this margin." : "A price commitment this low needs Charlie's approval."}
                </div>
              )}
              {low && o.marginApproval === "none" && !locked && (
                <Btn
                  variant="solid"
                  onClick={() => {
                    requestMarginApproval(o.id);
                    toast("Sent to Charlie for margin approval");
                  }}
                >
                  Request margin approval
                </Btn>
              )}
              {low && o.id === "OPP-2211" && !locked && o.lines.some((l) => l.garmentId === "FIN-WST" && l.unitCost > 50) && (
                <Btn
                  onClick={() => {
                    setOppLine(o.id, "FIN-WST", { unitCost: 33, model: "Ready-to-wear" });
                    toast("Waistcoat moved to the Finn ready-to-wear base");
                  }}
                >
                  Use the Finn ready-to-wear base
                </Btn>
              )}
            </div>
            <div className="dv-ai">
              <AgentTag id="commercial" state={o.narrative ? "complete" : "idle"} note="Drafts from the records on this page" />
              {o.narrative ? (
                <>
                  <p className="dv-p">{o.narrative}</p>
                  <h4 className="dv-h4">Follow-up email, draft</h4>
                  <pre className="dv-pre">{o.followUp}</pre>
                  <p className="dv-note">Nothing is sent from here. Oscar sends it from his own mailbox once the proposal is approved.</p>
                </>
              ) : (
                <Btn onClick={() => draftNarrative(o.id)}>Draft narrative and follow-up</Btn>
              )}
            </div>
          </aside>
        </div>
      ) : (
        <Preview o={o} />
      )}
    </>
  );
}

function Preview({ o }: { o: Opportunity }) {
  const s = useDV();
  const m = marginOf(o.lines);
  return (
    <div className="dv-proposal">
      <header>
        <img src={IMG.logo} alt="DVProfessional Uniforms" className="dv-proposal-logo" />
        <p>Proposal for {o.property}</p>
        <h2>{o.collection === "To define" ? "A uniform for " + o.property : o.collection}</h2>
        <span>{o.quoteId || o.id} · prepared by Oscar and Deborah Veale · valid 30 days</span>
      </header>
      <div className="dv-proposal-hero">
        {o.boards.slice(0, 2).map((b) => (
          <Img key={b} k={b} alt="Inspiration" className="dv-board" />
        ))}
      </div>
      <p className="dv-proposal-lede">{o.narrative || o.requirements}</p>
      <Swatches palette={o.palette} />
      <div className="dv-proposal-garments">
        {o.lines.map((l) => {
          const g = garment(s, l.garmentId);
          return (
            <figure key={l.garmentId}>
              <Img k={g.image} alt={g.name} className="dv-garment-img" />
              <figcaption>
                <b>{g.name}</b>
                <span>{g.description}</span>
                <span>
                  {l.qty} × {eur(l.unitPrice)} = {eur(l.qty * l.unitPrice)}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <footer>
        <Kv rows={[["Total ex VAT", eur(m.value)], ["Delivery", o.delivery], ["Client", clientName(s, o.clientId)]]} />
        <p className="dv-note">Indicative pricing. Final costs confirmed at sign-off.</p>
      </footer>
    </div>
  );
}
