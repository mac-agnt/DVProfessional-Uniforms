import { useState } from "react";
import { Btn, Chip, Empty, PageHead, Seg } from "../../../components/ui";
import {
  available, byId, completeFitting, fmtDay, fmtTime, garment, inDays, inspect, leaverRecovery, noShow, personName, submitBasket, useDV, weekStart,
  type FitResult,
} from "../../../dv/store";
import type { Fitting } from "../../../dv/types";
import { AgentTag, RefLink, Status, toast, useFocus } from "./parts";

/* Fittings & Uniforms: who is being fitted and when, every wearer's sizes and
   entitlement, who owns each garment (DV, the customer, issued, back for
   inspection, damaged) and what each property needs topping up.
   Swan holds the body data; Pulse only ever shows the recommended sizes. */

export default function Fittings({ v }: { v: any }) {
  return (
    <div className="ui-page is-wide dv-page">
      {v.dv.tab === "calendar" && <Calendar />}
      {v.dv.tab === "wearers" && <Wearers v={v} />}
      {v.dv.tab === "register" && <Register />}
      {v.dv.tab === "replenishment" && <Replenishment />}
    </div>
  );
}

/* ── calendar ──────────────────────────────────────────────────────────── */

function Calendar() {
  const s = useDV();
  const [sel, setSel] = useState<string | null>(s.fittings.find((f) => f.status === "Booked" && inDays(f.at) === 0)?.id || null);
  useFocus(["fitting"], (id) => setSel(id));
  const days = [0, 1, 2, 3, 4].map((i) => weekStart(0) + i * 864e5);
  const f = sel ? byId(s.fittings, sel) : undefined;
  const today = s.fittings.filter((x) => inDays(x.at) === 0);
  const alts = s.alterations.filter((a) => a.status !== "Done");
  return (
    <>
      <PageHead
        title="Fitting calendar"
        sub={`${today.length} fittings today · ${today.filter((x) => x.status === "Done").length} done · ${alts.length} alteration${alts.length === 1 ? "" : "s"} open in the Dublin studio`}
        actions={
          <Btn variant="solid" onClick={() => window.open("/fittings/mobile", "_blank")}>
            Open fitter tablet
          </Btn>
        }
      />
      <div className="dv-days">
        {days.map((d) => {
          const list = s.fittings.filter((x) => inDays(x.at) === inDays(d)).sort((a, b) => a.at - b.at);
          return (
            <section key={d} className={"dv-day" + (inDays(d) === 0 ? " is-today" : "")}>
              <header>
                <b>{new Date(d).toLocaleDateString("en-IE", { weekday: "short", day: "numeric" })}</b>
                <span>{list.length || ""}</span>
              </header>
              {list.map((x) => (
                <button key={x.id} type="button" className={"dv-slot" + (x.status === "Done" ? " is-done" : x.status === "No show" ? " is-noshow" : "")} onClick={() => setSel(x.id)} aria-pressed={x.id === sel}>
                  <b>
                    {fmtTime(x.at)} {byId(s.employees, x.employeeId)?.name}
                  </b>
                  <span>
                    {byId(s.properties, x.propertyId)?.name} · {x.status}
                  </span>
                </button>
              ))}
            </section>
          );
        })}
      </div>
      {f && <FittingPanel key={f.id} f={f} />}
      <h4 className="dv-h4 dv-section">Alterations in the Dublin studio</h4>
      {alts.length ? (
        <table className="dv-table">
          <thead>
            <tr>
              <th>Wearer</th>
              <th>Garment</th>
              <th>Note</th>
              <th className="num">Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {alts.map((a) => (
              <tr key={a.id}>
                <td>{byId(s.employees, a.employeeId)?.name}</td>
                <td>{garment(s, a.garmentId).name}</td>
                <td>{a.note}</td>
                <td className="num">{a.hours}</td>
                <td>
                  <Chip tone={a.status === "Open" ? "warn" : "info"}>{a.status}</Chip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="dv-note">No open alterations.</p>
      )}
    </>
  );
}

function FittingPanel({ f }: { f: Fitting }) {
  const s = useDV();
  const e = byId(s.employees, f.employeeId)!;
  const [res, setRes] = useState<FitResult[]>(() => f.garments.map((g) => ({ garmentId: g.garmentId, size: g.size, outcome: "Fits" })));
  const set = (i: number, patch: Partial<FitResult>) => setRes((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="dv-ws-wrap">
      <div className="dv-detail-head">
        <div>
          <h3>
            {e.name}, {fmtTime(f.at)}
          </h3>
          <p>
            {f.place} · fitter {personName(s, f.fitter)} · {byId(s.roles, e.roleId)?.name}
          </p>
        </div>
        <Status s={f.status} />
      </div>
      {f.status === "Booked" ? (
        <>
          <table className="dv-table">
            <thead>
              <tr>
                <th>Garment</th>
                <th>Size</th>
                <th>Outcome</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {res.map((r, i) => {
                const g = garment(s, r.garmentId);
                return (
                  <tr key={r.garmentId}>
                    <td>{g.name}</td>
                    <td>
                      {r.outcome === "Swap size" ? (
                        <select className="dv-select" value={r.newSize || r.size} onChange={(ev) => set(i, { newSize: ev.target.value })}>
                          {g.sizes.map((z) => (
                            <option key={z}>{z}</option>
                          ))}
                        </select>
                      ) : (
                        r.size
                      )}
                    </td>
                    <td>
                      <select className="dv-select" value={r.outcome} onChange={(ev) => set(i, { outcome: ev.target.value as FitResult["outcome"] })}>
                        <option>Fits</option>
                        <option>Alter</option>
                        <option>Swap size</option>
                      </select>
                    </td>
                    <td>{r.outcome === "Alter" ? <input className="dv-input" placeholder="Sleeves up 1.5 cm" value={r.note || ""} onChange={(ev) => set(i, { note: ev.target.value })} /> : ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="dv-order-actions">
            <Btn variant="solid" onClick={() => { completeFitting(f.id, res); toast(`${e.name} fitted. Garments issued, alterations sent to the studio.`); }}>
              Complete fitting
            </Btn>
            <Btn variant="ghost" onClick={() => noShow(f.id)}>
              Mark no show
            </Btn>
          </div>
        </>
      ) : (
        <p className="dv-p">{f.notes || (f.status === "No show" ? "Did not attend. Ruth has a task to rebook." : "")}</p>
      )}
    </div>
  );
}

/* ── wearers ───────────────────────────────────────────────────────────── */

function Wearers({ v }: { v: any }) {
  const s = useDV();
  const props = s.properties.filter((p) => s.employees.some((e) => e.propertyId === p.id));
  const [prop, setProp] = useState(props[0]?.id || "");
  useFocus(["employee"], (id) => {
    const e = byId(s.employees, id);
    if (e) setProp(e.propertyId);
  });
  const list = s.employees.filter((e) => e.propertyId === prop);
  return (
    <>
      <PageHead title="Wearers" sub={`${s.employees.length} staff across ${props.length} properties · sizes come from Swan recommendations, fittings and manual corrections`}>
        <Seg label="Property" size="sm" value={prop} onPick={setProp} items={props.map((p) => ({ id: p.id, label: p.name.replace(/^The /, ""), count: s.employees.filter((e) => e.propertyId === p.id).length }))} />
      </PageHead>
      <p className="dv-private">Body measurements and scans stay in Swan. Pulse shows recommended and confirmed sizes only.</p>
      <table className="dv-table is-rows dv-section" style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th>Wearer</th>
            <th>Department and role</th>
            <th>Status</th>
            <th>Swan</th>
            <th>Sizes</th>
            <th>Entitlement</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {list.map((e) => {
            const role = byId(s.roles, e.roleId);
            const issued = (gid: string) => s.allocations.filter((a) => a.employeeId === e.id && a.garmentId === gid && a.status === "Issued").reduce((x, a) => x + a.qty, 0);
            const ent = role?.entitlement || [];
            const have = ent.reduce((x, en) => x + Math.min(en.qty, issued(en.garmentId)), 0);
            const want = ent.reduce((x, en) => x + en.qty, 0);
            const sizes = Object.entries({ ...e.swan.sizes, ...e.sizes });
            return (
              <tr key={e.id}>
                <td>
                  <RefLink kind="employee" id={e.id}>{e.name}</RefLink>
                  <small>Starts {fmtDay(e.start)}</small>
                </td>
                <td>
                  {s.departments.find((d) => d.id === e.departmentId)?.name}
                  <small>{role?.name}</small>
                </td>
                <td>
                  <Status s={e.status} />
                </td>
                <td>
                  {e.swan.status}
                  {e.manualSize && <small>Manual sizing</small>}
                </td>
                <td>
                  <div className="dv-sizes">
                    {sizes.map(([k, z]) => (
                      <span key={k}>
                        {k} {z}
                      </span>
                    ))}
                  </div>
                </td>
                <td>{want ? `${have} of ${want} issued` : "None set"}</td>
                <td className="num">
                  {e.status === "Leaving" && (
                    <Btn size="sm" onClick={() => { leaverRecovery(e.id, "Ciara Doyle"); toast(`Return requested for ${e.name}'s garments`); }}>
                      Recover garments
                    </Btn>
                  )}
                  {e.status === "Invited" && (
                    <Btn size="sm" onClick={() => window.open("/portal/me", "_blank")}>
                      Open starter view
                    </Btn>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="dv-note">The Uniform Management Agent prepares starter packs from the entitlement and the property's stockroom. The property's manager approves in the portal.</p>
      <div style={{ marginTop: 12 }}>
        <AgentTag id="uniforms" state="idle" note="Darragh Kenny starts at Loughmere next Monday" />
        <button type="button" className="dv-link" onClick={() => v.dv.nav("Desk", "requests")}>
          Portal requests
        </button>
      </div>
    </>
  );
}

/* ── register ──────────────────────────────────────────────────────────── */

function Register() {
  const s = useDV();
  const [owner, setOwner] = useState("All");
  useFocus(["stock"], () => setOwner("All"));
  const dv = s.stock.filter((x) => x.owner === "DV");
  const cust = s.stock.filter((x) => x.owner === "Customer");
  const issued = s.allocations.filter((a) => a.status === "Issued").reduce((x, a) => x + a.qty, 0);
  const insp = s.stock.reduce((x, a) => x + a.inspection, 0);
  const dmg = s.stock.reduce((x, a) => x + a.damaged, 0);
  const list = s.stock.filter((x) => owner === "All" || (owner === "Inspection" ? x.inspection > 0 || x.damaged > 0 : x.owner === owner));
  return (
    <>
      <PageHead title="Uniform register" sub="Every garment by who owns it and where it is. Ballymount stock is DV's; property stockrooms are the customer's.">
        <Seg label="Owner" size="sm" value={owner} onPick={setOwner} items={[{ id: "All", label: "All" }, { id: "DV", label: "DV stock" }, { id: "Customer", label: "Customer stock" }, { id: "Inspection", label: "Returned" }]} />
      </PageHead>
      <div className="dv-owner">
        <div className="dv-fig">
          <span>DV-owned, Ballymount</span>
          <b>{dv.reduce((x, a) => x + a.onHand, 0)}</b>
          <small>{dv.reduce((x, a) => x + a.reserved, 0)} reserved for orders</small>
        </div>
        <div className="dv-fig">
          <span>Customer-owned, on site</span>
          <b>{cust.reduce((x, a) => x + a.onHand, 0)}</b>
          <small>{cust.reduce((x, a) => x + a.reserved, 0)} reserved for starters</small>
        </div>
        <div className="dv-fig">
          <span>Issued to wearers</span>
          <b>{issued}</b>
          <small>{s.employees.filter((e) => e.status === "Active").length} active wearers</small>
        </div>
        <div className={"dv-fig" + (insp ? " is-warn" : "")}>
          <span>Returned, awaiting inspection</span>
          <b>{insp}</b>
          <small>Checked before going back into stock</small>
        </div>
        <div className={"dv-fig" + (dmg ? " is-bad" : "")}>
          <span>Damaged</span>
          <b>{dmg}</b>
          <small>Written off or repaired</small>
        </div>
      </div>
      <table className="dv-table">
        <thead>
          <tr>
            <th>Garment</th>
            <th>Owner and place</th>
            <th>Size</th>
            <th className="num">On hand</th>
            <th className="num">Reserved</th>
            <th className="num">Available</th>
            <th className="num">Returned</th>
            <th className="num">Damaged</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {list.map((x) => (
            <tr key={x.id}>
              <td>
                <RefLink kind="stock" id={x.id}>{garment(s, x.garmentId).name}</RefLink>
                <small>{x.colour}</small>
              </td>
              <td>
                {x.owner === "DV" ? "DV, Ballymount" : byId(s.properties, x.propertyId)?.name}
                {x.zedonk && <small className="dv-mono">{x.zedonk}</small>}
              </td>
              <td>{x.size}</td>
              <td className="num">{x.onHand}</td>
              <td className="num">{x.reserved}</td>
              <td className={"num" + (available(x) <= 0 ? " is-bad" : "")}>{available(x)}</td>
              <td className="num">{x.inspection}</td>
              <td className="num">{x.damaged}</td>
              <td className="num">
                {x.inspection > 0 && (
                  <div className="dv-row-gap" style={{ justifyContent: "flex-end" }}>
                    <Btn size="sm" onClick={() => inspect(x.id, true, "Sinéad Brennan")}>Passed</Btn>
                    <Btn size="sm" variant="ghost" onClick={() => inspect(x.id, false, "Sinéad Brennan")}>Damaged</Btn>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!list.length && <Empty title="Nothing here" sub="No garments match this view." />}
    </>
  );
}

/* ── replenishment ─────────────────────────────────────────────────────── */

function Replenishment() {
  const s = useDV();
  const low = s.stock.filter((x) => x.owner === "Customer" && available(x) <= 1);
  const reqs = s.requests.slice().sort((a, b) => (a.status === "Awaiting approval" ? -1 : 0) - (b.status === "Awaiting approval" ? -1 : 0) || b.raisedAt - a.raisedAt);
  return (
    <>
      <PageHead title="Replenishment" sub={`${low.length} stockroom lines at one or none · ${s.requests.filter((r) => r.status === "Awaiting approval").length} portal requests waiting on property managers`} />
      <h4 className="dv-h4">Running low in property stockrooms</h4>
      {low.length ? (
        <div className="dv-cards">
          {low.map((x) => {
            const p = byId(s.properties, x.propertyId)!;
            const pending = s.requests.some((r) => r.status === "Awaiting approval" && r.kind === "Replenishment" && r.propertyId === p.id && r.lines.some((l) => l.garmentId === x.garmentId && l.size === x.size));
            return (
              <div key={x.id} className="dv-card">
                <h3>
                  {garment(s, x.garmentId).name}, {x.size}
                </h3>
                <p>
                  {p.name} · {x.onHand} on hand, {x.reserved} reserved, {available(x)} free
                </p>
                {pending ? (
                  <Chip tone="info">Suggested, with {p.name.replace(/^The /, "")} for approval</Chip>
                ) : (
                  <Btn
                    size="sm"
                    onClick={() => {
                      const id = submitBasket(p.id, [{ garmentId: x.garmentId, size: x.size, qty: 3 }], "Uniform Management Agent", "Replenishment");
                      toast(`${id} suggested to ${p.name}. Their manager approves it in the portal.`);
                    }}
                  >
                    Suggest 3 to {p.name.replace(/^The /, "")}
                  </Btn>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="dv-note">Every stockroom line has at least two free.</p>
      )}
      <h4 className="dv-h4 dv-section">Portal requests</h4>
      <table className="dv-table">
        <thead>
          <tr>
            <th>Request</th>
            <th>Property</th>
            <th>Kind</th>
            <th>Lines</th>
            <th>Raised</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {reqs.map((r) => (
            <tr key={r.id}>
              <td>
                <RefLink kind="request" id={r.id} />
                {r.employeeId && <small>{byId(s.employees, r.employeeId)?.name}</small>}
              </td>
              <td>{byId(s.properties, r.propertyId)?.name}</td>
              <td>{r.kind}</td>
              <td>
                {r.lines.map((l) => `${l.qty} × ${garment(s, l.garmentId).name.split(" ").slice(-1)[0]} ${l.size}${l.fromStockId ? " (stockroom)" : ""}`).join(", ")}
              </td>
              <td>
                {fmtDay(r.raisedAt)}
                <small>{r.raisedBy}</small>
              </td>
              <td>
                <Status s={r.status} />
                {r.orderId && <small>Order <RefLink kind="order" id={r.orderId} /></small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
