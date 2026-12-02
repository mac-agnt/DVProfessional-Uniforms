import { useState } from "react";
import { Btn, Chip } from "../../components/ui";
import { byId, completeFitting, fmtDay, fmtTime, garment, inDays, noShow, personName, useDV, type FitResult } from "../../dv/store";
import type { Fitting } from "../../dv/types";
import { Img, toast, Toasts } from "../pages/dv/parts";
import { PortalBrand } from "./Brand";
import "../../styles/portal.css";

/* Ruth's tablet on a fitting day. One wearer at a time, big buttons, sizes
   only (never measurements). Completing a fitting issues the garments and
   sends any alterations to the Dublin studio, in the same data Charlie sees. */

export default function Fitter() {
  const s = useDV();
  const mine = s.fittings.filter((f) => f.fitter === "ruth" && inDays(f.at) >= 0).sort((a, b) => a.at - b.at);
  const today = mine.filter((f) => inDays(f.at) === 0);
  const later = mine.filter((f) => inDays(f.at) > 0);
  const [sel, setSel] = useState<string | undefined>(() => today.find((f) => f.status === "Booked")?.id);
  const f = sel ? byId(s.fittings, sel) : undefined;
  const done = today.filter((x) => x.status !== "Booked").length;

  return (
    <div data-theme="light" className="pt-root pt-tab-root">
      <header className="pt-top">
        <PortalBrand />
        <div className="pt-who">
          <b>{personName(s, "ruth") || "Ruth Carroll"}</b>
          <span>
            Fitting day · {done} of {today.length} done
          </span>
        </div>
      </header>
      <main className="pt-tablet">
        <aside className="pt-queue" aria-label="Today's fittings">
          <h2 className="pt-h2">Today</h2>
          {today.length ? (
            <ul>
              {today.map((x) => (
                <li key={x.id}>
                  <button type="button" className={x.id === sel ? "is-on" : undefined} onClick={() => setSel(x.id)}>
                    <span className="pt-mono">{fmtTime(x.at)}</span>
                    <b>{byId(s.employees, x.employeeId)?.name}</b>
                    <Chip tone={x.status === "Done" ? "ok" : x.status === "No show" ? "warn" : "neutral"}>{x.status}</Chip>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pt-muted">No fittings today.</p>
          )}
          {later.length > 0 && (
            <>
              <h2 className="pt-h2">Coming up</h2>
              <ul>
                {later.map((x) => (
                  <li key={x.id}>
                    <button type="button" className={x.id === sel ? "is-on" : undefined} onClick={() => setSel(x.id)}>
                      <span className="pt-mono">{fmtDay(x.at)}</span>
                      <b>{byId(s.employees, x.employeeId)?.name}</b>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
        <section className="pt-fit">{f ? <FitCard key={f.id} f={f} onNext={() => setSel(today.find((x) => x.status === "Booked" && x.id !== f.id)?.id)} /> : <p className="pt-muted">Pick a wearer to start.</p>}</section>
      </main>
      <p className="pt-phone-foot">Demo, simulated data. Sizes only: measurements stay in Swan.</p>
      <Toasts />
    </div>
  );
}

function FitCard({ f, onNext }: { f: Fitting; onNext: () => void }) {
  const s = useDV();
  const e = byId(s.employees, f.employeeId)!;
  const [res, setRes] = useState<FitResult[]>(() => f.garments.map((g) => ({ garmentId: g.garmentId, size: g.size, outcome: "Fits" })));
  const set = (i: number, patch: Partial<FitResult>) => setRes((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const booked = f.status === "Booked";
  const future = inDays(f.at) > 0;
  return (
    <>
      <div className="pt-row">
        <div>
          <h1 className="pt-fit-name">{e.name}</h1>
          <p className="pt-muted">
            {byId(s.roles, e.roleId)?.name} · {f.place} · {fmtDay(f.at)} {fmtTime(f.at)}
          </p>
        </div>
        <Chip tone={f.status === "Done" ? "ok" : f.status === "No show" ? "warn" : "neutral"}>{f.status}</Chip>
      </div>
      <ul className="pt-fit-list">
        {res.map((r, i) => {
          const g = garment(s, r.garmentId);
          return (
            <li key={r.garmentId}>
              <Img k={g.image} alt={g.name} className="pt-fit-img" />
              <div>
                <b>{g.name}</b>
                <span className="pt-muted">Size {r.size}</span>
                {booked && !future && (
                  <>
                    <div className="pt-big-seg" role="group" aria-label={`Outcome for ${g.name}`}>
                      {(["Fits", "Alter", "Swap size"] as const).map((o) => (
                        <button key={o} type="button" aria-pressed={r.outcome === o} className={r.outcome === o ? "is-on" : undefined} onClick={() => set(i, { outcome: o, newSize: o === "Swap size" ? r.newSize || g.sizes[Math.min(g.sizes.indexOf(r.size) + 1, g.sizes.length - 1)] : undefined })}>
                          {o}
                        </button>
                      ))}
                    </div>
                    {r.outcome === "Alter" && <input className="dv-input pt-big-input" aria-label="What to alter" placeholder="Sleeves up 1.5 cm" value={r.note || ""} onChange={(ev) => set(i, { note: ev.target.value })} />}
                    {r.outcome === "Swap size" && (
                      <select className="dv-select pt-big-input" aria-label="New size" value={r.newSize} onChange={(ev) => set(i, { newSize: ev.target.value })}>
                        {g.sizes.map((z) => (
                          <option key={z}>{z}</option>
                        ))}
                      </select>
                    )}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {booked && !future ? (
        <div className="pt-actions">
          <Btn
            variant="solid"
            className="pt-big-btn"
            onClick={() => {
              completeFitting(f.id, res);
              const alt = res.filter((r) => r.outcome === "Alter").length;
              toast(alt ? `${e.name} done. ${alt} alteration${alt > 1 ? "s" : ""} sent to the Dublin studio.` : `${e.name} done. Garments issued.`);
              onNext();
            }}
          >
            Complete fitting
          </Btn>
          <Btn
            className="pt-big-btn"
            onClick={() => {
              noShow(f.id);
              toast(`${e.name} marked as no show. Rebook task created.`);
              onNext();
            }}
          >
            No show
          </Btn>
        </div>
      ) : future ? (
        <p className="pt-muted">Booked for {fmtDay(f.at)}. You can complete it on the day.</p>
      ) : (
        <p className="pt-muted">{f.notes}</p>
      )}
    </>
  );
}
