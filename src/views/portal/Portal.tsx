import { useMemo, useState } from "react";
import { Btn, Chip, Empty, Seg } from "../../components/ui";
import {
  adjustStock, approveRequest, available, byId, deliverOrder, eur, fmtDay, garment, issueFromStock, leaverRecovery, orderTotal, planFromStock, rejectRequest,
  releaseStock, reserveStock, stockReturn, submitBasket, useDV, type Selection,
} from "../../dv/store";
import type { DVState, PortalRequest } from "../../dv/types";
import { Img, Status, toast, Toasts } from "../pages/dv/parts";
import { PortalBrand } from "./Brand";
import "../../styles/portal.css";

/* The customer portal, as Loughmere House sees it. Same dataset as the
   internal workspace: an approval here reserves stockroom garments and raises
   the rest as a DV order that lands in Client Desk. Frontend only. */

const PROPERTY = "pr-loughmere";
const ME = { name: "Declan Moore", role: "Front Office Manager" };
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "staff", label: "Staff" },
  { id: "catalogue", label: "Catalogue" },
  { id: "stockroom", label: "Stockroom" },
  { id: "orders", label: "Orders" },
  { id: "approvals", label: "Approvals" },
];

export default function Portal() {
  const s = useDV();
  const [tab, setTab] = useState(() => (location.hash.slice(1) && TABS.some((t) => t.id === location.hash.slice(1)) ? location.hash.slice(1) : "overview"));
  const pick = (id: string) => {
    setTab(id);
    history.replaceState(null, "", "#" + id);
    document.querySelector(".pt-root")?.scrollTo(0, 0);
  };
  const p = byId(s.properties, PROPERTY)!;
  const waiting = s.requests.filter((r) => r.propertyId === PROPERTY && r.status === "Awaiting approval").length;
  return (
    <div data-theme="light" className="pt-root">
      <header className="pt-top">
        <PortalBrand />
        <div className="pt-who">
          <b>{p.name}</b>
          <span>
            {ME.name}, {ME.role}
          </span>
        </div>
      </header>
      <nav className="pt-tabs">
        <Seg label="Portal sections" value={tab} onPick={pick} items={TABS.map((t) => ({ ...t, count: t.id === "approvals" && waiting ? waiting : undefined }))} />
      </nav>
      <main className="pt-main">
        {tab === "overview" && <Overview go={pick} />}
        {tab === "staff" && <Staff />}
        {tab === "catalogue" && <Catalogue go={pick} />}
        {tab === "stockroom" && <Stockroom />}
        {tab === "orders" && <Orders />}
        {tab === "approvals" && <Approvals />}
      </main>
      <footer className="pt-foot">DVProfessional Uniforms · Fashion City, Ballymount, Dublin 24 · Demo portal, simulated data</footer>
      <Toasts />
    </div>
  );
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const staffOf = (s: DVState) => s.employees.filter((e) => e.propertyId === PROPERTY);
const stockOf = (s: DVState) => s.stock.filter((x) => x.owner === "Customer" && x.propertyId === PROPERTY);

/* ── overview ──────────────────────────────────────────────────────────── */

function Overview({ go }: { go: (t: string) => void }) {
  const s = useDV();
  const staff = staffOf(s);
  const stock = stockOf(s);
  const reqs = s.requests.filter((r) => r.propertyId === PROPERTY);
  const orders = s.orders.filter((o) => o.propertyId === PROPERTY && o.status !== "Delivered");
  const toHand = reqs.filter((r) => (r.status === "Approved" || r.status === "Ordered") && r.lines.some((l) => l.fromStockId) && !s.allocations.some((a) => a.ref === r.id));
  return (
    <>
      <section className="pt-hero">
        <div>
          <h1>Loughmere House uniforms</h1>
          <p>Staff, sizes and garments in one place. Check the stockroom before you buy, approve requests and track what DVProfessional is making for you.</p>
        </div>
        <Img k="couple" alt="Loughmere front of house uniform" className="pt-hero-img" />
      </section>
      <div className="pt-figs">
        <button type="button" className="pt-fig" onClick={() => go("staff")}>
          <span>Wearers</span>
          <b>{staff.filter((e) => e.status !== "Left").length}</b>
          <small>{staff.filter((e) => e.status === "Invited" || e.status === "Choosing" || e.status === "Awaiting approval").length} starting soon</small>
        </button>
        <button type="button" className="pt-fig" onClick={() => go("stockroom")}>
          <span>In your stockroom</span>
          <b>{stock.reduce((a, x) => a + available(x), 0)}</b>
          <small>{stock.reduce((a, x) => a + x.reserved, 0)} reserved · {stock.reduce((a, x) => a + x.inspection, 0)} to inspect</small>
        </button>
        <button type="button" className="pt-fig" onClick={() => go("approvals")}>
          <span>Waiting for you</span>
          <b>{reqs.filter((r) => r.status === "Awaiting approval").length}</b>
          <small>Requests to approve</small>
        </button>
        <button type="button" className="pt-fig" onClick={() => go("orders")}>
          <span>On the way from DV</span>
          <b>{orders.length}</b>
          <small>{plural(orders.reduce((a, o) => a + o.lines.reduce((x, l) => x + l.qty, 0), 0), "garment")}</small>
        </button>
      </div>
      <div className="pt-two">
        <section className="pt-card">
          <h2>Needs your approval</h2>
          {reqs.filter((r) => r.status === "Awaiting approval").map((r) => (
            <RequestRow key={r.id} r={r} />
          ))}
          {!reqs.some((r) => r.status === "Awaiting approval") && <p className="pt-muted">Nothing waiting. New starters and replenishment requests appear here.</p>}
        </section>
        <section className="pt-card">
          <h2>Ready to hand out</h2>
          {toHand.length ? (
            toHand.map((r) => <HandOut key={r.id} r={r} />)
          ) : (
            <p className="pt-muted">Nothing reserved for collection right now.</p>
          )}
        </section>
      </div>
    </>
  );
}

function RequestRow({ r }: { r: PortalRequest }) {
  const s = useDV();
  const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
  const fromStock = r.lines.filter((l) => l.fromStockId);
  const buy = r.lines.filter((l) => !l.fromStockId);
  const agr = s.agreements.find((a) => a.clientId === "c-loughmere");
  const cost = buy.reduce((a, l) => a + l.qty * (agr?.lines.find((x) => x.garmentId === l.garmentId)?.price ?? garment(s, l.garmentId).price), 0);
  return (
    <article className="pt-req">
      <header>
        <b>
          {r.kind}
          {e ? `, ${e.name}` : ""}
        </b>
        <span className="pt-mono">{r.id}</span>
      </header>
      <ul>
        {r.lines.map((l, i) => (
          <li key={i}>
            <span>
              {l.qty} × {garment(s, l.garmentId).name}, {l.size}
            </span>
            <Chip tone={l.fromStockId ? "ok" : "neutral"}>{l.fromStockId ? "From your stockroom" : "Order from DV"}</Chip>
          </li>
        ))}
      </ul>
      <p className="pt-muted">
        {fromStock.length ? `${fromStock.reduce((a, l) => a + l.qty, 0)} from the stockroom, ` : ""}
        {buy.length ? `${buy.reduce((a, l) => a + l.qty, 0)} to order at ${eur(cost)} ex VAT under your agreement.` : "nothing to buy."} {r.note || ""}
      </p>
      {r.status === "Awaiting approval" ? (
        <div className="pt-actions">
          <Btn
            variant="solid"
            onClick={() => {
              const order = approveRequest(r.id, ME.name);
              toast(order ? `Approved. ${fromStock.length ? "Stockroom garments reserved and " : ""}${order} sent to DVProfessional.` : "Approved. Stockroom garments reserved.");
            }}
          >
            Approve
          </Btn>
          <Btn variant="ghost" onClick={() => rejectRequest(r.id, ME.name)}>
            Decline
          </Btn>
        </div>
      ) : (
        <Status s={r.status} />
      )}
    </article>
  );
}

function HandOut({ r }: { r: PortalRequest }) {
  const s = useDV();
  const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
  return (
    <article className="pt-req">
      <header>
        <b>{e?.name || r.id}</b>
        <span className="pt-mono">{r.id}</span>
      </header>
      <ul>
        {r.lines
          .filter((l) => l.fromStockId)
          .map((l, i) => (
            <li key={i}>
              <span>
                {l.qty} × {garment(s, l.garmentId).name}, {l.size}
              </span>
              <Chip tone="ok">Reserved</Chip>
            </li>
          ))}
      </ul>
      <div className="pt-actions">
        <Btn
          onClick={() => {
            issueFromStock(r.id, ME.name);
            toast(`Handed to ${e?.name || "the wearer"}. Stockroom and register updated.`);
          }}
        >
          Mark as handed out
        </Btn>
      </div>
    </article>
  );
}

/* ── staff ─────────────────────────────────────────────────────────────── */

function Staff() {
  const s = useDV();
  const staff = staffOf(s);
  return (
    <section className="pt-card">
      <h2>Staff and entitlements</h2>
      <p className="pt-muted">Sizes come from Swan or from the fitter. Body measurements stay with Swan and are never shown here.</p>
      <div className="pt-table-wrap">
        <table className="dv-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
              <th>Sizes</th>
              <th>Issued</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {staff.map((e) => {
              const role = byId(s.roles, e.roleId);
              const want = role?.entitlement.reduce((a, x) => a + x.qty, 0) || 0;
              const have = s.allocations.filter((a) => a.employeeId === e.id && a.status === "Issued").reduce((a, x) => a + x.qty, 0);
              return (
                <tr key={e.id}>
                  <td>
                    <b>{e.name}</b>
                    <small>{role?.name}</small>
                  </td>
                  <td>{s.departments.find((d) => d.id === e.departmentId)?.name}</td>
                  <td>
                    <Status s={e.status} />
                  </td>
                  <td>{Object.entries({ ...e.swan.sizes, ...e.sizes }).map(([k, z]) => `${k} ${z}`).join(", ") || "Waiting on Swan"}</td>
                  <td>{want ? `${Math.min(have, want)} of ${want}` : "None"}</td>
                  <td className="num">
                    {(e.status === "Invited" || e.status === "Choosing") && (
                      <a className="dv-link" href="/portal/me" target="_blank" rel="noopener">
                        Open {e.name.split(" ")[0]}'s starter link
                      </a>
                    )}
                    {e.status === "Leaving" && (
                      <Btn size="sm" onClick={() => { leaverRecovery(e.id, ME.name); toast(`${e.name}'s garments are back in the stockroom, awaiting inspection`); }}>
                        Garments returned
                      </Btn>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ── catalogue and basket ──────────────────────────────────────────────── */

function Catalogue({ go }: { go: (t: string) => void }) {
  const s = useDV();
  const agr = s.agreements.find((a) => a.clientId === "c-loughmere");
  const items = s.garments.filter((g) => g.clientId === "c-loughmere" || ["FIN-WST", "MAE-DRS", "ORL-SHT"].includes(g.id));
  const [size, setSize] = useState<Record<string, string>>({});
  const [basket, setBasket] = useState<Selection[]>([]);
  const plan = useMemo(() => planFromStock(s, PROPERTY, basket), [s, basket]);
  const priceOf = (gid: string) => agr?.lines.find((x) => x.garmentId === gid)?.price ?? garment(s, gid).price;
  const buy = plan.filter((l) => !l.fromStockId);
  const add = (gid: string) => {
    const z = size[gid] || garment(s, gid).sizes[0];
    setBasket((b) => {
      const ex = b.find((x) => x.garmentId === gid && x.size === z);
      return ex ? b.map((x) => (x === ex ? { ...x, qty: x.qty + 1 } : x)) : [...b, { garmentId: gid, size: z, qty: 1 }];
    });
  };
  return (
    <div className="pt-cat">
      <section>
        <h2 className="pt-h2">Your catalogue</h2>
        <p className="pt-muted">Prices under {agr?.name || "your agreement"}. Before anything is ordered, Pulse checks your own stockroom first.</p>
        <div className="pt-grid">
          {items.map((g) => {
            const z = size[g.id] || g.sizes[0];
            const st = stockOf(s).find((x) => x.garmentId === g.id && x.size === z);
            return (
              <article key={g.id} className="pt-item">
                <Img k={g.image} alt={g.name} className="pt-item-img" />
                <div>
                  <b>{g.name}</b>
                  <span>
                    {g.colours[0]} · {eur(priceOf(g.id))}
                  </span>
                  <select className="dv-select" value={z} aria-label={`Size for ${g.name}`} onChange={(e) => setSize({ ...size, [g.id]: e.target.value })}>
                    {g.sizes.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                  <small className={st && available(st) > 0 ? "is-ok" : undefined}>{st && available(st) > 0 ? `${available(st)} in your stockroom in ${z}` : `None in your stockroom in ${z}`}</small>
                  <Btn size="sm" onClick={() => add(g.id)}>
                    Add
                  </Btn>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <aside className="pt-basket">
        <h2 className="pt-h2">Basket</h2>
        {basket.length ? (
          <>
            <ul>
              {plan.map((l, i) => (
                <li key={i}>
                  <span>
                    {l.qty} × {garment(s, l.garmentId).name}, {l.size}
                  </span>
                  <Chip tone={l.fromStockId ? "ok" : "neutral"}>{l.fromStockId ? "Use stockroom" : eur(l.qty * priceOf(l.garmentId))}</Chip>
                </li>
              ))}
            </ul>
            {plan.some((l) => l.fromStockId) && <p className="pt-note">Some of this is already in your stockroom. It is reserved instead of bought.</p>}
            <p>
              To order: <b>{eur(buy.reduce((a, l) => a + l.qty * priceOf(l.garmentId), 0))}</b> ex VAT
            </p>
            <div className="pt-actions">
              <Btn
                variant="solid"
                onClick={() => {
                  const id = submitBasket(PROPERTY, basket, ME.name);
                  setBasket([]);
                  toast(`${id} raised. Approve it to send it to DVProfessional.`);
                  go("approvals");
                }}
              >
                Raise request
              </Btn>
              <Btn variant="ghost" onClick={() => setBasket([])}>
                Clear
              </Btn>
            </div>
          </>
        ) : (
          <p className="pt-muted">Pick a size and add garments. Stockroom stock is used first.</p>
        )}
      </aside>
    </div>
  );
}

/* ── stockroom ─────────────────────────────────────────────────────────── */

function Stockroom() {
  const s = useDV();
  const stock = stockOf(s);
  const moves = s.moves.filter((m) => stock.some((x) => x.id === m.stockId)).slice(0, 8);
  return (
    <>
      <section className="pt-card">
        <h2>Stockroom</h2>
        <p className="pt-muted">Your own garments, held at Loughmere House. Reserve for a starter, hand out, take back, count and top up.</p>
        <div className="pt-table-wrap">
          <table className="dv-table">
            <thead>
              <tr>
                <th>Garment</th>
                <th>Size</th>
                <th className="num">On hand</th>
                <th className="num">Reserved</th>
                <th className="num">Free</th>
                <th className="num">To inspect</th>
                <th className="num">Damaged</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {stock.map((x) => (
                <tr key={x.id}>
                  <td>
                    <b>{garment(s, x.garmentId).name}</b>
                    <small>{x.colour}</small>
                  </td>
                  <td>{x.size}</td>
                  <td className="num">{x.onHand}</td>
                  <td className="num">{x.reserved}</td>
                  <td className={"num" + (available(x) <= 0 ? " is-bad" : "")}>{available(x)}</td>
                  <td className="num">{x.inspection}</td>
                  <td className="num">{x.damaged}</td>
                  <td className="num">
                    <div className="pt-row-actions">
                      <Btn size="sm" variant="ghost" disabled={available(x) < 1} onClick={() => reserveStock(x.id, ME.name)}>
                        Reserve
                      </Btn>
                      <Btn size="sm" variant="ghost" disabled={x.reserved < 1} onClick={() => releaseStock(x.id, ME.name)}>
                        Release
                      </Btn>
                      <Btn size="sm" variant="ghost" onClick={() => { stockReturn(x.id, 1, ME.name); toast("Return logged. It waits for inspection before going back on the shelf."); }}>
                        Return
                      </Btn>
                      <Btn size="sm" variant="ghost" onClick={() => adjustStock(x.id, 1, ME.name, "Count adjusted up")}>
                        +1
                      </Btn>
                      <Btn size="sm" variant="ghost" disabled={x.onHand - 1 < x.reserved} onClick={() => adjustStock(x.id, -1, ME.name, "Count adjusted down")}>
                        −1
                      </Btn>
                      {available(x) <= 1 && (
                        <Btn size="sm" onClick={() => { const id = submitBasket(PROPERTY, [{ garmentId: x.garmentId, size: x.size, qty: 3 }], ME.name, "Replenishment"); toast(`${id} raised to top up. Approve it to send.`); }}>
                          Top up
                        </Btn>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="pt-card">
        <h2>Recent movements</h2>
        <ul className="pt-moves">
          {moves.map((m) => {
            const x = byId(s.stock, m.stockId)!;
            return (
              <li key={m.id}>
                <span>{fmtDay(m.at)}</span>
                <span>
                  {m.kind} {Math.abs(m.qty)} × {garment(s, x.garmentId).name}, {x.size}. {m.note}
                </span>
                <span>{m.who}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/* ── orders ────────────────────────────────────────────────────────────── */

const STEPS = ["Approved", "Picking", "Dispatched", "Delivered"];
function Orders() {
  const s = useDV();
  const orders = s.orders.filter((o) => o.propertyId === PROPERTY);
  if (!orders.length) return <Empty title="No orders yet" sub="Approved requests become orders with DVProfessional." />;
  return (
    <div className="pt-orders">
      {orders.map((o) => {
        const step = Math.max(0, STEPS.indexOf(o.status === "In production" ? "Picking" : o.status));
        return (
          <section key={o.id} className="pt-card">
            <header className="pt-order-head">
              <div>
                <h2>{o.id}</h2>
                <span className="pt-muted">
                  Raised {fmtDay(o.createdAt)}
                  {o.requestId ? ` from ${o.requestId}` : ""} · {eur(orderTotal(o))} ex VAT
                </span>
              </div>
              <Status s={o.status} />
            </header>
            <ol className="pt-steps" aria-label="Order progress">
              {STEPS.map((x, i) => (
                <li key={x} className={i <= step ? "is-done" : undefined}>
                  {x}
                </li>
              ))}
            </ol>
            <ul className="pt-lines">
              {o.lines.map((l) => (
                <li key={l.id}>
                  <span>
                    {l.qty} × {garment(s, l.garmentId).name}, {l.size}
                  </span>
                  <span>{l.customisation !== "None" ? l.customisation : ""}</span>
                </li>
              ))}
            </ul>
            {o.status === "Dispatched" && (
              <Btn onClick={() => { deliverOrder(o.id, ME.name); toast(`${o.id} received. Garments recorded against the wearer.`); }}>
                Confirm received
              </Btn>
            )}
          </section>
        );
      })}
    </div>
  );
}

/* ── approvals and collections ─────────────────────────────────────────── */

function Approvals() {
  const s = useDV();
  const [view, setView] = useState("waiting");
  const reqs = s.requests.filter((r) => r.propertyId === PROPERTY && (view === "waiting" ? r.status === "Awaiting approval" : r.status !== "Awaiting approval"));
  const toHand = s.requests.filter((r) => r.propertyId === PROPERTY && (r.status === "Approved" || r.status === "Ordered") && r.lines.some((l) => l.fromStockId) && !s.allocations.some((a) => a.ref === r.id));
  return (
    <>
      <div className="pt-row">
        <h2 className="pt-h2">Approvals and collections</h2>
        <Seg label="Show" size="sm" value={view} onPick={setView} items={[{ id: "waiting", label: "Waiting" }, { id: "done", label: "Decided" }]} />
      </div>
      <div className="pt-two">
        <section className="pt-card">
          <h2>{view === "waiting" ? "Waiting for you" : "Decided"}</h2>
          {reqs.length ? reqs.map((r) => <RequestRow key={r.id} r={r} />) : <p className="pt-muted">{view === "waiting" ? "Nothing to approve." : "Nothing decided yet."}</p>}
        </section>
        <section className="pt-card">
          <h2>Ready to hand out</h2>
          {toHand.length ? toHand.map((r) => <HandOut key={r.id} r={r} />) : <p className="pt-muted">Nothing reserved for collection.</p>}
        </section>
      </div>
    </>
  );
}
