import { Fragment, useState } from "react";
import { Btn, Chip, PageHead, Seg } from "../../../components/ui";
import {
  byId, capacity, clientName, decide, eur, fmtDay, inDays, marginOf, MARGIN_FLOOR, orderTotal, pct, useDV,
} from "../../../dv/store";
import { AgentTag, Kv, Meter, RefLink, Status, toast, useFocus } from "./parts";

/* Commercial Overview: what each project was quoted at, what it has cost so
   far, what has been invoiced and paid, and where margin or cash needs a look.
   Costs are Zedonk costings and invoices come from Sage, both simulated here. */

export default function Commercial({ v }: { v: any }) {
  return (
    <div className="ui-page is-wide dv-page">
      {v.dv.tab === "projects" && <ProjectCommercials />}
      {v.dv.tab === "overview" && <Overview />}
      {v.dv.tab === "exceptions" && <Exceptions v={v} />}
    </div>
  );
}

function ProjectCommercials() {
  const s = useDV();
  const [open, setOpen] = useState<string | null>("PRJ-1041");
  useFocus(["project", "invoice"], (id, kind) => {
    if (kind === "project") setOpen(id);
    else setOpen(byId(s.invoices, id)?.projectId || null);
  });
  const rows = s.projects.map((p) => {
    const m = marginOf(p.collection);
    const value = p.value || m.value;
    const cost = p.cost || m.cost;
    const inv = s.invoices.filter((i) => i.projectId === p.id);
    const invoiced = inv.reduce((a, i) => a + i.amount, 0);
    const paid = inv.filter((i) => i.status === "Paid").reduce((a, i) => a + i.amount, 0);
    const orders = s.orders.filter((o) => o.projectId === p.id || (p.id === "PRJ-1029" && o.clientId === p.clientId && o.status !== "Draft"));
    const confirmed = p.commercialSignOff || p.health === "Done" ? value : orders.reduce((a, o) => a + orderTotal(o), 0);
    return { p, value, cost, gp: value - cost, margin: value ? (value - cost) / value : 0, invoiced, paid, confirmed, inv, burn: cost ? p.actualCost / cost : 0 };
  });
  const tot = rows.reduce((a, r) => ({ value: a.value + r.value, cost: a.cost + r.cost, invoiced: a.invoiced + r.invoiced }), { value: 0, cost: 0, invoiced: 0 });
  return (
    <>
      <PageHead title="Project commercials" sub={`${eur(tot.value)} quoted across ${rows.length} projects · ${pct((tot.value - tot.cost) / tot.value)} blended margin · costs from Zedonk, invoices from Sage (simulated)`} />
      <table className="dv-table is-rows">
        <thead>
          <tr>
            <th>Project</th>
            <th className="num">Quoted</th>
            <th className="num">Confirmed</th>
            <th className="num">Direct cost</th>
            <th className="num">Gross profit</th>
            <th className="num">Margin</th>
            <th>Cost so far</th>
            <th className="num">Invoiced</th>
            <th className="num">Paid</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <Fragment key={r.p.id}>
              <tr className="is-click" onClick={() => setOpen(open === r.p.id ? null : r.p.id)} aria-expanded={open === r.p.id}>
                <td>
                  <b>{r.p.name}</b>
                  <small>
                    {clientName(s, r.p.clientId)} · {r.p.quoteId || r.p.id}
                  </small>
                </td>
                <td className="num">{eur(r.value)}</td>
                <td className="num">{r.confirmed ? eur(r.confirmed) : <Chip tone="warn">Sign-off pending</Chip>}</td>
                <td className="num">{eur(r.cost)}</td>
                <td className="num">{eur(r.gp)}</td>
                <td className={"num" + (r.margin < MARGIN_FLOOR ? " is-bad" : "")}>{pct(r.margin)}</td>
                <td style={{ minWidth: 140 }}>
                  <Meter value={r.p.actualCost} max={r.cost} tone={r.burn > 1 ? "bad" : r.burn > 0.85 ? "warn" : "accent"} label="Cost so far against estimate" />
                  <small>
                    {eur(r.p.actualCost)} of {eur(r.cost)}
                  </small>
                </td>
                <td className="num">{eur(r.invoiced)}</td>
                <td className="num">{eur(r.paid)}</td>
              </tr>
              {open === r.p.id && (
                <tr>
                  <td colSpan={9} style={{ background: "var(--surface-faint)" }}>
                    <div className="dv-two" style={{ padding: "6px 4px" }}>
                      <div>
                        <h4 className="dv-h4">Estimate by garment</h4>
                        <table className="dv-table">
                          <thead>
                            <tr>
                              <th>Garment</th>
                              <th className="num">Qty</th>
                              <th className="num">Price</th>
                              <th className="num">Cost</th>
                              <th className="num">Margin</th>
                            </tr>
                          </thead>
                          <tbody>
                            {r.p.collection.map((c) => (
                              <tr key={c.garmentId}>
                                <td>
                                  <RefLink kind="garment" id={c.garmentId} />
                                </td>
                                <td className="num">{c.qty}</td>
                                <td className="num">{eur(c.qty * c.unitPrice)}</td>
                                <td className="num">{eur(c.qty * c.unitCost)}</td>
                                <td className="num">{pct((c.unitPrice - c.unitCost) / c.unitPrice)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div>
                        <h4 className="dv-h4">Invoices</h4>
                        {r.inv.length ? (
                          <ul className="dv-lines">
                            {r.inv.map((i) => (
                              <li key={i.id}>
                                <span>
                                  <RefLink kind="invoice" id={i.id} /> {i.note || "due " + fmtDay(i.due)}
                                </span>
                                <span>
                                  {eur(i.amount)} <Status s={i.status} dot={false} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="dv-note">Nothing invoiced yet.</p>
                        )}
                        <Kv rows={[["Gross profit at quote", eur(r.gp)], ["Spent so far", `${eur(r.p.actualCost)} (${pct(r.burn)} of estimate)`], ["Project", <RefLink key="p" kind="project" id={r.p.id} />]]} />
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Overview() {
  const s = useDV();
  const live = s.opps.filter((o) => o.stage !== "Won" && o.stage !== "Lost");
  const weight: Record<string, number> = { Enquiry: 0.1, Consultation: 0.2, "Design direction": 0.35, Proposal: 0.5, "Commercial approval": 0.7 };
  const weighted = live.reduce((a, o) => a + o.value * (weight[o.stage] || 0), 0);
  const quoted = s.projects.reduce((a, p) => a + p.value, 0);
  const gp = s.projects.reduce((a, p) => a + (p.value - p.cost), 0);
  const outstanding = s.invoices.filter((i) => i.status !== "Paid");
  const overdue = s.invoices.filter((i) => i.status === "Overdue");
  const cap = capacity(s, "res-alt", 1);
  const capNow = capacity(s, "res-alt", 0);
  const byClient = s.clients
    .map((c) => ({ c, v: s.invoices.filter((i) => i.clientId === c.id).reduce((a, i) => a + i.amount, 0) + s.projects.filter((p) => p.clientId === c.id && !s.invoices.some((i) => i.projectId === p.id)).reduce((a, p) => a + p.value, 0) }))
    .filter((x) => x.v > 0)
    .sort((a, b) => b.v - a.v)
    .slice(0, 6);
  const top = byClient[0]?.v || 1;
  return (
    <>
      <PageHead title="Management overview" sub="Where the business stands this week: pipeline, confirmed work, margin, cash and capacity, in one place." />
      <div className="dv-figs">
        <div className="dv-fig">
          <span>Pipeline</span>
          <b>{eur(live.reduce((a, o) => a + o.value, 0))}</b>
          <small>{eur(weighted)} weighted by stage</small>
        </div>
        <div className="dv-fig">
          <span>Projects quoted</span>
          <b>{eur(quoted)}</b>
          <small>{s.projects.length} live projects</small>
        </div>
        <div className="dv-fig">
          <span>Gross profit at quote</span>
          <b>{eur(gp)}</b>
          <small>{pct(gp / quoted)} blended margin</small>
        </div>
        <div className={"dv-fig" + (overdue.length ? " is-warn" : "")}>
          <span>Outstanding invoices</span>
          <b>{eur(outstanding.reduce((a, i) => a + i.amount, 0))}</b>
          <small>
            {overdue.length} overdue, {eur(overdue.reduce((a, i) => a + i.amount, 0))}
          </small>
        </div>
        <div className={"dv-fig" + (cap.over ? " is-bad" : "")}>
          <span>Dublin alterations next week</span>
          <b>{Math.round((cap.committed / cap.available) * 100)}%</b>
          <small>
            {cap.committed} of {cap.available}h · this week {capNow.committed}h
          </small>
        </div>
      </div>
      <div className="dv-two">
        <div className="dv-card">
          <h3>Revenue by client</h3>
          <p>Invoiced this season plus quoted work not yet invoiced (Sage and Zedonk, simulated)</p>
          <ul className="dv-lines">
            {byClient.map((x) => (
              <li key={x.c.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 120px 80px", alignItems: "center" }}>
                <RefLink kind="client" id={x.c.id}>{x.c.name}</RefLink>
                <Meter value={x.v} max={top} label={x.c.name} />
                <span>{eur(x.v)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="dv-card">
          <h3>Pipeline by stage</h3>
          <p>Value at each stage. Proposals under {pct(MARGIN_FLOOR)} margin need Charlie.</p>
          <ul className="dv-lines">
            {["Enquiry", "Consultation", "Design direction", "Proposal", "Commercial approval"].map((st) => {
              const l = live.filter((o) => o.stage === st);
              return (
                <li key={st}>
                  <span>
                    {st} <small style={{ display: "inline" }}>· {l.map((o) => o.property).join(", ") || "none"}</small>
                  </span>
                  <span>{eur(l.reduce((a, o) => a + o.value, 0))}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <Calculator free={[1, 2, 3].reduce((a, w) => a + capacity(s, "res-alt", w).free, 0)} />
    </>
  );
}

/** Illustrative only: a back-of-envelope check, not a forecast. */
function Calculator({ free }: { free: number }) {
  const [wearers, setWearers] = useState(60);
  const [garments, setGarments] = useState(4);
  const [price, setPrice] = useState(82);
  const [margin, setMargin] = useState(42);
  const [hrs, setHrs] = useState(0.6);
  const revenue = wearers * garments * price;
  const gp = revenue * (margin / 100);
  const need = Math.round(wearers * hrs);
  return (
    <section className="dv-section">
      <h4 className="dv-h4">
        Could we take another hotel rollout? <Chip tone="warn">Illustrative</Chip>
      </h4>
      <div className="dv-calc">
        <div style={{ display: "grid", gap: 12 }}>
          <label>
            Wearers <output>{wearers}</output>
            <input type="range" min={20} max={200} step={5} value={wearers} onChange={(e) => setWearers(+e.target.value)} />
          </label>
          <label>
            Garments per wearer <output>{garments}</output>
            <input type="range" min={1} max={8} value={garments} onChange={(e) => setGarments(+e.target.value)} />
          </label>
          <label>
            Average price per garment <output>{eur(price)}</output>
            <input type="range" min={30} max={200} value={price} onChange={(e) => setPrice(+e.target.value)} />
          </label>
          <label>
            Margin <output>{margin}%</output>
            <input type="range" min={25} max={60} value={margin} onChange={(e) => setMargin(+e.target.value)} />
          </label>
          <label>
            Dublin alteration hours per wearer <output>{hrs.toFixed(1)}</output>
            <input type="range" min={0.2} max={2} step={0.1} value={hrs} onChange={(e) => setHrs(+e.target.value)} />
          </label>
        </div>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <Kv rows={[["Revenue", eur(revenue)], ["Gross profit", eur(gp)], ["Alteration hours", need + "h"], ["Free Dublin hours, next three weeks", free + "h"]]} />
          <div className={"dv-alert " + (need <= free ? "is-ok" : "is-warn")}>
            {need <= free
              ? `Fits in the free alteration hours over the next three weeks, with ${free - need}h to spare.`
              : `Needs ${need - free}h more than the next three weeks have free. Spread the fittings or move studio samples.`}
          </div>
          <p className="dv-note">Illustrative arithmetic from the sliders and this demo's capacity plan. Not a forecast and not a quote.</p>
        </div>
      </div>
    </section>
  );
}

function Exceptions({ v }: { v: any }) {
  const s = useDV();
  const inv = s.invoices.filter((i) => i.status === "Overdue" || i.status === "Queried");
  const lowOpps = s.opps.filter((o) => o.stage !== "Won" && o.stage !== "Lost" && o.lines.length && marginOf(o.lines).margin < MARGIN_FLOOR);
  const burn = s.projects.filter((p) => p.cost && p.actualCost / p.cost > 0.85);
  const failed = s.orders.filter((o) => o.zedonk.state === "failed");
  const money = s.approvals.filter((a) => a.status === "Awaiting Charlie" && (a.kind === "Purchase order" || a.kind === "Margin exception" || a.kind === "Commercial sign-off"));
  const total = inv.length + lowOpps.length + burn.length + failed.length + money.length;
  return (
    <>
      <PageHead title="Financial exceptions" sub={`${total} things that need a look: overdue or queried invoices, thin margins, projects burning cost and decisions waiting on money`} />
      <div style={{ marginBottom: 14 }}>
        <AgentTag id="commercial" state={total ? "attention" : "complete"} note="Reads Sage invoices and Zedonk costings (simulated) every morning" />
      </div>
      <div className="dv-cards">
        {money.map((a) => (
          <div key={a.id} className="dv-card">
            <div className="dv-row-gap">
              <Chip tone="warn">{a.kind}</Chip>
              {a.amount && <b style={{ marginLeft: "auto" }}>{eur(a.amount)}</b>}
            </div>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
            <div className="dv-row-gap">
              <Btn size="sm" variant="solid" onClick={() => { decide(a.id, true); toast(`Approved: ${a.title}`); }}>
                Approve
              </Btn>
              <Btn size="sm" variant="ghost" onClick={() => decide(a.id, false)}>
                Decline
              </Btn>
            </div>
          </div>
        ))}
        {inv.map((i) => (
          <div key={i.id} className="dv-card">
            <div className="dv-row-gap">
              <Status s={i.status} />
              <b style={{ marginLeft: "auto" }}>{eur(i.amount)}</b>
            </div>
            <h3>
              <RefLink kind="invoice" id={i.id} /> {clientName(s, i.clientId)}
            </h3>
            <p>
              {i.status === "Overdue" ? `${-inDays(i.due)} days overdue.` : "Queried by the client."} {i.note || ""} Sage ref {i.sage}.
            </p>
          </div>
        ))}
        {lowOpps.map((o) => (
          <div key={o.id} className="dv-card">
            <div className="dv-row-gap">
              <Chip tone="warn">Margin {pct(marginOf(o.lines).margin)}</Chip>
              <b style={{ marginLeft: "auto" }}>{eur(o.value)}</b>
            </div>
            <h3>{o.property} proposal</h3>
            <p>Below the {pct(MARGIN_FLOOR)} floor. {o.marginApproval === "requested" ? "With Charlie." : "Reprice or request approval."}</p>
            <Btn size="sm" onClick={() => v.dv.nav("Sales", "builder", { kind: "opp", id: o.id })}>
              Open proposal
            </Btn>
          </div>
        ))}
        {burn.map((p) => (
          <div key={p.id} className="dv-card">
            <Chip tone={p.actualCost > p.cost ? "bad" : "warn"}>{pct(p.actualCost / p.cost)} of cost spent</Chip>
            <h3>{p.name}</h3>
            <p>
              {eur(p.actualCost)} spent of {eur(p.cost)} estimated, delivery {fmtDay(p.due)}.
            </p>
          </div>
        ))}
        {failed.map((o) => (
          <div key={o.id} className="dv-card">
            <Status s="failed" />
            <h3>
              <RefLink kind="order" id={o.id} /> not in Zedonk
            </h3>
            <p>Invoicing waits until the sales order is in Zedonk. Retry is safe.</p>
          </div>
        ))}
      </div>
      {!total && <p className="dv-note">Nothing needs a look. Every invoice is current and every margin is above the floor.</p>}
    </>
  );
}
