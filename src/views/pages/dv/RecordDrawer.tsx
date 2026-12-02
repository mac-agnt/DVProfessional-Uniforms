import type { ReactNode } from "react";
import { Btn, Chip, Drawer } from "../../../components/ui";
import {
  available, byId, clientName, decide, eur, fmtDay, fmtTime, fmtWhen, garment, marginOf, orderTotal, pct, personName, toggleTask, useDV,
} from "../../../dv/store";
import type { DVState, RefKind } from "../../../dv/types";
import OrderPanel from "./OrderPanel";
import { Img, Kv, RefLink, Status, toast, Trail, useDrawer } from "./parts";

/* One drawer for every DVProfessional record. Whatever page you are on, a
   linked id opens here with its key facts, its next action and a way into
   the module that owns it. */

type Nav = (page: string, tab?: string, sel?: { kind: RefKind; id: string }) => void;
const HOME: Partial<Record<RefKind, [string, string, string]>> = {
  comm: ["Desk", "inbox", "Open in Client Desk"],
  order: ["Desk", "orders", "Open in Client Desk"],
  request: ["Desk", "requests", "Open in Client Desk"],
  opp: ["Sales", "builder", "Open the proposal"],
  project: ["Projects", "active", "Open the project"],
  version: ["Projects", "studio", "Open in Design Studio"],
  batch: ["Production", "board", "Open the production board"],
  employee: ["Fittings", "wearers", "Open in Wearers"],
  fitting: ["Fittings", "calendar", "Open the fitting calendar"],
  stock: ["Fittings", "register", "Open the uniform register"],
  invoice: ["Commercial", "projects", "Open in Commercial"],
};

export default function RecordDrawer({ v }: { v: any }) {
  const s = useDV();
  const [ref, setRef] = useDrawer();
  const close = () => setRef(null);
  const nav: Nav = (p, t, sel) => {
    close();
    v.dv?.nav ? v.dv.nav(p, t, sel) : v.go?.(p);
  };
  const body = ref ? render(s, ref.kind, ref.id, nav) : null;
  const home = ref ? HOME[ref.kind] : undefined;
  return (
    <Drawer
      open={!!ref && !!body}
      onClose={close}
      title={body?.title || ""}
      sub={body?.sub}
      width={ref?.kind === "order" ? 640 : 520}
      actions={home && ref ? <Btn size="sm" onClick={() => nav(home[0], home[1], { kind: ref.kind, id: ref.id })}>{home[2]}</Btn> : undefined}
    >
      <div className="dv-drawer dv-page">{body?.node}</div>
    </Drawer>
  );
}

