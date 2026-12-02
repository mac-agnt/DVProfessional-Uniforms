/* Where the DVProfessional store meets the Pulse shell: the Operations rail group,
   the native Approvals list, and Helios's answers on Home. Everything here reads
   the shared store, so the answers change as soon as someone acts. */

import {
  byId, capacity, clientName, decide, eur, fmtDay, garment, marginOf, MARGIN_FLOOR, needsCharlie, pct, personName, projectReadiness, unlockState,
} from "./store";
import type { Approval, DVState } from "./types";

export type OpsModule = { page: string; label: string; icon: string; tabs: [string, string][] };

export const OPS: { title: string; modules: OpsModule[] } = {
  title: "Operations",
  modules: [
    { page: "Desk", label: "Client Desk", icon: "inbox", tabs: [["inbox", "Unified inbox"], ["orders", "Order processing"], ["requests", "Customer requests"]] },
    { page: "Sales", label: "Sales & Proposals", icon: "insights", tabs: [["pipeline", "Pipeline"], ["opportunities", "Opportunities"], ["builder", "Proposal builder"]] },
    { page: "Projects", label: "Projects & Design", icon: "tree", tabs: [["active", "Active projects"], ["studio", "Design studio"], ["approvals", "Approvals"], ["timeline", "Timeline"]] },
    { page: "Production", label: "Production & Delivery", icon: "modules", tabs: [["board", "Production board"], ["capacity", "Capacity"], ["fulfilment", "Fulfilment"]] },
    { page: "Fittings", label: "Fittings & Uniforms", icon: "people", tabs: [["calendar", "Fitting calendar"], ["wearers", "Wearers"], ["register", "Uniform register"], ["replenishment", "Replenishment"]] },
    { page: "Commercial", label: "Commercial", icon: "dash", tabs: [["projects", "Project commercials"], ["overview", "Management overview"], ["exceptions", "Financial exceptions"]] },
  ],
};
export const OPS_PAGES = OPS.modules.map((m) => m.page);
export const OPS_DEFAULT_TAB: Record<string, string> = { Desk: "inbox", Sales: "pipeline", Projects: "active", Production: "board", Fittings: "calendar", Commercial: "overview" };

/** The small count beside each module in the rail: things waiting on someone there. */
export function opsCounts(s: DVState): Record<string, Record<string, number>> {
  const today = new Date().setHours(0, 0, 0, 0);
  return {
    Desk: {
      inbox: s.comms.filter((c) => c.status === "New").length,
      orders: s.orders.filter((o) => o.status === "Draft" || o.zedonk.state === "failed").length,
      requests: s.requests.filter((r) => r.status === "Awaiting approval").length,
    },
    Sales: { pipeline: 0, opportunities: s.opps.filter((o) => o.marginApproval === "requested").length, builder: 0 },
    Projects: {
      active: s.projects.filter((p) => p.health === "At risk" || p.health === "Late").length,
      studio: s.versions.filter((v) => v.status === "In client review" || v.status === "Delayed").length,
      approvals: s.approvals.filter((a) => a.status === "Awaiting Charlie").length,
      timeline: 0,
    },
    Production: { board: s.batches.filter((b) => b.materials.some((m) => !m.ok)).length, capacity: capacity(s, "res-alt", 1).over ? 1 : 0, fulfilment: s.tasks.filter((t) => t.status === "Open" && t.owner === "paul").length },
    Fittings: { calendar: s.fittings.filter((f) => f.status === "Booked" && new Date(f.at).setHours(0, 0, 0, 0) === today).length, wearers: s.employees.filter((e) => e.status === "Invited" || e.status === "Awaiting approval").length, register: 0, replenishment: 0 },
    Commercial: { projects: 0, overview: 0, exceptions: s.invoices.filter((i) => i.status === "Overdue" || i.status === "Queried").length },
  };
}

/* ── the native Approvals list, from the shared store ───────────────────── */

const GREEN = "var(--ok)";
const AMBER = "var(--warn)";
const AGENT_NAME: Record<string, string> = { commercial: "Commercial Assistant", production: "Production Coordinator", desk: "Client Desk Agent", ops: "Operations Coordinator", uniforms: "Uniform Management Agent", briefing: "Executive Intelligence" };

function ageOf(t: number) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 60) return Math.max(1, m) + "m";
  if (m < 1440) return Math.round(m / 60) + "h";
  return m < 2880 ? "Yesterday" : Math.round(m / 1440) + " days";
}

