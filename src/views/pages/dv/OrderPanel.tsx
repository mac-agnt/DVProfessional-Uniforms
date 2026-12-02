import { useState } from "react";
import { Btn, Chip } from "../../../components/ui";
import {
  approveOrder, byId, clientName, confirmOrderField, dispatchOrder, editOrderLine, eur, exportOrder, fmtDay, fmtWhen, garment, orderTotal,
  sendReply, setFailNext, useDV,
} from "../../../dv/store";
import { RefLink, Status, toast, Trail } from "./parts";

/* One order, end to end: lines, the fields still to confirm, approval, the Zedonk
   write (with its failure and safe retry), the acknowledgement and the trail.
   Used by Client Desk and by the shared record drawer. */

export default function OrderPanel({ id, compact }: { id: string; compact?: boolean }) {
  const s = useDV();
  const o = byId(s.orders, id);
  const [editing, setEditing] = useState<string | null>(null);
  if (!o) return null;
  const c = o.commId ? byId(s.comms, o.commId) : undefined;
  const ex = c?.extraction;
  const z = byId(s.integrations, "zedonk")!;
  const draft = o.status === "Draft";
  const total = orderTotal(o);

  const approve = () => {
    approveOrder(o.id);
    toast(`${o.id} approved. Fulfilment tasks and an acknowledgement draft are ready.`);
  };
  const write = () => {
    const r = exportOrder(o.id);
    if (r === "synced") toast(`${o.id} written to Zedonk (simulated)`);
    else if (r === "failed") toast("Zedonk did not answer (simulated 503). Nothing was written. Retry is safe.", "bad");
    else if (r === "already") toast(`${o.id} is already in Zedonk. Nothing new written.`, "info");
  };

  return (
    <div className={compact ? "dv-order is-compact" : "dv-order"}>
      <div className="dv-order-head">
        <div>
          <h3>
            {o.id} <span>· {clientName(s, o.clientId)}</span>
          </h3>
          <p>
            {o.source === "Portal" && o.requestId ? <>From portal request <RefLink kind="request" id={o.requestId} /> · </> : null}
            {c ? <>From {c.fromName}'s email, {fmtWhen(c.receivedAt)} · </> : null}
            {o.lines.reduce((a, l) => a + l.qty, 0)} items · {eur(total)} ex VAT
          </p>
        </div>
        <div className="dv-row-gap">
          <Status s={o.status} />
          <Status s={o.zedonk.state} />
        </div>
      </div>

      <table className="dv-table">
        <thead>
          <tr>
            <th>Garment</th>
            <th>Colour</th>
            <th>Size</th>
            <th className="num">Qty</th>
            <th>Customisation</th>
            <th className="num">Unit</th>
            <th className="num">Total</th>
          </tr>
        </thead>
        <tbody>
          {o.lines.map((l) => {
            const g = garment(s, l.garmentId);
            const on = editing === l.id;
            return (
              <tr key={l.id}>
                <td>
                  <RefLink kind="garment" id={g.id}>{g.name}</RefLink>
                  <small className="dv-mono">{l.sku}</small>
                </td>
                <td>{l.colour}</td>
                <td>
                  {on ? (
                    <select className="dv-select" value={l.size} onChange={(e) => editOrderLine(o.id, l.id, { size: e.target.value })}>
                      {g.sizes.map((z) => (
                        <option key={z}>{z}</option>
                      ))}
                    </select>
                  ) : (
                    l.size
                  )}
                </td>
                <td className="num">
                  {on ? (
                    <input className="dv-input is-num" type="number" min={1} value={l.qty} onChange={(e) => editOrderLine(o.id, l.id, { qty: Math.max(1, Number(e.target.value) || 1) })} />
                  ) : (
                    l.qty
                  )}
                </td>
                <td>{l.customisation}</td>
                <td className="num">{eur(l.unitPrice)}</td>
                <td className="num">
                  {eur(l.unitPrice * l.qty)}
                  {draft && (
                    <button type="button" className="dv-link" onClick={() => setEditing(on ? null : l.id)}>
                      {on ? "Done" : "Edit"}
                    </button>
                  )}
                  {!!l.fromStock && <small>{l.fromStock} from Ballymount stock</small>}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={6}>Total ex VAT</td>
            <td className="num">{eur(total)}</td>
          </tr>
        </tfoot>
      </table>

      <div className="dv-kv-inline">
        <span>Deliver to</span>
        <b>{o.deliverTo}</b>
        <span>Needed by</span>
        <b>{o.needBy ? fmtDay(o.needBy) : "Not stated"}</b>
      </div>

      {draft && o.flags.length > 0 && ex && (
        <div className="dv-flags">
          <h4>{o.flags.length === 1 ? "One field to confirm" : o.flags.length + " fields to confirm"} before approval</h4>
          {ex.fields
            .filter((f) => o.flags.includes(f.key))
            .map((f) => (
              <div key={f.key} className="dv-flag">
                <div>
                  <b>{f.label}</b>
                  <p>{f.note}</p>
                </div>
                {f.key === "needby" ? (
                  <div className="dv-row-gap">
                    <Btn size="sm" onClick={() => confirmOrderField(o.id, "needby", String(Date.now() + 12 * 864e5))}>
                      Standard, {fmtDay(Date.now() + 12 * 864e5)}
                    </Btn>
                    <Btn size="sm" variant="ghost" onClick={() => confirmOrderField(o.id, "needby")}>
                      Leave open
                    </Btn>
                  </div>
                ) : (
                  <Btn size="sm" onClick={() => confirmOrderField(o.id, f.key, f.key === "custom" ? f.value : undefined)}>
                    Confirm {f.key === "custom" ? "crest v3" : f.value.split(",")[0]}
                  </Btn>
                )}
              </div>
            ))}
        </div>
      )}

      <div className="dv-order-actions">
        {draft && (
          <Btn variant="solid" disabled={o.flags.length > 0} onClick={approve} title={o.flags.length ? "Confirm the flagged fields first" : undefined}>
            Approve order
          </Btn>
        )}
        {!draft && o.zedonk.state !== "synced" && (
          <Btn variant="solid" onClick={write}>
            {o.zedonk.state === "failed" ? "Retry Zedonk write" : "Send to Zedonk"}
          </Btn>
        )}
        {!draft && o.zedonk.state === "synced" && (o.status === "Approved" || o.status === "Picking") && (
          <Btn onClick={() => dispatchOrder(o.id)}>Mark dispatched</Btn>
        )}
        {!draft && o.zedonk.state !== "synced" && (
          <label className="dv-demo-toggle" title="Demo control: makes the next simulated Zedonk write fail">
            <input type="checkbox" checked={z.failNext} onChange={(e) => setFailNext("zedonk", e.target.checked)} />
            Simulate a Zedonk outage on the next write
          </label>
        )}
      </div>

      {o.zedonk.state === "failed" && (
        <div className="dv-alert is-bad">
          <b>Not in Zedonk yet.</b> {o.zedonk.error} Attempt {o.zedonk.attempts}. The write is keyed to {o.id}, so a retry updates the same sales order and can never create a second one.
        </div>
      )}
      {o.zedonk.state === "synced" && (
        <div className="dv-alert is-ok">
          In Zedonk as <span className="dv-mono">{o.zedonk.ref}</span> (simulated write, {o.zedonk.attempts} attempt{o.zedonk.attempts > 1 ? "s" : ""}).
        </div>
      )}

      {c?.reply && !compact && (
        <div className="dv-reply">
          <div className="dv-reply-head">
            <b>Acknowledgement to {c.fromName}</b>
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

      {!compact && (
        <>
          <h4 className="dv-h4">Trail</h4>
          <Trail items={o.history.slice().reverse()} />
        </>
      )}
    </div>
  );
}