function render(s: DVState, kind: RefKind, id: string, nav: Nav): { title: string; sub?: string; node: ReactNode } | null {
  switch (kind) {
    case "order": {
      const o = byId(s.orders, id);
      if (!o) return null;
      return { title: o.id, sub: `${clientName(s, o.clientId)} · ${eur(orderTotal(o))} ex VAT`, node: <OrderPanel id={o.id} compact /> };
    }
    case "comm": {
      const c = byId(s.comms, id);
      if (!c) return null;
      return {
        title: c.subject,
        sub: `${c.fromName} · ${fmtWhen(c.receivedAt)} · ${c.channel}`,
        node: (
          <>
            <div className="dv-row-gap is-wrap">
              <Status s={c.status} />
              <Chip>{c.category}</Chip>
              {c.assignee && <span>with {personName(s, c.assignee)}</span>}
            </div>
            <pre className="dv-email">{c.body}</pre>
            {c.orderId && (
              <p>
                Became order <RefLink kind="order" id={c.orderId} />
              </p>
            )}
          </>
        ),
      };
    }
    case "opp": {
      const o = byId(s.opps, id);
      if (!o) return null;
      const m = marginOf(o.lines);
      return {
        title: o.property,
        sub: `${o.id} · ${o.stage}`,
        node: (
          <>
            <Img k={o.boards[0] || "lounge"} alt={o.property} />
            <p className="dv-p">{o.requirements}</p>
            <Kv rows={[["Value", eur(o.value)], ["Margin", o.lines.length ? pct(m.margin) : "Not priced"], ["Wearers", o.wearers], ["Next", `${o.next}, ${fmtDay(o.nextDue)}`], ["Owner", personName(s, o.owner)]]} />
            {o.projectId && (
              <p>
                Won. Project <RefLink kind="project" id={o.projectId} />
              </p>
            )}
          </>
        ),
      };
    }
    case "project": {
      const p = byId(s.projects, id);
      if (!p) return null;
      const m = marginOf(p.collection);
      return {
        title: p.name,
        sub: `${p.id} · ${clientName(s, p.clientId)}`,
        node: (
          <>
            <Img k={p.boards[0] || "lounge"} alt={p.name} />
            <div className="dv-row-gap is-wrap">
              <Status s={p.health} />
              {p.models.map((x) => (
                <Chip key={x}>{x}</Chip>
              ))}
            </div>
            {p.risk && <div className="dv-alert is-warn">{p.risk}</div>}
            <Kv rows={[["Wearers", p.wearers], ["Value", eur(m.value)], ["Margin", pct(m.margin)], ["Commercial sign-off", p.commercialSignOff ? "Given" : "Waiting"], ["Quantities", p.quantitiesConfirmed ? "Confirmed" : "Not confirmed"], ["Due", fmtDay(p.due)]]} />
          </>
        ),
      };
    }
    case "version": {
      const ver = byId(s.versions, id);
      if (!ver) return null;
      const g = garment(s, ver.garmentId);
      return {
        title: `${g.name} ${ver.label}`,
        sub: byId(s.projects, ver.projectId)?.name,
        node: (
          <>
            <Img k={ver.image} alt={g.name} />
            <Status s={ver.status} />
            <p className="dv-p">{ver.changes}</p>
            <Trail items={ver.feedback.map((f) => ({ at: f.at, text: f.text, who: f.who }))} />
          </>
        ),
      };
    }
    case "batch": {
      const b = byId(s.batches, id);
      if (!b) return null;
      return {
        title: b.id,
        sub: `${b.qty} × ${garment(s, b.garmentId).name} · ${b.partner}`,
        node: (
          <>
            <Status s={b.stage} />
            <Kv rows={[["Purchase order", b.po || "None"], ["Due", fmtDay(b.due)], ["Quality check", b.qc || "Not yet"], ["Shipment", b.shipment || "Not shipped"]]} />
            {b.materials.length > 0 && (
              <ul className="dv-lines">
                {b.materials.map((m) => (
                  <li key={m.name}>
                    <span>{m.name}</span>
                    <span className={m.ok ? undefined : "is-bad"}>{m.ok ? "Due " + fmtDay(m.eta) : "Late, " + fmtDay(m.eta)}</span>
                  </li>
                ))}
              </ul>
            )}
            {b.projectId && (
              <p>
                Project <RefLink kind="project" id={b.projectId} />
              </p>
            )}
          </>
        ),
      };
    }
    case "employee": {
      const e = byId(s.employees, id);
      if (!e) return null;
      const al = s.allocations.filter((a) => a.employeeId === e.id);
      return {
        title: e.name,
        sub: `${byId(s.roles, e.roleId)?.name || ""} · ${byId(s.properties, e.propertyId)?.name}`,
        node: (
          <>
            <Status s={e.status} />
            <Kv rows={[["Starts", fmtDay(e.start)], ["Swan", e.swan.status + (e.swan.ref ? " · " + e.swan.ref : "")], ["Sizes", Object.entries({ ...e.swan.sizes, ...e.sizes }).map(([k, z]) => `${k} ${z}`).join(", ") || "None yet"], ["Sizing", e.manualSize ? "Manual" : "Swan recommendation"]]} />
            <p className="dv-private">Measurements and scans stay in Swan. Only sizes are shown here.</p>
            <ul className="dv-lines">
              {al.map((a) => (
                <li key={a.id}>
                  <span>
                    {a.qty} × {garment(s, a.garmentId).name}, {a.size}
                  </span>
                  <span>
                    {a.status} · {a.source}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ),
      };
    }
    case "fitting": {
      const f = byId(s.fittings, id);
      if (!f) return null;
      return {
        title: `Fitting, ${byId(s.employees, f.employeeId)?.name}`,
        sub: `${fmtDay(f.at)} ${fmtTime(f.at)} · ${f.place}`,
        node: (
          <>
            <Status s={f.status} />
            <ul className="dv-lines">
              {f.garments.map((g) => (
                <li key={g.garmentId}>
                  <span>{garment(s, g.garmentId).name}</span>
                  <span>{g.size}</span>
                </li>
              ))}
            </ul>
            {f.notes && <p className="dv-p">{f.notes}</p>}
          </>
        ),
      };
    }
    case "stock": {
      const st = byId(s.stock, id);
      if (!st) return null;
      const moves = s.moves.filter((m) => m.stockId === st.id).slice(0, 8);
      return {
        title: `${garment(s, st.garmentId).name}, ${st.size}`,
        sub: st.owner === "DV" ? "DV stock, Ballymount" : `Customer stock, ${byId(s.properties, st.propertyId)?.name}`,
        node: (
          <>
            <Kv rows={[["On hand", st.onHand], ["Reserved", st.reserved], ["Available", available(st)], ["Returned, awaiting inspection", st.inspection], ["Damaged", st.damaged]]} />
            {moves.length > 0 && <Trail items={moves.map((m) => ({ at: m.at, text: `${m.kind} ${m.qty}: ${m.note}`, who: m.who }))} />}
          </>
        ),
      };
    }
    case "request": {
      const r = byId(s.requests, id);
      if (!r) return null;
      return {
        title: `${r.id}, ${r.kind.toLowerCase()}`,
        sub: `${byId(s.properties, r.propertyId)?.name} · raised by ${r.raisedBy}`,
        node: (
          <>
            <Status s={r.status} />
            <ul className="dv-lines">
              {r.lines.map((l, i) => (
                <li key={i}>
                  <span>
                    {l.qty} × {garment(s, l.garmentId).name}, {l.size}
                  </span>
                  <span>{l.fromStockId ? "From the stockroom" : "Order from DV"}</span>
                </li>
              ))}
            </ul>
            {r.orderId && (
              <p>
                Order <RefLink kind="order" id={r.orderId} />
              </p>
            )}
            {r.status === "Awaiting approval" && <p className="dv-note">The property's manager approves this in the customer portal.</p>}
          </>
        ),
      };
    }
    case "invoice": {
      const i = byId(s.invoices, id);
      if (!i) return null;
      return {
        title: i.id,
        sub: `${clientName(s, i.clientId)} · Sage ${i.sage} (simulated)`,
        node: (
          <>
            <Status s={i.status} />
            <Kv rows={[["Amount", eur(i.amount)], ["Issued", fmtDay(i.issued)], ["Due", fmtDay(i.due)], ["Note", i.note || "None"]]} />
            {i.projectId && (
              <p>
                Project <RefLink kind="project" id={i.projectId} />
              </p>
            )}
          </>
        ),
      };
    }
    case "client": {
      const c = byId(s.clients, id);
      if (!c) return null;
      const props = s.properties.filter((p) => p.clientId === c.id);
      const contacts = s.contacts.filter((x) => x.clientId === c.id);
      const projects = s.projects.filter((p) => p.clientId === c.id);
      const orders = s.orders.filter((o) => o.clientId === c.id).slice(0, 5);
      return {
        title: c.name,
        sub: `${c.kind} · ${c.status} · since ${c.since}`,
        node: (
          <>
            <Img k={c.image} alt={c.name} />
            <p className="dv-p">{c.note}</p>
            <Kv rows={[["Account owner", personName(s, c.owner)], ["Agreement", c.agreement || "None"], ["Properties", props.map((p) => p.name).join(", ")], ["Contacts", contacts.map((x) => `${x.name}, ${x.role}`).join("; ")]]} />
            {projects.length > 0 && (
              <ul className="dv-lines">
                {projects.map((p) => (
                  <li key={p.id}>
                    <RefLink kind="project" id={p.id}>{p.name}</RefLink>
                    <Status s={p.health} />
                  </li>
                ))}
              </ul>
            )}
            {orders.length > 0 && (
              <ul className="dv-lines">
                {orders.map((o) => (
                  <li key={o.id}>
                    <RefLink kind="order" id={o.id} />
                    <span>
                      {eur(orderTotal(o))} · {o.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        ),
      };
    }
    case "approval": {
      const a = byId(s.approvals, id);
      if (!a) return null;
      return {
        title: a.title,
        sub: `${a.kind} · raised ${fmtWhen(a.at)}`,
        node: (
          <>
            <Status s={a.status} />
            <p className="dv-p">{a.detail}</p>
            {a.amount && <Kv rows={[["Amount", eur(a.amount)]]} />}
            <p>
              About <RefLink kind={a.ref.kind} id={a.ref.id} />
            </p>
            {a.status === "Awaiting Charlie" && (
              <div className="dv-drawer-actions">
                <Btn variant="solid" onClick={() => { decide(a.id, true); toast(`Approved: ${a.title}`); }}>
                  Approve
                </Btn>
                <Btn variant="ghost" onClick={() => decide(a.id, false)}>
                  Decline
                </Btn>
              </div>
            )}
          </>
        ),
      };
    }
    case "task": {
      const t = byId(s.tasks, id);
      if (!t) return null;
      return {
        title: t.title,
        sub: `${personName(s, t.owner)} · due ${fmtDay(t.due)} · from ${t.source}`,
        node: (
          <>
            <Status s={t.status === "Open" ? "In progress" : "Done"} />
            {t.ref && (
              <p>
                About <RefLink kind={t.ref.kind} id={t.ref.id} />
              </p>
            )}
            <div className="dv-drawer-actions">
              <Btn onClick={() => toggleTask(t.id)}>{t.status === "Open" ? "Mark done" : "Reopen"}</Btn>
            </div>
          </>
        ),
      };
    }
    case "garment": {
      const g = byId(s.garments, id);
      if (!g) return null;
      return {
        title: g.name,
        sub: `${g.model} · ${g.zedonk}`,
        node: (
          <>
            <Img k={g.image} alt={g.name} />
            <p className="dv-p">{g.description}</p>
            <Kv rows={[["Fabric", g.fabric], ["Colours", g.colours.join(", ")], ["Sizes", g.sizes.join(", ")], ["List price", eur(g.price)], ["Zedonk cost (simulated)", eur(g.cost)], ["Margin at list", pct((g.price - g.cost) / g.price)]]} />
            {g.clientId && (
              <p>
                Made for <RefLink kind="client" id={g.clientId}>{clientName(s, g.clientId)}</RefLink>
              </p>
            )}
            <Btn size="sm" variant="ghost" onClick={() => nav("Sales", "builder")}>
              Use in a proposal
            </Btn>
          </>
        ),
      };
    }
  }
  return null;
}
