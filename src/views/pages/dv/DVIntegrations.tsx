import { useState } from "react";
import { Btn, Card, Chip } from "../../../components/ui";
import { exportOrder, fmtWhen, personName, setFailNext, syncNow, useDV } from "../../../dv/store";
import type { Integration } from "../../../dv/types";
import { openRecord, toast } from "./parts";

/* Settings › Integrations, the DVProfessional detail under the connection cards:
   who owns each system, what Pulse reads and writes, how fields map, the sync
   history, and a demo switch that makes the next call fail so the retry and
   duplicate protection can be shown. Every system here is proposed and simulated. */

export default function DVIntegrations() {
  const s = useDV();
  const failed = s.orders.filter((o) => o.zedonk.state === "failed");
  return (
    <section className="dv-page dv-ints" aria-label="Connected systems">
      <p className="dv-note">
        Proposed integrations, simulated in this demo. Pulse does not hold live API access to any of these systems, and nothing is written to Zedonk or Sage without a person's yes.
      </p>
      {failed.length > 0 && (
        <Card className="dv-alert is-bad">
          <b>Writes waiting for a retry</b>
          {failed.map((o) => (
            <div key={o.id} className="dv-row-gap">
              <button type="button" className="dv-ref" onClick={() => openRecord("order", o.id)}>
                {o.id}
              </button>
              <span>{o.zedonk.error}</span>
              <Btn
                size="sm"
                variant="solid"
                style={{ marginLeft: "auto" }}
                onClick={() => {
                  const r = exportOrder(o.id);
                  toast(r === "synced" ? `${o.id} written to Zedonk. One order, same idempotency key.` : r === "already" ? `${o.id} was already in Zedonk. Nothing new written.` : `${o.id} failed again. Nothing written.`);
                }}
              >
                Retry
              </Btn>
            </div>
          ))}
        </Card>
      )}
      <div className="dv-int-grid">
        {s.integrations.map((x) => (
          <IntegrationCard key={x.id} x={x} />
        ))}
      </div>
    </section>
  );
}

function IntegrationCard({ x }: { x: Integration }) {
  const s = useDV();
  const [open, setOpen] = useState(false);
  const pending = x.state === "Pending adoption";
  return (
    <Card className="dv-int">
      <div className="dv-row-gap" style={{ justifyContent: "space-between" }}>
        <div>
          <h4 className="dv-h4">{x.name}</h4>
          <small>{x.role}</small>
        </div>
        <Chip tone={pending ? "neutral" : x.history[0] && !x.history[0].ok ? "bad" : "ok"} dot>
          {x.state}
        </Chip>
      </div>
      <dl className="dv-kv">
        <div>
          <dt>Owner at DV</dt>
          <dd>{personName(s, x.owner)}</dd>
        </div>
        <div>
          <dt>Last sync</dt>
          <dd>{x.lastSync ? fmtWhen(x.lastSync) + " (simulated)" : "Not connected"}</dd>
        </div>
        <div>
          <dt>Objects</dt>
          <dd>{x.objects.join(", ")}</dd>
        </div>
      </dl>
      <div className="dv-row-gap is-wrap">
        <Btn
          size="sm"
          disabled={pending}
          onClick={() => {
            const ok = syncNow(x.id);
            toast(ok ? `${x.name} synced (simulated). No changes.` : `${x.name} sync failed (simulated). Nothing changed; safe to retry.`);
          }}
        >
          Sync now
        </Btn>
        <Btn size="sm" variant="ghost" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Hide mapping and history" : "Mapping and history"}
        </Btn>
        {!pending && (
          <label className="dv-demo-toggle">
            <input type="checkbox" checked={x.failNext} onChange={(e) => setFailNext(x.id, e.target.checked)} />
            Demo: fail the next call
          </label>
        )}
      </div>
      {open && (
        <>
          <table className="dv-table">
            <thead>
              <tr>
                <th>In Pulse</th>
                <th>In {x.name}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {x.mapping.map((m) => (
                <tr key={m.from}>
                  <td>{m.from}</td>
                  <td>{m.to}</td>
                  <td>
                    <Chip tone={m.status === "Mapped" ? "ok" : "warn"}>{m.status}</Chip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="dv-list">
            {x.history.slice(0, 5).map((h, i) => (
              <li key={i} className={h.ok ? undefined : "is-bad"}>
                <span className="dv-mono">{fmtWhen(h.at)}</span> {h.text}
              </li>
            ))}
            {x.history.length === 0 && <li>No calls yet.</li>}
          </ul>
        </>
      )}
    </Card>
  );
}