function workFor(s: DVState, a: Approval) {
  if (a.ref.kind === "project") {
    const p = byId(s.projects, a.ref.id)!;
    const m = marginOf(p.collection);
    return {
      kind: "table", label: "COMMERCIAL SIGN-OFF", viewLabel: "View quote",
      headline: `${p.quoteId || "Quote"} · ${clientName(s, p.clientId)}`, sub: `${p.wearers} wearers · ex VAT`,
      cols: ["Garment", "Qty", "Unit", "Total"], align: ["left", "right", "right", "right"],
      rows: p.collection.map((c) => [garment(s, c.garmentId).name, String(c.qty), eur(c.unitPrice), eur(c.qty * c.unitPrice)]),
      totals: [["Total ex VAT", eur(m.value)], ["Direct cost (Zedonk, illustrative)", eur(m.cost)], ["Gross profit", eur(m.profit)], ["Margin", pct(m.margin)]],
      thinking: [["Priced from the agreement", "Unit prices match the accepted proposal"], ["Costed from Zedonk", "Fabric, make and trims from current costings (simulated)"], ["Checked the floor", `${pct(m.margin)} is above the ${pct(MARGIN_FLOOR)} floor`], ["What it unlocks", unlockState(s, s.batches.find((b) => b.projectId === p.id && b.stage === "Locked") || ({} as never)).join(", ") || "Production is ready"]],
      tools: [["zedonk.costings.read", "read"], ["projects.update", "write"]],
      risk: p.risk || "None beyond the open sample round.",
    };
  }
  if (a.ref.kind === "opp") {
    const o = byId(s.opps, a.ref.id)!;
    const m = marginOf(o.lines);
    return {
      kind: "table", label: "MARGIN EXCEPTION", viewLabel: "View proposal",
      headline: `${o.id} · ${o.property}`, sub: `${o.wearers} wearers · ${o.collection}`,
      cols: ["Garment", "Qty", "Price", "Cost"], align: ["left", "right", "right", "right"],
      rows: o.lines.map((l) => [garment(s, l.garmentId).name, String(l.qty), eur(l.unitPrice), eur(l.unitCost)]),
      totals: [["Proposal", eur(m.value)], ["Direct cost", eur(m.cost)], ["Margin", pct(m.margin)], ["Floor", pct(MARGIN_FLOOR)]],
      thinking: [["Read Zedonk costings", "Costs are current (simulated)"], ["Found the gap", "The customised waistcoat carries the most cost"], ["Suggested a fix", "Finn ready-to-wear base takes the margin to 38.6%"]],
      tools: [["zedonk.costings.read", "read"], ["opportunities.update", "write"]],
      risk: "Approving commits the price on the proposal. Nothing is sent to the client until Oscar sends it.",
    };
  }
  if (a.ref.kind === "batch") {
    const b = byId(s.batches, a.ref.id)!;
    return {
      kind: "diff", label: "PURCHASE ORDER", viewLabel: "View order",
      headline: `PO-6121 · air freight for ${b.id}`, sub: `${b.partner} · ${eur(a.amount || 0)}`,
      diff: b.materials.map((m) => [m.name, m.ok ? "On time" : "Due " + fmtDay(m.eta), m.ok ? "On time" : "Due " + fmtDay(Math.max(Date.now() + 3 * 864e5, m.eta - 6 * 864e5))]),
      thinking: [["Read the mill confirmation", "Heather cord moved 9 days"], ["Priced air freight", "€1,240 recovers 6 of the 9 days"], ["Checked the fitting day", "First Ashbourne fitting holds if the cord lands by then"]],
      tools: [["zedonk.purchase_orders.create", "external"]],
      risk: "A purchase order is an external commitment. Nothing is raised until you approve.",
    };
  }
  return {
    kind: "doc", label: a.kind.toUpperCase(), viewLabel: "View",
    headline: a.title, sub: a.kind, doc: [["Detail", a.detail]], totals: a.amount ? [["Amount", eur(a.amount)]] : [],
    thinking: [["Checked the record", a.detail]], tools: [["records.update", "write"]], risk: "None.",
  };
}

export function approvalsForPulse(s: DVState) {
  return s.approvals.map((a) => ({
    id: a.id,
    title: a.title + (a.amount ? " · " + eur(a.amount) : ""),
    subject: `${a.kind} · raised by ${AGENT_NAME[a.raisedBy] || personName(s, a.raisedBy)}`,
    age: ageOf(a.at),
    status: a.status === "Awaiting Charlie" ? "awaiting you" : a.status === "Approved" ? "approved" : "declined",
    steps: [
      { who: AGENT_NAME[a.raisedBy] || personName(s, a.raisedBy), state: "raised", dot: GREEN },
      { who: "Charlie Hanrahan", state: a.status === "Awaiting Charlie" ? "pending" : a.status.toLowerCase(), dot: a.status === "Awaiting Charlie" ? AMBER : GREEN },
    ],
    work: workFor(s, a),
    approve: () => decide(a.id, true),
  }));
}

