import { useMemo, useState } from "react";
import { Btn, Chip, Empty, Menu, PageHead, Seg } from "../../../components/ui";
import {
  acceptRouting, ago, byId, clientName, draftReply, eur, fmtTime, fmtWhen, garment, orderTotal, personName, processEmail, receiveAgain, routeComm,
  sendReply, taskFromComm, useDV,
} from "../../../dv/store";
import type { Communication, DVState } from "../../../dv/types";
import OrderPanel from "./OrderPanel";
import { AgentTag, RefLink, Split, Status, toast, useFocus } from "./parts";

/* Client Desk: every request in one place. Email and portal requests are
   classified, routed and, when they are orders, read into a draft order that
   a person approves before anything reaches Zedonk. */

export default function ClientDesk({ v }: { v: any }) {
  const tab: string = v.dv.tab;
  return (
    <div className="ui-page is-wide dv-page">
      {tab === "inbox" && <Inbox />}
      {tab === "orders" && <Orders />}
      {tab === "requests" && <Requests v={v} />}
    </div>
  );
}

const CATS = ["All", "New enquiry", "Replenishment order", "Alteration", "Design approval", "Delivery query", "Financial"];
const SHORT: Record<string, string> = { "New enquiry": "Enquiries", "Replenishment order": "Orders", Alteration: "Alterations", "Design approval": "Design", "Delivery query": "Delivery", Financial: "Financial" };

