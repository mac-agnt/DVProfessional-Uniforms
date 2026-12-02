import { useState } from "react";
import { Btn, Chip } from "../../components/ui";
import { byId, fmtDay, garment, planFromStock, submitStarter, useDV, type Selection } from "../../dv/store";
import type { Category } from "../../dv/types";
import { Img, toast, Toasts } from "../pages/dv/parts";
import { PortalBrand } from "./Brand";
import "../../styles/portal.css";

/* A new starter's phone: Darragh Kenny, starting at Loughmere House next
   Monday. He sees his entitlement, the sizes Swan recommended (sizes only,
   never his measurements), can correct them by hand, and sends one request
   that his manager approves in the portal. */

const EMPLOYEE = "e-darragh";

export default function PortalMe() {
  const s = useDV();
  const e = byId(s.employees, EMPLOYEE)!;
  const role = byId(s.roles, e.roleId)!;
  const p = byId(s.properties, e.propertyId)!;
  const rec = (cat: Category) => e.sizes[cat] || e.swan.sizes[cat] || "";
  const [manual, setManual] = useState(!!e.manualSize);
  const [sizes, setSizes] = useState<Record<string, string>>(() => Object.fromEntries(role.entitlement.map((x) => [x.garmentId, rec(garment(s, x.garmentId).category) || garment(s, x.garmentId).sizes[0]])));
  const sel: Selection[] = role.entitlement.map((x) => ({ garmentId: x.garmentId, size: sizes[x.garmentId], qty: x.qty }));
  const plan = planFromStock(s, p.id, sel);
  const req = s.requests.find((r) => r.employeeId === e.id && r.status !== "Rejected");
  const order = req?.orderId ? byId(s.orders, req.orderId) : undefined;
  const issued = s.allocations.filter((a) => a.employeeId === e.id && a.status === "Issued");
  const stage = !req ? 0 : req.status === "Awaiting approval" ? 1 : issued.length === 0 ? 2 : 3;

  return (
    <div data-theme="light" className="pt-root pt-phone-wrap">
      <div className="pt-phone">
        <header className="pt-phone-top">
          <PortalBrand small />
          <span>{p.name}</span>
        </header>
        <section className="pt-phone-hello">
          <h1>Hi {e.name.split(" ")[0]}</h1>
          <p>
            You start on {fmtDay(e.start)} as {role.name.toLowerCase()}. Here is your uniform.
          </p>
        </section>
        <Img k="couple" alt="Loughmere front of house uniform" className="pt-phone-img" />

        <ol className="pt-progress" aria-label="Your uniform">
          {["Choose sizes", "Manager approves", "Ready to collect", "Collected"].map((x, i) => (
            <li key={x} className={i <= stage ? "is-done" : undefined}>
              {x}
            </li>
          ))}
        </ol>

        {stage === 0 ? (
          <>
            <section className="pt-phone-card">
              <div className="pt-row">
                <h2>Your sizes</h2>
                <Chip tone={manual ? "warn" : "ok"}>{manual ? "Entered by you" : "From Swan"}</Chip>
              </div>
              <p className="pt-muted">
                {manual ? "These go to Ruth, our fitter, who checks them on your first day." : `Swan recommended these from your scan (${e.swan.ref}). Your measurements stay with Swan; only sizes come here.`}
              </p>
              <ul className="pt-ent">
                {role.entitlement.map((x) => {
                  const g = garment(s, x.garmentId);
                  return (
                    <li key={x.garmentId}>
                      <Img k={g.image} alt={g.name} className="pt-ent-img" />
                      <span>
                        <b>
                          {x.qty} × {g.name}
                        </b>
                        {manual ? (
                          <select className="dv-select" value={sizes[x.garmentId]} aria-label={`Size for ${g.name}`} onChange={(ev) => setSizes({ ...sizes, [x.garmentId]: ev.target.value })}>
                            {g.sizes.map((z) => (
                              <option key={z}>{z}</option>
                            ))}
                          </select>
                        ) : (
                          <small>Size {sizes[x.garmentId]}</small>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {!manual && (
                <button type="button" className="dv-link" style={{ marginLeft: 0 }} onClick={() => setManual(true)}>
                  These don't look right? Enter sizes yourself
                </button>
              )}
            </section>
            <section className="pt-phone-card">
              <h2>Where it comes from</h2>
              <ul className="pt-lines">
                {plan.map((l, i) => (
                  <li key={i}>
                    <span>
                      {l.qty} × {garment(s, l.garmentId).name.replace("Loughmere ", "")}, {l.size}
                    </span>
                    <Chip tone={l.fromStockId ? "ok" : "neutral"}>{l.fromStockId ? "In the uniform room" : "Ordered for you"}</Chip>
                  </li>
                ))}
              </ul>
            </section>
            <Btn
              variant="solid"
              className="pt-phone-cta"
              onClick={() => {
                const id = submitStarter(e.id, sel, manual);
                toast(`Sent to your manager as ${id}`);
              }}
            >
              Send to my manager
            </Btn>
          </>
        ) : (
          <section className="pt-phone-card">
            <h2>{stage === 1 ? "With your manager" : stage === 2 ? "Approved" : "All set"}</h2>
            <p className="pt-muted">
              {stage === 1
                ? `${req!.id} is with Declan Moore, your manager. You will get a message when it is approved.`
                : stage === 2
                  ? `Your jacket is held for you in the uniform room.${order ? ` The rest is on its way from DVProfessional (${order.id}).` : ""}`
                  : "You have collected your uniform. Any problems with fit, tell Ruth or your manager."}
            </p>
            <ul className="pt-lines">
              {req!.lines.map((l, i) => (
                <li key={i}>
                  <span>
                    {l.qty} × {garment(s, l.garmentId).name.replace("Loughmere ", "")}, {l.size}
                  </span>
                  <Chip tone={issued.some((a) => a.garmentId === l.garmentId) ? "ok" : l.fromStockId ? "info" : "neutral"}>
                    {issued.some((a) => a.garmentId === l.garmentId) ? "Collected" : l.fromStockId ? (stage >= 2 ? "Held for you" : "In the uniform room") : order ? order.status : "To order"}
                  </Chip>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="pt-phone-foot">DVProfessional Uniforms · demo, simulated data</p>
      </div>
      <Toasts />
    </div>
  );
}