/* ── Helios on Home: answers grounded in the shared records ──────────────── */

type Answer = { tool: string; effect: string; text: string; cols?: string[]; rows?: string[][]; actions?: [string, number, (() => void)?][]; confirm?: boolean; confirmSummary?: string };
const MODULE_LABEL: Record<string, string> = { desk: "Client Desk", projects: "Projects & Design", approvals: "Approvals", production: "Production" };
export type Nav = (page: string, tab?: string, sel?: { kind: string; id: string }) => void;

export function dvAnswer(q: string, s: DVState, nav: Nav): Answer | null {
  const t = q.toLowerCase();

  if (/attention|today|decision|need/.test(t) && !/rollout|accommodate/.test(t)) {
    const needs = needsCharlie(s);
    if (!needs.length) return { tool: "pulse.brief", effect: "read", text: "Nothing needs you right now. Orders are approved, the Ashbourne sample is signed off and the studio has room next week." };
    return {
      tool: "pulse.brief", effect: "read",
      text: `${needs.length} thing${needs.length > 1 ? "s" : ""} need${needs.length > 1 ? "" : "s"} you today. ${needs[0].title}: ${needs[0].detail}. The rest are below, most urgent first.`,
      cols: ["What", "Detail", "In"], rows: needs.slice(0, 6).map((n) => [n.title, n.detail, MODULE_LABEL[n.module] || n.module]),
      actions: [["Open the first one", 1, () => goNeed(needs[0], nav)], ["Open Briefing", 0, () => nav("Brief")]],
    };
  }

  if (/risk|missing delivery|late|slip/.test(t)) {
    const rows = s.projects.filter((p) => p.health !== "Done").map((p) => {
      const blocked = p.workstreams.filter((w) => w.status === "Blocked").map((w) => w.name);
      const late = s.batches.filter((b) => b.projectId === p.id && b.materials.some((m) => !m.ok));
      return { p, why: blocked.length ? blocked[0] + " blocked" : late.length ? late[0].id + " materials late" : "On track" };
    }).sort((a, b) => (a.p.health === "At risk" ? -1 : 1) - (b.p.health === "At risk" ? -1 : 1));
    const atRisk = rows.filter((r) => r.p.health !== "On track");
    return {
      tool: "projects.find", effect: "read",
      text: atRisk.length
        ? `${atRisk.length === 1 ? "One project is" : atRisk.length + " projects are"} at risk of missing delivery. ${atRisk[0].p.name}: ${atRisk[0].p.risk || atRisk[0].why}. Everything else is on track.`
        : "No project is at risk of missing delivery. The Ashbourne jacket sample is approved and production is moving.",
      cols: ["Project", "Due", "Status"], rows: rows.map((r) => [r.p.name, fmtDay(r.p.due), r.p.health === "On track" ? "On track" : r.why]),
      actions: atRisk.length ? [["Open " + atRisk[0].p.name, 1, () => nav("Projects", "active", { kind: "project", id: atRisk[0].p.id })], ["Show the timeline", 0, () => nav("Projects", "timeline")]] : [["Open projects", 1, () => nav("Projects", "active")]],
    };
  }

  if (/accommodate|another hotel|rollout in june|capacity|room for/.test(t)) {
    const weeks = [0, 1, 2, 3].map((w) => ({ w, alt: capacity(s, "res-alt", w), pat: capacity(s, "res-pattern", w), fit: capacity(s, "res-fit", w) }));
    const next = weeks[1].alt;
    return {
      tool: "capacity.plan", effect: "read",
      text: `Yes, with one condition. A 60-wearer hotel rollout needs about 40 studio hours for pre-fit alterations and two fitting days. The Dublin studio is ${next.over ? next.over + " hours over next week" : "within capacity next week"} and has ${weeks[2].alt.free + weeks[3].alt.free} free hours across the two weeks after. Bespoke jackets would go to Ave Tailoring in Guimarães, who have a slot from late May. If the brief is ready-to-wear or customised, June is comfortable. If it is fully bespoke, it needs sign-off by mid April.`,
      cols: ["Week of", "Studio hours", "Committed", "Free"],
      rows: weeks.map((x) => [fmtDay(Date.now() + (x.w * 7 - ((new Date().getDay() + 6) % 7)) * 864e5), String(x.alt.available), String(x.alt.committed), x.alt.over ? "-" + x.alt.over : String(x.alt.free)]),
      actions: [["Open the capacity plan", 1, () => nav("Production", "capacity")], ["Start an opportunity", 0, () => nav("Sales", "pipeline")]],
    };
  }

  if (/process|incoming|uniform order|today's order|orders/.test(t)) {
    const fresh = s.comms.filter((c) => c.status === "New" && c.extraction);
    const drafts = s.orders.filter((o) => o.status === "Draft");
    return {
      tool: "client_desk.extract", effect: "write", confirm: false,
      text: fresh.length || drafts.length
        ? `${fresh.length ? fresh.length + " order email" + (fresh.length > 1 ? "s" : "") + " came in this morning" : "No new order emails"}${drafts.length ? ", and " + drafts.length + " draft order" + (drafts.length > 1 ? "s wait" : " waits") + " for approval" : ""}. ${fresh[0] ? `${fresh[0].fromName} at ${clientName(s, fresh[0].clientId)}: ${fresh[0].extraction!.lines.map((l) => l.qty + " × " + garment(s, l.garmentId).name).join(", ")}.` : ""} I read each one against the customer's agreement and the catalogue. Nothing goes to Zedonk until you approve it.`
        : "No order emails are waiting. Every order this morning is approved and written to Zedonk.",
      cols: ["From", "Order", "Status"],
      rows: fresh.map((c) => [c.fromName + ", " + clientName(s, c.clientId), c.extraction!.lines.map((l) => l.qty + " × " + l.sku).join(", "), "Ready to draft"]).concat(drafts.map((o) => [clientName(s, o.clientId), o.id + " · " + eur(o.lines.reduce((a, l) => a + l.qty * l.unitPrice, 0)), o.flags.length ? o.flags.length + " to confirm" : "Ready to approve"])),
      actions: [["Open the Client Desk", 1, () => nav("Desk", "inbox", fresh[0] ? { kind: "comm", id: fresh[0].id } : undefined)], ["Show order processing", 0, () => nav("Desk", "orders")]],
    };
  }

  if (/approval|outstanding client|sign-off|sign off/.test(t)) {
    const inReview = s.versions.filter((v) => v.status === "In client review" || v.status === "Delayed" || v.status === "Draft");
    const mine = s.approvals.filter((a) => a.status === "Awaiting Charlie");
    return {
      tool: "approvals.overview", effect: "read",
      text: `${inReview.length} design approval${inReview.length === 1 ? " is" : "s are"} outstanding with clients and ${mine.length} decision${mine.length === 1 ? " waits" : "s wait"} on you. The one that matters is the Ashbourne jacket: v2 is held up by late piping, and v3 is ready to show Elaine this week.`,
      cols: ["Approval", "With", "Status"],
      rows: inReview.map((v) => [garment(s, v.garmentId).name + " " + v.label, clientName(s, byId(s.projects, v.projectId)?.clientId), v.status]).concat(mine.map((a) => [a.title, "Charlie", a.amount ? eur(a.amount) : a.kind])),
      actions: [["Open design approvals", 1, () => nav("Projects", "approvals")], ["Open your approvals", 0, () => nav("Approvals")]],
    };
  }

  if (/ashbourne/.test(t)) {
    const p = byId(s.projects, "PRJ-1041")!;
    const r = projectReadiness(s, p);
    const m = marginOf(p.collection);
    return {
      tool: "projects.read", effect: "read",
      text: `Ashbourne Manor is ${eur(m.value)} ex VAT at ${pct(m.margin)}, ${r.done} of ${r.total} workstreams done. ${p.risk || "Nothing is blocking it."}`,
      cols: ["Ashbourne Manor", "Now"], rows: [["Design ready", r.designReady + " of " + r.designTotal], ["Commercial sign-off", p.commercialSignOff ? "Signed" : "Waiting on you"], ["Quantities", p.quantitiesConfirmed ? "Confirmed" : "52 of 60 measured"]],
      actions: [["Open the project", 1, () => nav("Projects", "active", { kind: "project", id: p.id })]],
    };
  }

  if (/merriwell|larson/.test(t)) return dvAnswer("process incoming orders", s, nav);
  if (/margin|kilcarra|proposal/.test(t)) {
    const o = byId(s.opps, "OPP-2211")!;
    const m = marginOf(o.lines);
    return {
      tool: "commercial.margin", effect: "read",
      text: `The Kilcarra proposal is ${eur(m.value)} at ${pct(m.margin)}, below the ${pct(MARGIN_FLOOR)} floor. Moving the waistcoat to the Finn ready-to-wear base holds the price and lifts it to 38.6%.`,
      actions: [["Open the proposal", 1, () => nav("Sales", "builder", { kind: "opp", id: o.id })]],
    };
  }
  return null;
}

function goNeed(n: ReturnType<typeof needsCharlie>[number], nav: Nav) {
  if (n.module === "desk") nav("Desk", n.ref.kind === "order" ? "orders" : "inbox", n.ref);
  else if (n.module === "projects") nav("Projects", "studio", n.ref);
  else if (n.module === "production") nav("Production", "capacity");
  else nav("Approvals");
}