function Inbox() {
  const s = useDV();
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<string>("cm-mw-0812");
  useFocus(["comm"], (id) => {
    setCat("All");
    setSel(id);
  });
  const list = s.comms.filter((c) => cat === "All" || c.category === cat).sort((a, b) => (a.status === "Done" ? 1 : 0) - (b.status === "Done" ? 1 : 0) || b.receivedAt - a.receivedAt);
  const c = byId(s.comms, sel) || list[0];
  const open = s.comms.filter((x) => x.status === "New").length;
  return (
    <>
      <PageHead title="Client Desk" sub={`${s.comms.length} requests across email and the portal · ${open} new · ${s.comms.filter((x) => x.orderId).length} turned into orders`}>
        <Seg label="Category" size="sm" value={cat} onPick={setCat} items={CATS.map((k) => ({ id: k, label: k === "All" ? "All" : SHORT[k], count: k === "All" ? undefined : s.comms.filter((x) => x.category === k && x.status !== "Done").length || undefined }))} />
      </PageHead>
      <Split
        list={
          <ul className="dv-list" role="listbox" aria-label="Requests">
            {list.map((m) => (
              <li key={m.id}>
                <button type="button" className={m.id === c?.id ? "dv-msg is-on" : "dv-msg"} onClick={() => setSel(m.id)} aria-selected={m.id === c?.id}>
                  <span className="dv-msg-top">
                    <b className={m.status === "New" ? "is-new" : undefined}>{m.fromName}</b>
                    <time>{ago(m.receivedAt)}</time>
                  </span>
                  <span className="dv-msg-sub">{m.subject}</span>
                  <span className="dv-msg-meta">
                    <Chip tone={m.category === "Replenishment order" ? "accent" : "neutral"}>{SHORT[m.category]}</Chip>
                    <span>{clientName(s, m.clientId)}</span>
                    {m.priority === "High" && <Chip tone="warn">High</Chip>}
                    {m.orderId && <span className="dv-mono">{m.orderId}</span>}
                    {m.channel === "Portal" && <Chip tone="info">Portal</Chip>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        }
        detail={c ? <Message c={c} s={s} /> : <Empty title="Nothing here" sub="No requests in this category." />}
      />
    </>
  );
}

function Message({ c, s }: { c: Communication; s: DVState }) {
  const order = c.orderId ? byId(s.orders, c.orderId) : undefined;
  const twin = s.comms.find((x) => x.id !== c.id && x.messageId === c.messageId);
  const process = () => {
    const r = processEmail(c.id);
    if (r.duplicate) toast(`Already processed as ${r.orderId}. No second order created.`, "info");
    else if (r.orderId) toast(`${r.orderId} drafted from ${c.fromName}'s email`);
  };
  const people = s.people.filter((p) => p.id !== "charlie");
  return (
    <article className="dv-detail">
      <header className="dv-detail-head">
        <div>
          <h2>{c.subject}</h2>
          <p>
            {c.fromName} · <span className="dv-mono">{c.fromEmail}</span> · {fmtWhen(c.receivedAt)} · {c.channel}
          </p>
        </div>
        <Status s={c.status} />
      </header>

      <div className="dv-route">
        <AgentTag id="desk" state={c.status === "New" ? "waiting" : "complete"} note={`${Math.round(c.confidence * 100)}% sure`} />
        <div className="dv-route-body">
          <p>
            <b>{c.category}</b> for {c.clientId ? <RefLink kind="client" id={c.clientId}>{clientName(s, c.clientId)}</RefLink> : "an unknown sender"} · {c.priority} priority · {c.dept}
            {c.assignee ? <> · {personName(s, c.assignee)}</> : null}
          </p>
          <p className="dv-suggest">{c.suggested}</p>
          {c.projectId && (
            <p>
              Linked to <RefLink kind="project" id={c.projectId} />
            </p>
          )}
        </div>
        <div className="dv-row-gap is-wrap">
          {c.status === "New" && !c.extraction && (
            <Btn variant="solid" size="sm" onClick={() => acceptRouting(c.id)}>
              Approve routing
            </Btn>
          )}
          <Menu
            label="Reassign"
            align="end"
            trigger={(o, t) => (
              <Btn size="sm" onClick={t} on={o}>
                Reassign
              </Btn>
            )}
            items={people.map((p) => ({ label: `${p.name}, ${p.role}`, onSelect: () => routeComm(c.id, p.id) }))}
          />
          <Btn
            size="sm"
            onClick={() => {
              taskFromComm(c.id);
              toast("Task created");
            }}
          >
            Create task
          </Btn>
          {!c.reply && !c.extraction && (
            <Btn size="sm" onClick={() => draftReply(c.id)}>
              Draft reply
            </Btn>
          )}
        </div>
      </div>

      {c.extraction ? (
        <div className="dv-extract">
          <section className="dv-email">
            <h4 className="dv-h4">The email</h4>
            <pre>{c.body}</pre>
          </section>
          <section className="dv-fields">
            <div className="dv-fields-head">
              <h4 className="dv-h4">What the Client Desk Agent read</h4>
              <Chip tone="accent">{Math.round(c.extraction.confidence * 100)}% confident</Chip>
            </div>
            <ul>
              {c.extraction.fields.map((f) => (
                <li key={f.key} className={f.sure ? undefined : "is-unsure"}>
                  <span>{f.label}</span>
                  <b>{f.value}</b>
                  <small>{f.sure ? f.source : f.note}</small>
                </li>
              ))}
            </ul>
            {c.extraction.lines.map((l, i) => (
              <div key={i} className="dv-match">
                <span>Catalogue match</span>
                <b>
                  {l.qty} × {garment(s, l.garmentId).name}, {l.colour}, {l.size}
                </b>
                <span className="dv-mono">{l.sku}</span>
                <span>{eur(l.unitPrice)} each</span>
              </div>
            ))}
            <div className="dv-row-gap is-wrap">
              {!order && (
                <Btn variant="solid" onClick={process}>
                  Create draft order
                </Btn>
              )}
              {order && (
                <Btn onClick={process} title="Runs the same extraction again to show it finds the existing order">
                  Process this email again
                </Btn>
              )}
              {order && !twin && (
                <Btn
                  variant="ghost"
                  onClick={() => {
                    receiveAgain(c.id);
                    toast("A second copy of the email arrived (simulated)", "info");
                  }}
                >
                  Simulate the email arriving twice
                </Btn>
              )}
            </div>
            {twin && (
              <p className="dv-note">
                A second copy of this email (same Message-ID) is in the inbox. Processing it opens {order?.id || "the same order"} instead of creating another.
              </p>
            )}
          </section>
        </div>
      ) : (
        <section className="dv-email is-plain">
          <pre>{c.body}</pre>
        </section>
      )}

      {order && (
        <section className="dv-section">
          <OrderPanel id={order.id} />
        </section>
      )}

      {!c.extraction && c.reply && (
        <div className="dv-reply">
          <div className="dv-reply-head">
            <b>Reply to {c.fromName}</b>
            <Chip tone={c.reply.state === "sent" ? "ok" : "warn"} dot>
              {c.reply.state === "sent" ? "Sent (simulated)" : "Draft, needs your approval"}
            </Chip>
          </div>
          <pre>{c.reply.text}</pre>
          {c.reply.state === "draft" && (
            <Btn
              onClick={() => {
                sendReply(c.id);
                toast(`Reply to ${c.fromName} sent (simulated)`);
              }}
            >
              Approve and send
            </Btn>
          )}
        </div>
      )}
    </article>
  );
}

function Orders() {
  const s = useDV();
  const [sel, setSel] = useState<string>(s.orders[0]?.id);
  const [view, setView] = useState("open");
  useFocus(["order"], (id) => {
    setView("all");
    setSel(id);
  });
  const list = useMemo(() => s.orders.filter((o) => view === "all" || (view === "open" ? o.status !== "Delivered" : o.zedonk.state !== "synced")), [s.orders, view]);
  const o = byId(s.orders, sel) || list[0];
  return (
    <>
      <PageHead title="Order processing" sub={`${s.orders.filter((x) => x.status === "Draft").length} drafts to approve · ${s.orders.filter((x) => x.zedonk.state !== "synced").length} not yet in Zedonk · ${eur(s.orders.filter((x) => x.status !== "Delivered").reduce((a, x) => a + orderTotal(x), 0))} open`}>
        <Seg label="Orders" size="sm" value={view} onPick={setView} items={[{ id: "open", label: "Open" }, { id: "zedonk", label: "Not in Zedonk" }, { id: "all", label: "All" }]} />
      </PageHead>
      <Split
        list={
          <ul className="dv-list">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" className={x.id === o?.id ? "dv-msg is-on" : "dv-msg"} onClick={() => setSel(x.id)}>
                  <span className="dv-msg-top">
                    <b>{x.id}</b>
                    <time>{eur(orderTotal(x))}</time>
                  </span>
                  <span className="dv-msg-sub">{clientName(s, x.clientId)}</span>
                  <span className="dv-msg-meta">
                    <Status s={x.status} />
                    {x.zedonk.state !== "synced" && <Status s={x.zedonk.state} />}
                    <span>{x.source}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        }
        detail={o ? <OrderPanel id={o.id} /> : <Empty title="No orders" />}
      />
    </>
  );
}

function Requests({ v }: { v: any }) {
  const s = useDV();
  const list = s.requests.slice().sort((a, b) => b.raisedAt - a.raisedAt);
  return (
    <>
      <PageHead
        title="Customer requests"
        sub={`${list.filter((r) => r.status === "Awaiting approval").length} awaiting the property's approval · ${list.filter((r) => r.orderId).length} became orders`}
        actions={
          <Btn variant="solid" onClick={() => window.open("/portal", "_blank")}>
            Open the customer portal
          </Btn>
        }
      />
      <div className="dv-cards">
        {list.map((r) => {
          const prop = byId(s.properties, r.propertyId)!;
          const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
          return (
            <article key={r.id} className="dv-card">
              <header>
                <div>
                  <h3>
                    <RefLink kind="request" id={r.id} /> · {r.kind}
                  </h3>
                  <p>
                    {prop.name}
                    {e ? <> · <RefLink kind="employee" id={e.id}>{e.name}</RefLink></> : null} · raised by {r.raisedBy} {ago(r.raisedAt)}
                  </p>
                </div>
                <Status s={r.status} />
              </header>
              <ul className="dv-lines">
                {r.lines.map((l, i) => (
                  <li key={i}>
                    <span>
                      {l.qty} × {garment(s, l.garmentId).name}, {l.size}
                    </span>
                    {l.fromStockId ? <Chip tone="ok">From the stockroom</Chip> : <Chip>To order</Chip>}
                  </li>
                ))}
              </ul>
              <footer>
                {r.orderId ? (
                  <span>
                    Order <RefLink kind="order" id={r.orderId} /> · approved by {r.decidedBy} {r.decidedAt ? fmtTime(r.decidedAt) : ""}
                  </span>
                ) : r.status === "Awaiting approval" ? (
                  <span>Waiting for {prop.id === "pr-loughmere" ? "Declan Moore" : "the property manager"} in the portal</span>
                ) : (
                  <span>{r.note}</span>
                )}
                {r.orderId && (
                  <Btn size="sm" onClick={() => v.dv.nav("Desk", "orders", { kind: "order", id: r.orderId })}>
                    Open order
                  </Btn>
                )}
              </footer>
            </article>
          );
        })}
      </div>
    </>
  );
}
