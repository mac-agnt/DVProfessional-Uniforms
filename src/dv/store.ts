/* One shared, persisted store for the whole DVProfessional demo. The internal workspace,
   the customer portal, the employee phone view and the fitter tablet all read and write
   it, so an action in one shows up in the others (across tabs too, through the storage
   event). Every action is deterministic, logged, and safe to repeat: doing the same
   thing twice never creates a second record. Reset puts the seed back. */

import { useSyncExternalStore } from "react";
import { seed, SEED_VERSION } from "./fixtures";
import type {
  Approval, Batch, Communication, DesignVersion, DVState, Employee, Garment, IntegrationId, LogEvent, Opportunity, Order,
  OrderLine, OppStage, PortalRequest, Project, ProposalLine, RefKind, RequestLine, StockItem, Task, Workstream,
} from "./types";

const KEY = "dv.pulse.state";
const DAY = 86400000;

function dayStart(t = Date.now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function load(): DVState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as DVState;
      // Seeds are written relative to the day they were made; a new day starts a fresh demo.
      if (s.v === SEED_VERSION && s.seededAt === dayStart()) return s;
    }
  } catch {
    /* storage blocked: run from memory */
  }
  return seed();
}

let state: DVState = load();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.newValue) return;
    try {
      state = JSON.parse(e.newValue) as DVState;
      emit();
    } catch {
      /* ignore */
    }
  });
}

export function getDV(): DVState {
  return state;
}
export function subscribeDV(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
export function useDV(): DVState {
  return useSyncExternalStore(subscribeDV, getDV, getDV);
}

/** Apply a change to a copy and publish it. */
function commit<T>(fn: (s: DVState) => T): T {
  const next = structuredClone(state);
  const out = fn(next);
  state = next;
  save();
  emit();
  return out;
}

export function resetDV() {
  state = seed();
  save();
  emit();
}

/* ── formatting and lookups ─────────────────────────────────────────────── */

export const eur = (n: number, dp = 0) => "€" + n.toLocaleString("en-IE", { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const pct = (n: number) => (Math.round(n * 1000) / 10).toFixed(1) + "%";
export const fmtDay = (t: number) => {
  const today = dayStart();
  const d = Math.round((dayStart(t) - today) / DAY);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  if (d === -1) return "Yesterday";
  return new Date(t).toLocaleDateString("en-IE", { weekday: "short", day: "numeric", month: "short" });
};
export const fmtTime = (t: number) => new Date(t).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit" });
export const fmtWhen = (t: number) => fmtDay(t) + " " + fmtTime(t);
export const ago = (t: number) => {
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return m + "m ago";
  if (m < 1440) return Math.round(m / 60) + "h ago";
  return Math.round(m / 1440) + "d ago";
};
export const inDays = (t: number) => Math.round((dayStart(t) - dayStart()) / DAY);

export const byId = <T extends { id: string }>(list: T[], id?: string) => list.find((x) => x.id === id);
export const garment = (s: DVState, id: string) => byId(s.garments, id) as Garment;
export const clientName = (s: DVState, id?: string) => byId(s.clients, id)?.name || "";
export const personName = (s: DVState, id?: string) => byId(s.people, id)?.name || id || "";
export const firstName = (s: DVState, id?: string) => personName(s, id).split(" ")[0];

export const orderTotal = (o: Order) => o.lines.reduce((a, l) => a + l.qty * l.unitPrice, 0);
export const linesValue = (lines: { qty: number; unitPrice: number }[]) => lines.reduce((a, l) => a + l.qty * l.unitPrice, 0);
export const linesCost = (lines: { qty: number; unitCost: number }[]) => lines.reduce((a, l) => a + l.qty * l.unitCost, 0);
export const marginOf = (lines: { qty: number; unitPrice: number; unitCost: number }[]) => {
  const v = linesValue(lines);
  const c = linesCost(lines);
  return { value: v, cost: c, profit: v - c, margin: v ? (v - c) / v : 0 };
};
export const MARGIN_FLOOR = 0.38;

export const available = (st: StockItem) => st.onHand - st.reserved;

/** Week n starts on the Monday of this week plus n weeks. */
export function weekStart(n: number) {
  const d = new Date(dayStart());
  const dow = (d.getDay() + 6) % 7;
  return d.getTime() - dow * DAY + n * 7 * DAY;
}
export function capacity(s: DVState, resId: string, week: number) {
  const res = byId(s.resources, resId)!;
  const items = s.commitments.filter((c) => c.id.startsWith(resId + ":") && c.week === week);
  const committed = items.reduce((a, c) => a + c.hours, 0);
  const avail = res.hoursPerWeek[week] ?? res.hoursPerWeek[0];
  return { available: avail, committed, over: Math.max(0, committed - avail), free: Math.max(0, avail - committed), items };
}

/** What a production batch still needs before it can start. */
export function unlockState(s: DVState, b: Batch) {
  if (!b.projectId) return [];
  const p = byId(s.projects, b.projectId);
  if (!p) return [];
  const needs: string[] = [];
  const line = p.collection.find((c) => c.garmentId === b.garmentId);
  const needsSample = line && line.model !== "Ready-to-wear";
  if (needsSample && !s.versions.some((v) => v.garmentId === b.garmentId && v.status === "Approved")) needs.push(b.garmentId === "WEX-WST" ? "Design approved" : "Jacket sample approved");
  if (!p.commercialSignOff) needs.push("Commercial sign-off");
  if (!p.quantitiesConfirmed) needs.push("Quantities confirmed");
  return needs;
}

export function projectReadiness(s: DVState, p: Project) {
  const lines = p.collection.map((c) => {
    const g = garment(s, c.garmentId);
    const versions = s.versions.filter((v) => v.projectId === p.id && v.garmentId === c.garmentId);
    const approved = versions.find((v) => v.status === "Approved");
    const latest = versions.filter((v) => v.status !== "Superseded").slice(-1)[0];
    const ready = c.model === "Ready-to-wear" ? true : !!approved;
    return { c, g, versions, approved, latest, ready };
  });
  const design = lines.filter((l) => l.ready).length;
  const ws = p.workstreams.filter((w) => w.status !== "Not needed");
  const done = ws.filter((w) => w.status === "Done").length;
  return { lines, designReady: design, designTotal: lines.length, progress: ws.length ? done / ws.length : 0, done, total: ws.length };
}

/* ── internal helpers used inside commits ───────────────────────────────── */

const now = () => Date.now();
function uid(s: DVState, prefix: string) {
  s.seq += 1;
  return prefix + "-" + s.seq;
}
function log(s: DVState, who: string, text: string, ref?: { kind: RefKind; id: string }, tone: LogEvent["tone"] = "info") {
  s.log.unshift({ id: uid(s, "lg"), at: now(), who, text, ref, tone });
}
function addTask(s: DVState, title: string, owner: string, dueDays: number, ref: Task["ref"], source: string) {
  const existing = s.tasks.find((t) => t.title === title && t.status === "Open");
  if (existing) return existing;
  const t: Task = { id: uid(s, "t"), title, owner, due: now() + dueDays * DAY, ref, status: "Open", source, createdAt: now() };
  s.tasks.unshift(t);
  return t;
}
function nextNumber(ids: string[], prefix: string, floor: number) {
  const n = ids.filter((i) => i.startsWith(prefix)).map((i) => parseInt(i.slice(prefix.length), 10)).filter((x) => !isNaN(x));
  return prefix + (Math.max(floor, ...n) + 1);
}
function approval(s: DVState, a: Omit<Approval, "id" | "status" | "at">) {
  const dup = s.approvals.find((x) => x.ref.kind === a.ref.kind && x.ref.id === a.ref.id && x.kind === a.kind && x.status === "Awaiting Charlie");
  if (dup) return dup;
  const ap: Approval = { ...a, id: uid(s, "a"), status: "Awaiting Charlie", at: now() };
  s.approvals.unshift(ap);
  return ap;
}
function refreshProject(s: DVState, p: Project) {
  // Batches unlock themselves once the sample, sign-off and quantities are in.
  s.batches.filter((b) => b.projectId === p.id).forEach((b) => {
    if (b.stage !== "Locked") return;
    const needs = unlockState(s, b);
    b.unlockNeeds = needs;
    if (!needs.length) {
      b.stage = "Ready";
      log(s, "Production Coordinator", `${b.id} is unlocked: sample, sign-off and quantities are all in`, { kind: "batch", id: b.id }, "ok");
      addTask(s, `Release ${b.id} to ${b.partner.split(",")[0]}${b.po ? " on " + b.po.replace(" (draft)", "") : ""}`, "tomas", 1, { kind: "batch", id: b.id }, "Production Coordinator");
      const ws = p.workstreams.find((w) => w.name.includes(b.id));
      if (ws && ws.status === "Not started") ws.status = "Waiting";
    }
  });
  const blocked = p.workstreams.some((w) => w.status === "Blocked") || s.versions.some((v) => v.projectId === p.id && v.status === "Delayed");
  if (p.health !== "Done") p.health = blocked ? "At risk" : "On track";
  if (!blocked) p.risk = undefined;
}

/* ── client desk ─────────────────────────────────────────────────────────── */

/** Read an order email into a draft order. Safe to repeat: the email's Message-ID finds the order it already made. */
export function processEmail(commId: string): { orderId?: string; duplicate: boolean } {
  return commit((s) => {
    const c = byId(s.comms, commId);
    if (!c || !c.extraction) return { duplicate: false };
    const sameMessage = s.comms.filter((x) => x.messageId === c.messageId).map((x) => x.id);
    const existing = s.orders.find((o) => o.commId && sameMessage.includes(o.commId));
    if (existing) {
      c.orderId = existing.id;
      c.status = c.status === "New" ? "Routed" : c.status;
      log(s, "Client Desk Agent", `Same email (${c.messageId}) already became ${existing.id}. No second order created.`, { kind: "order", id: existing.id }, "warn");
      return { orderId: existing.id, duplicate: true };
    }
    const id = nextNumber(s.orders.map((o) => o.id), "SO-", 5511);
    const prop = byId(s.properties, c.propertyId);
    const lines: OrderLine[] = c.extraction.lines.map((l, i) => ({ id: "l" + (i + 1), ...l }));
    const order: Order = {
      id, clientId: c.clientId!, propertyId: c.propertyId!, source: "Email", commId: c.id, lines, status: "Draft", createdAt: now(),
      zedonk: { state: "none", attempts: 0 }, deliverTo: prop?.deliveryAddress || "", flags: c.extraction.fields.filter((f) => !f.sure).map((f) => f.key),
      history: [{ at: now(), text: `Drafted from ${c.fromName}'s email of ${fmtTime(c.receivedAt)}`, who: "Client Desk Agent" }],
    };
    s.orders.unshift(order);
    c.orderId = id;
    c.status = "Routed";
    c.routedBy = "agent";
    c.assignee = c.assignee || "ciara";
    log(s, "Client Desk Agent", `Drafted ${id} from ${c.fromName}'s email: ${lines.map((l) => `${l.qty} × ${garment(s, l.garmentId).name}`).join(", ")}`, { kind: "order", id }, "ok");
    return { orderId: id, duplicate: false };
  });
}

/** Simulate the same email arriving a second time (a resend, or a second mailbox). */
export function receiveAgain(commId: string): string {
  return commit((s) => {
    const c = byId(s.comms, commId)!;
    const copyId = c.id + "-again";
    if (!byId(s.comms, copyId)) {
      s.comms.unshift({ ...structuredClone(c), id: copyId, receivedAt: now(), status: "New", orderId: undefined, reply: undefined, subject: c.subject, routedBy: undefined });
      log(s, "Email (simulated)", `Received a second copy of "${c.subject}" from ${c.fromEmail}`, { kind: "comm", id: copyId });
    }
    return copyId;
  });
}

export function confirmOrderField(orderId: string, key: string, value?: string) {
  commit((s) => {
    const o = byId(s.orders, orderId)!;
    o.flags = o.flags.filter((f) => f !== key);
    if (key === "needby" && value) o.needBy = Number(value);
    if (key === "custom" && value) o.lines.forEach((l) => (l.customisation = value));
    if (key === "sizes" && value) {
      // Row 9 of the sheet confirmed as the stated size.
      const l = o.lines.find((x) => x.size === value);
      if (l) l.qty += 0;
    }
    o.history.push({ at: now(), text: `Confirmed ${key === "needby" ? "needed-by date" : key === "custom" ? "customisation" : key}`, who: "Charlie Hanrahan" });
  });
}

export function editOrderLine(orderId: string, lineId: string, patch: Partial<OrderLine>) {
  commit((s) => {
    const o = byId(s.orders, orderId)!;
    if (o.status !== "Draft") return;
    const l = o.lines.find((x) => x.id === lineId)!;
    Object.assign(l, patch);
    o.history.push({ at: now(), text: `Edited line ${lineId}: ${Object.entries(patch).map(([k, v]) => k + " " + v).join(", ")}`, who: "Charlie Hanrahan" });
  });
}

/** A person approves the draft. Creates the fulfilment work and an acknowledgement draft; nothing is sent or written to Zedonk yet. */
export function approveOrder(orderId: string, by = "Charlie Hanrahan") {
  commit((s) => {
    const o = byId(s.orders, orderId)!;
    if (o.status !== "Draft") return;
    o.status = "Approved";
    o.approvedBy = by;
    o.history.push({ at: now(), text: "Approved", who: by });
    const cl = byId(s.clients, o.clientId)!;
    o.lines.forEach((l) => {
      const st = s.stock.find((x) => x.owner === "DV" && x.garmentId === l.garmentId && x.colour === l.colour && x.size === l.size && available(x) > 0);
      if (st) {
        const take = Math.min(available(st), l.qty);
        st.reserved += take;
        l.fromStock = take;
        s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId: st.id, kind: "Reserve", qty: take, note: `Reserved for ${o.id}`, ref: o.id, who: "Client Desk Agent" });
      }
    });
    const n = o.lines.reduce((a, l) => a + l.qty, 0);
    const g = garment(s, o.lines[0].garmentId);
    if (o.lines.some((l) => /crest|logo|monogram/i.test(l.customisation))) addTask(s, `Embroider ${o.lines[0].customisation} on ${n} ${g.name}${n > 1 ? "s" : ""} (${o.id})`, "sinead", 2, { kind: "order", id: o.id }, "Client Desk Agent");
    addTask(s, `Pick, pack and dispatch ${o.id} to ${cl.name}`, "paul", 4, { kind: "order", id: o.id }, "Client Desk Agent");
    const c = o.commId ? byId(s.comms, o.commId) : undefined;
    const first = c ? c.fromName.split(" ")[0] : "there";
    o.ackDraft = `Hi ${first},\n\nThanks for this. We have ${n} ${g.name}${n > 1 ? "s" : ""} in ${o.lines[0].colour.toLowerCase()}, ${o.lines[0].size}${o.lines[0].customisation !== "None" ? ", with " + o.lines[0].customisation.replace("artwork ", "") : ""}, booked in as ${o.id}. ${o.lines.some((l) => l.fromStock) ? "They are in stock in Ballymount, so" : "Once they land,"} embroidery and dispatch will take about 8 working days. We will confirm the delivery date when they leave us.\n\nKind regards,\nCiara Doyle\nDVProfessional Uniforms`;
    if (c) c.reply = { text: o.ackDraft, state: "draft" };
    log(s, by, `Approved ${o.id} for ${cl.name}. Fulfilment tasks created, acknowledgement drafted.`, { kind: "order", id: o.id }, "ok");
  });
}

/** Write the order to Zedonk (simulated). Keyed by order id, so retries never create a second sales order. */
export function exportOrder(orderId: string): "synced" | "failed" | "already" | "not-approved" {
  return commit((s) => {
    const o = byId(s.orders, orderId)!;
    if (o.status === "Draft") return "not-approved";
    if (o.zedonk.state === "synced") {
      log(s, "Zedonk (simulated)", `${o.id} is already ${o.zedonk.ref}. Nothing new written.`, { kind: "order", id: o.id }, "info");
      return "already";
    }
    const z = byId(s.integrations, "zedonk")!;
    o.zedonk.attempts += 1;
    o.zedonk.lastAt = now();
    if (z.failNext) {
      z.failNext = false;
      o.zedonk.state = "failed";
      o.zedonk.error = "Zedonk returned 503 Service Unavailable (simulated). Nothing was written; safe to retry.";
      z.history.unshift({ at: now(), text: `Write ${o.id} failed: 503 (simulated). Idempotency key ${o.id}.`, ok: false });
      o.history.push({ at: now(), text: "Zedonk write failed (simulated 503). Nothing written.", who: "Zedonk (simulated)" });
      log(s, "Zedonk (simulated)", `Could not write ${o.id}: service unavailable. Safe to retry.`, { kind: "order", id: o.id }, "bad");
      return "failed";
    }
    const ref = "ZD-SO-" + (30200 + (parseInt(o.id.slice(3), 10) - 5500));
    o.zedonk = { state: "synced", ref, attempts: o.zedonk.attempts, lastAt: now() };
    z.lastSync = now();
    z.history.unshift({ at: now(), text: `Wrote ${o.id} as ${ref} (simulated). Idempotency key ${o.id}.`, ok: true });
    o.history.push({ at: now(), text: `Written to Zedonk as ${ref} (simulated)`, who: "Zedonk (simulated)" });
    log(s, "Zedonk (simulated)", `${o.id} written as ${ref}`, { kind: "order", id: o.id }, "ok");
    return "synced";
  });
}

/** A person approves the drafted reply. The send is simulated. */
export function sendReply(commId: string, text?: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    if (!c.reply) return;
    if (text !== undefined) c.reply.text = text;
    c.reply.state = "sent";
    c.status = "Done";
    log(s, "Charlie Hanrahan", `Approved and sent (simulated) the reply to ${c.fromName}`, { kind: "comm", id: c.id }, "ok");
  });
}

export function draftReply(commId: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    if (c.reply) return;
    const first = c.fromName.split(" ")[0];
    const lines: Record<string, string> = {
      "Alteration": `we can collect the four jackets on Thursday. Sinéad's team will have the sleeves done within the week and back to you before the party season.`,
      "Design approval": `thank you. We have recorded the team's choice and will confirm the price and the next step today.`,
      "New enquiry": `thank you for thinking of us. Deborah would love to come out to see the hall. Would Tuesday or Wednesday next week suit for a first conversation?`,
      "Financial": `thanks for flagging this. We are checking it against the dispatch record and will come back to you today.`,
      "Replenishment order": `thanks, we have your order and will confirm the delivery date shortly.`,
      "Delivery query": `your order is on its way and we will send the tracking shortly.`,
    };
    c.reply = { text: `Hi ${first},\n\n${lines[c.category]}\n\nKind regards,\n${personName(s, c.assignee || "ciara")}\nDVProfessional Uniforms`, state: "draft" };
  });
}

export function routeComm(commId: string, assignee: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    const p = byId(s.people, assignee)!;
    c.assignee = assignee;
    c.dept = p.dept;
    c.status = c.status === "Done" ? "Done" : "Routed";
    c.routedBy = "person";
    log(s, "Charlie Hanrahan", `Routed "${c.subject}" to ${p.name}`, { kind: "comm", id: c.id });
  });
}

export function acceptRouting(commId: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    const guess: Record<string, string> = { "Client services": "ciara", "Design studio": "sinead", Logistics: "paul", Sales: "oscar", Accounts: "grainne", Production: "tomas", Fittings: "ruth" };
    c.assignee = c.assignee || guess[c.dept] || "ciara";
    c.status = "Routed";
    c.routedBy = "agent";
    log(s, "Charlie Hanrahan", `Accepted the suggested routing to ${personName(s, c.assignee)}`, { kind: "comm", id: c.id });
  });
}

export function taskFromComm(commId: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    addTask(s, c.suggested, c.assignee || "ciara", 1, { kind: "comm", id: c.id }, "Client Desk");
    log(s, "Charlie Hanrahan", `Created a task from "${c.subject}"`, { kind: "comm", id: c.id });
  });
}

export function closeComm(commId: string) {
  commit((s) => {
    const c = byId(s.comms, commId)!;
    c.status = "Done";
  });
}

/* ── sales ───────────────────────────────────────────────────────────────── */

export function moveOpp(oppId: string, stage: OppStage) {
  if (stage === "Won") return winOpp(oppId);
  commit((s) => {
    const o = byId(s.opps, oppId)!;
    if (o.stage === "Won") return;
    o.stage = stage;
    log(s, "Oscar", `Moved ${o.id} (${o.property}) to ${stage}`, { kind: "opp", id: o.id });
  });
  return undefined;
}

function recalc(o: Opportunity) {
  if (o.lines.length) o.value = linesValue(o.lines);
}

export function setOppLine(oppId: string, garmentId: string, patch: Partial<ProposalLine> | null) {
  commit((s) => {
    const o = byId(s.opps, oppId)!;
    if (o.stage === "Won") return;
    const i = o.lines.findIndex((l) => l.garmentId === garmentId);
    if (patch === null) {
      if (i >= 0) o.lines.splice(i, 1);
    } else if (i >= 0) Object.assign(o.lines[i], patch);
    else {
      const g = garment(s, garmentId);
      o.lines.push({ garmentId, qty: o.wearers, unitPrice: g.price, unitCost: g.cost, model: g.model, ...patch });
    }
    recalc(o);
    if (o.marginApproval === "approved") o.marginApproval = "none";
  });
}

export function requestMarginApproval(oppId: string) {
  commit((s) => {
    const o = byId(s.opps, oppId)!;
    const m = marginOf(o.lines);
    o.marginApproval = "requested";
    approval(s, { kind: "Margin exception", title: `${o.property} proposal at ${pct(m.margin)}`, detail: `${eur(m.value)} proposal, ${eur(m.cost)} direct cost from Zedonk costings. Margin ${pct(m.margin)} against the ${pct(MARGIN_FLOOR)} floor.`, amount: m.value, raisedBy: "commercial", ref: { kind: "opp", id: o.id } });
    log(s, "Commercial Assistant", `Asked Charlie to approve ${o.id} at ${pct(m.margin)}`, { kind: "opp", id: o.id }, "warn");
  });
}

export function draftNarrative(oppId: string) {
  commit((s) => {
    const o = byId(s.opps, oppId)!;
    const names = o.lines.map((l) => garment(s, l.garmentId).name.toLowerCase());
    const pal = o.palette.map((p) => p.name.toLowerCase());
    o.narrative = `For ${o.property}, we propose ${o.collection === "To define" ? "a collection" : "the " + o.collection + " collection"}: ${names.length ? names.join(", ") : "garments to be chosen at consultation"}${pal.length ? ", in " + pal.slice(0, -1).join(", ") + (pal.length > 1 ? " and " : "") + pal.slice(-1) : ""}. ${o.requirements} Every piece is sized for each wearer through Swan and fitted on site by our team, so ${o.wearers} people look like one team from the first day. ${o.delivery}`;
    o.followUp = `Hi ${o.contact.split(" ")[0]},\n\nThank you for your time. I have attached the proposal for ${o.property}: ${o.wearers} wearers across ${o.departments.join(", ").toLowerCase()}, ${eur(o.value)} ex VAT.\n\nDeborah would be glad to walk you through the fabrics in person. Would next week suit?\n\nKind regards,\nOscar\nDVProfessional Uniforms`;
    log(s, "Commercial Assistant", `Drafted the proposal narrative and follow-up for ${o.id}`, { kind: "opp", id: o.id });
  });
}

/** Winning an opportunity opens its project with the collection already in it. Repeating it opens the same project. */
export function winOpp(oppId: string): string {
  return commit((s) => {
    const o = byId(s.opps, oppId)!;
    if (o.projectId && byId(s.projects, o.projectId)) {
      o.stage = "Won";
      return o.projectId;
    }
    const id = nextNumber(s.projects.map((p) => p.id), "PRJ-", 1041);
    const t = now();
    const rtw = o.lines.every((l) => l.model === "Ready-to-wear");
    const w = (wid: string, name: string, owner: string, status: Workstream["status"], a: number, b: number, dep: string[], lane: Workstream["lane"], note = ""): Workstream =>
      ({ id: wid, name, owner, status, start: t + a * DAY, end: t + b * DAY, dependsOn: dep, note, lane });
    const p: Project = {
      id, name: `${o.property} rollout`, clientId: o.clientId, propertyId: s.properties.find((x) => x.clientId === o.clientId)?.id || "", oppId: o.id, quoteId: o.quoteId,
      models: [...new Set(o.lines.map((l) => l.model))], owner: "laya", designLead: rtw ? "sinead" : "deborah", wearers: o.wearers, value: linesValue(o.lines), cost: linesCost(o.lines), actualCost: 0,
      start: t, due: t + 70 * DAY, brief: o.requirements, brandDirection: o.collection, palette: o.palette, boards: o.boards, fabrics: [],
      collection: o.lines.map((l) => ({ garmentId: l.garmentId, qty: l.qty, model: l.model, unitPrice: l.unitPrice, unitCost: l.unitCost })),
      commercialSignOff: false, quantitiesConfirmed: false, health: "On track",
      workstreams: [
        w("w1", "Creative consultation", "deborah", rtw ? "Not needed" : "Done", 0, 0, [], "Design", rtw ? "Ready-to-wear: catalogue choice only." : "Held during the sale."),
        w("w2", "Sampling rounds", "sinead", rtw ? "Not needed" : "Not started", 1, 21, ["w1"], "Design", rtw ? "Ready-to-wear: no sampling." : ""),
        w("w3", "Commercial sign-off", "charlie", "Waiting", 0, 5, [], "Commercial"),
        w("w4", "Size run from Swan", "ruth", "Not started", 2, 14, [], "Fitting"),
        w("w5", "Production", "tomas", "Not started", 22, 55, ["w2", "w3", "w4"], "Production"),
        w("w6", "Fitting and delivery", "ruth", "Not started", 56, 70, ["w5"], "Fitting"),
      ],
    };
    s.projects.unshift(p);
    o.stage = "Won";
    o.projectId = id;
    log(s, "Oscar", `Won ${o.id}. Opened ${id} with ${o.lines.length} garments carried over, nothing re-entered.`, { kind: "project", id }, "ok");
    addTask(s, `Kick-off for ${p.name}`, "laya", 2, { kind: "project", id }, "Operations Coordinator");
    approval(s, { kind: "Commercial sign-off", title: `${o.property} commercial sign-off`, detail: `${eur(p.value)} ex VAT, direct cost ${eur(p.cost)}, margin ${pct((p.value - p.cost) / p.value)}.`, amount: p.value, raisedBy: "commercial", ref: { kind: "project", id } });
    return id;
  });
}

/* ── approvals ───────────────────────────────────────────────────────────── */

export function decide(approvalId: string, yes: boolean) {
  commit((s) => {
    const a = byId(s.approvals, approvalId);
    if (!a || a.status !== "Awaiting Charlie") return;
    a.status = yes ? "Approved" : "Declined";
    a.decidedAt = now();
    log(s, "Charlie Hanrahan", `${yes ? "Approved" : "Declined"}: ${a.title}`, { kind: "approval", id: a.id }, yes ? "ok" : "warn");
    if (!yes) return;
    if (a.kind === "Commercial sign-off" && a.ref.kind === "project") {
      const p = byId(s.projects, a.ref.id)!;
      p.commercialSignOff = true;
      p.workstreams.filter((w) => /Commercial sign-off/.test(w.name)).forEach((w) => (w.status = "Done"));
      refreshProject(s, p);
    }
    if (a.kind === "Margin exception" && a.ref.kind === "opp") {
      const o = byId(s.opps, a.ref.id)!;
      o.marginApproval = "approved";
      o.next = "Send the revised proposal";
    }
    if (a.kind === "Purchase order" && a.ref.kind === "batch") {
      const b = byId(s.batches, a.ref.id)!;
      const m = b.materials.find((x) => !x.ok);
      if (m) {
        m.eta = Math.max(now() + 3 * DAY, m.eta - 6 * DAY);
        m.ok = true;
      }
      log(s, "Production Coordinator", `PO-6121 sent to the mill (simulated). Heather cord now due ${fmtDay(m?.eta || now())}.`, { kind: "batch", id: b.id }, "ok");
      s.tasks.filter((t) => t.ref?.id === b.id && /heather piping/.test(t.title)).forEach((t) => (t.status = "Done"));
    }
    if (a.kind === "Capacity change") {
      s.commitments.filter((c) => c.id === a.ref.id).forEach((c) => (c.week += 1));
    }
  });
}

/* ── projects and design studio ──────────────────────────────────────────── */

export function submitSample(versionId: string) {
  commit((s) => {
    const v = byId(s.versions, versionId)!;
    if (v.status !== "Draft" && v.status !== "Revision requested") return;
    v.status = "In client review";
    v.submittedAt = now();
    const p = byId(s.projects, v.projectId)!;
    const c = byId(s.contacts, s.contacts.find((x) => x.clientId === p.clientId)?.id);
    log(s, "Deborah Veale", `Sent ${garment(s, v.garmentId).name} ${v.label} to ${c?.name || "the client"} for review`, { kind: "version", id: v.id }, "ok");
  });
}

export function addFeedback(versionId: string, who: string, text: string) {
  commit((s) => {
    const v = byId(s.versions, versionId)!;
    v.feedback.push({ at: now(), who, text });
    log(s, who, `Feedback on ${garment(s, v.garmentId).name} ${v.label}: "${text.slice(0, 60)}${text.length > 60 ? "…" : ""}"`, { kind: "version", id: v.id });
  });
}

/** Asking for a revision never edits the version: it opens the next one beside it. */
export function requestRevision(versionId: string, note: string, who = "Charlie Hanrahan"): string {
  return commit((s) => {
    const v = byId(s.versions, versionId)!;
    if (v.status === "Approved" || v.status === "Superseded") return v.id;
    v.status = "Revision requested";
    v.decidedAt = now();
    if (note) v.feedback.push({ at: now(), who, text: note });
    const siblings = s.versions.filter((x) => x.projectId === v.projectId && x.garmentId === v.garmentId);
    const n = siblings.length + 1;
    const label = v.label.startsWith("v") ? "v" + n : v.label + " rev " + n;
    const id = `${v.id.replace(/-[^-]+$/, "")}-${n}`;
    if (!byId(s.versions, id)) s.versions.push({ id, projectId: v.projectId, garmentId: v.garmentId, label, status: "Draft", image: v.image, changes: `Revision of ${v.label}: ${note || "changes as discussed"}`, feedback: [] });
    log(s, who, `Asked for a revision of ${garment(s, v.garmentId).name} ${v.label}. ${label} opened as a new version.`, { kind: "version", id }, "info");
    return id;
  });
}

/** Approving a version supersedes the others for that garment, keeps them on record, and unlocks what was waiting on it. */
export function approveVersion(versionId: string, who = "Charlie Hanrahan") {
  commit((s) => {
    const v = byId(s.versions, versionId)!;
    if (v.status === "Approved") return;
    s.versions.filter((x) => x.projectId === v.projectId && x.garmentId === v.garmentId && x.id !== v.id && x.status !== "Superseded").forEach((x) => {
      x.status = "Superseded";
      x.feedback.push({ at: now(), who: "Pulse", text: `Superseded when ${v.label} was approved. Kept on record.` });
    });
    v.status = "Approved";
    v.decidedAt = now();
    v.feedback.push({ at: now(), who, text: "Approved." });
    const p = byId(s.projects, v.projectId)!;
    p.workstreams.filter((w) => w.lane === "Design" && (w.status === "Blocked" || w.status === "In progress" || w.status === "Waiting") && (w.name.toLowerCase().includes(garment(s, v.garmentId).category.toLowerCase()) || /choice|sampling|design option/i.test(w.name))).forEach((w) => {
      w.status = "Done";
      w.note = `${v.label} approved by ${who}.`;
    });
    if (v.garmentId === "ASH-JKT") s.tasks.filter((t) => /heather piping/.test(t.title)).forEach((t) => (t.status = "Done"));
    log(s, who, `Approved ${garment(s, v.garmentId).name} ${v.label}. Design ready for ${p.name}.`, { kind: "version", id: v.id }, "ok");
    refreshProject(s, p);
    const pending = unlockState(s, s.batches.find((b) => b.projectId === p.id && b.garmentId === v.garmentId) || ({} as Batch));
    if (pending.length) log(s, "Production Coordinator", `Production still waits on: ${pending.join(", ").toLowerCase()}`, { kind: "project", id: p.id }, "warn");
  });
}

export function confirmQuantities(projectId: string) {
  commit((s) => {
    const p = byId(s.projects, projectId)!;
    p.quantitiesConfirmed = true;
    p.workstreams.filter((w) => /quantities|size run/i.test(w.name)).forEach((w) => {
      w.status = "Done";
      w.note = `${p.wearers} confirmed. Swan sizes used where measured, standard run for the rest, fitted on the day.`;
    });
    log(s, "Ruth Carroll", `Confirmed ${p.wearers} wearers and the size run for ${p.name}`, { kind: "project", id: p.id }, "ok");
    refreshProject(s, p);
  });
}

export function requestSignOff(projectId: string) {
  commit((s) => {
    const p = byId(s.projects, projectId)!;
    const m = marginOf(p.collection);
    approval(s, { kind: "Commercial sign-off", title: `${p.name} commercial sign-off`, detail: `${eur(m.value)} ex VAT, direct cost ${eur(m.cost)}, margin ${pct(m.margin)}.`, amount: m.value, raisedBy: "commercial", ref: { kind: "project", id: p.id } });
  });
}

export function setWorkstream(projectId: string, wsId: string, status: Workstream["status"]) {
  commit((s) => {
    const p = byId(s.projects, projectId)!;
    const w = p.workstreams.find((x) => x.id === wsId)!;
    w.status = status;
    log(s, "Laya", `${p.name}: ${w.name} is now ${status.toLowerCase()}`, { kind: "project", id: p.id });
    refreshProject(s, p);
  });
}

/* ── production and capacity ─────────────────────────────────────────────── */

const STAGES: Batch["stage"][] = ["Locked", "Ready", "Cutting", "Sewing", "Quality check", "In transit", "Received"];
export function advanceBatch(batchId: string) {
  commit((s) => {
    const b = byId(s.batches, batchId)!;
    if (b.stage === "Locked" || b.stage === "Received") return;
    b.stage = STAGES[STAGES.indexOf(b.stage) + 1];
    if (b.stage === "Cutting") s.tasks.filter((t) => t.ref?.id === b.id && /Release/.test(t.title)).forEach((t) => (t.status = "Done"));
    if (b.stage === "Received") b.qc = b.qc || "Passed";
    log(s, "Tomás Kiely", `${b.id} moved to ${b.stage.toLowerCase()}`, { kind: "batch", id: b.id });
  });
}

/** Move movable work into the next week's free hours. Client dates never move: a commitment only moves if its client date still holds. */
export function rebalance(resId: string, week: number): { moved: string[]; hours: number } {
  return commit((s) => {
    const cap = capacity(s, resId, week);
    if (!cap.over) return { moved: [], hours: 0 };
    let need = cap.over;
    let free = capacity(s, resId, week + 1).free;
    const targetEnd = weekStart(week + 2);
    const cands = cap.items.filter((c) => c.movable && (!c.clientDate || c.clientDate >= targetEnd)).sort((a, b) => {
      // Prefer the one that closes the gap exactly, then the smallest that does, then the largest.
      const fa = a.hours >= need ? a.hours - need : 1000 - a.hours;
      const fb = b.hours >= need ? b.hours - need : 1000 - b.hours;
      return fa - fb;
    });
    const moved: string[] = [];
    let hours = 0;
    for (const c of cands) {
      if (need <= 0) break;
      if (c.hours > free) continue;
      c.week = week + 1;
      c.moved = true;
      free -= c.hours;
      need -= c.hours;
      hours += c.hours;
      moved.push(c.label);
      log(s, "Operations Coordinator", `Moved ${c.label} (${c.hours}h) to the week of ${fmtDay(weekStart(week + 1))}. Client date ${c.clientDate ? fmtDay(c.clientDate) : "none"} still holds.`, c.projectId ? { kind: "project", id: c.projectId } : undefined, "ok");
    }
    s.suggestions.filter((x) => x.action === "rebalance").forEach((x) => {
      x.state = "Done";
      x.result = `Moved ${hours} hours. No client date changed.`;
    });
    return { moved, hours };
  });
}

export function undoMove(commitmentId: string) {
  commit((s) => {
    const c = byId(s.commitments, commitmentId)!;
    if (!c.moved) return;
    c.week -= 1;
    c.moved = false;
  });
}

/* ── fittings ────────────────────────────────────────────────────────────── */

export type FitResult = { garmentId: string; size: string; outcome: "Fits" | "Alter" | "Swap size"; note?: string; newSize?: string };

/** Ruth completes a fitting on the tablet: garments issue to the wearer, alterations go to the Dublin studio. */
export function completeFitting(fittingId: string, results: FitResult[]) {
  commit((s) => {
    const f = byId(s.fittings, fittingId)!;
    if (f.status === "Done") return;
    f.status = "Done";
    const e = byId(s.employees, f.employeeId)!;
    let hrs = 0;
    results.forEach((r) => {
      const g = garment(s, r.garmentId);
      const size = r.outcome === "Swap size" && r.newSize ? r.newSize : r.size;
      if (r.outcome === "Alter") {
        const id = uid(s, "alt");
        const h = g.category === "Jacket" || g.category === "Coat" ? 1 : 0.5;
        hrs += h;
        s.alterations.unshift({ id, employeeId: e.id, garmentId: g.id, note: r.note || "Adjust as pinned", hours: h, status: "Open", fittingId: f.id });
        f.alterationIds.push(id);
      }
      const al = s.allocations.find((a) => a.employeeId === e.id && a.garmentId === g.id && a.status === "Issued");
      if (al) al.size = size;
      else s.allocations.push({ id: uid(s, "al"), employeeId: e.id, garmentId: g.id, colour: g.colours[0], size, qty: 1, issuedAt: now(), source: "DV order", status: "Issued", ref: f.id });
      e.sizes = { ...e.sizes, [g.category]: size };
    });
    f.notes = results.filter((r) => r.outcome !== "Fits").map((r) => `${garment(s, r.garmentId).name}: ${r.outcome === "Alter" ? r.note || "alter" : "swap to " + r.newSize}`).join("; ") || "Everything fits.";
    if (hrs) {
      const ex = s.commitments.find((c) => c.id === "res-alt:fit-" + f.propertyId && c.week === 0);
      if (ex) ex.hours += hrs;
      else s.commitments.push({ id: "res-alt:fit-" + f.propertyId, label: `${byId(s.properties, f.propertyId)!.name} fitting alterations`, hours: hrs, week: 0, movable: false, clientId: byId(s.properties, f.propertyId)!.clientId, projectId: f.projectId });
    }
    const p = f.projectId ? byId(s.projects, f.projectId) : undefined;
    if (p) {
      const today = s.fittings.filter((x) => x.projectId === p.id && inDays(x.at) === 0);
      const w = p.workstreams.find((x) => /Fitting day/.test(x.name));
      const done = today.filter((x) => x.status === "Done").length;
      if (w) {
        w.note = `${done} of ${today.length} fittings done today.`;
        if (done === today.length) w.status = "Done";
      }
    }
    log(s, "Ruth Carroll", `Fitted ${e.name}: ${f.notes}`, { kind: "fitting", id: f.id }, "ok");
  });
}

export function noShow(fittingId: string) {
  commit((s) => {
    const f = byId(s.fittings, fittingId)!;
    f.status = "No show";
    addTask(s, `Rebook ${personName(s, f.employeeId) || byId(s.employees, f.employeeId)?.name} for a fitting`, "ruth", 2, { kind: "fitting", id: f.id }, "Ruth Carroll");
  });
}

/* ── portal: onboarding, stockroom, requests ─────────────────────────────── */

export type Selection = { garmentId: string; size: string; qty: number };

/** Split a starter's selection into what the property's stockroom can give and what must be ordered. */
export function planFromStock(s: DVState, propertyId: string, sel: Selection[]): RequestLine[] {
  const lines: RequestLine[] = [];
  const used: Record<string, number> = {};
  sel.forEach((x) => {
    const g = garment(s, x.garmentId);
    const st = s.stock.find((k) => k.owner === "Customer" && k.propertyId === propertyId && k.garmentId === x.garmentId && k.size === x.size && available(k) - (used[k.id] || 0) > 0);
    let left = x.qty;
    if (st) {
      const take = Math.min(left, available(st) - (used[st.id] || 0));
      used[st.id] = (used[st.id] || 0) + take;
      lines.push({ garmentId: x.garmentId, colour: st.colour, size: x.size, qty: take, fromStockId: st.id });
      left -= take;
    }
    if (left > 0) lines.push({ garmentId: x.garmentId, colour: g.colours[0], size: x.size, qty: left });
  });
  return lines;
}

export function submitStarter(employeeId: string, sel: Selection[], manual: boolean): string {
  return commit((s) => {
    const e = byId(s.employees, employeeId)!;
    const open = s.requests.find((r) => r.employeeId === e.id && r.status === "Awaiting approval");
    const lines = planFromStock(s, e.propertyId, sel);
    if (open) {
      open.lines = lines;
      return open.id;
    }
    const id = nextNumber(s.requests.map((r) => r.id), "PR-", 2092);
    s.requests.unshift({ id, propertyId: e.propertyId, employeeId: e.id, kind: "New starter", lines, status: "Awaiting approval", raisedBy: e.name, raisedAt: now(), note: manual ? "Sizes entered by hand" : "Sizes from Swan" });
    e.status = "Awaiting approval";
    sel.forEach((x) => (e.sizes = { ...e.sizes, [garment(s, x.garmentId).category]: x.size }));
    e.manualSize = manual;
    const fromStock = lines.filter((l) => l.fromStockId).reduce((a, l) => a + l.qty, 0);
    log(s, e.name, `Chose a uniform in the portal: ${fromStock} from the stockroom, ${lines.filter((l) => !l.fromStockId).reduce((a, l) => a + l.qty, 0)} to order. Waiting for approval.`, { kind: "request", id }, "info");
    return id;
  });
}

/** A property manager approves a request. Stockroom items are reserved; the rest becomes a DV order in the Client Desk. */
export function approveRequest(requestId: string, by: string): string | undefined {
  return commit((s) => {
    const r = byId(s.requests, requestId)!;
    if (r.status !== "Awaiting approval") return r.orderId;
    r.status = "Approved";
    r.decidedBy = by;
    r.decidedAt = now();
    r.lines.filter((l) => l.fromStockId).forEach((l) => {
      const st = byId(s.stock, l.fromStockId)!;
      st.reserved += l.qty;
      s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId: st.id, kind: "Reserve", qty: l.qty, note: `Reserved for ${r.employeeId ? byId(s.employees, r.employeeId)!.name : r.id}`, ref: r.id, who: by });
    });
    const buy = r.lines.filter((l) => !l.fromStockId);
    const prop = byId(s.properties, r.propertyId)!;
    const cl = byId(s.clients, prop.clientId)!;
    const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
    if (buy.length) {
      const id = nextNumber(s.orders.map((o) => o.id), "SO-", 5511);
      const agr = s.agreements.find((a) => a.clientId === cl.id);
      const lines: OrderLine[] = buy.map((l, i) => {
        const g = garment(s, l.garmentId);
        const price = agr?.lines.find((x) => x.garmentId === g.id)?.price ?? g.price;
        return { id: "l" + (i + 1), garmentId: g.id, colour: l.colour, size: l.size, qty: l.qty, unitPrice: price, customisation: g.id === "LGH-JKT" ? "Loughmere crest" : "None", sku: `${g.id}-${l.size.replace(/\s/g, "")}` };
      });
      const o: Order = {
        id, clientId: cl.id, propertyId: prop.id, source: "Portal", requestId: r.id, lines, status: "Approved", createdAt: now(), approvedBy: by,
        zedonk: { state: "none", attempts: 0 }, deliverTo: prop.deliveryAddress, flags: [],
        history: [{ at: now(), text: `Raised from portal request ${r.id}`, who: r.raisedBy }, { at: now(), text: "Approved in the portal", who: by }],
      };
      // Fill from Ballymount stock where we hold it.
      o.lines.forEach((l) => {
        const st = s.stock.find((x) => x.owner === "DV" && x.garmentId === l.garmentId && x.size === l.size && available(x) > 0);
        if (st) {
          const take = Math.min(available(st), l.qty);
          st.reserved += take;
          l.fromStock = take;
          s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId: st.id, kind: "Reserve", qty: take, note: `Reserved for ${id}`, ref: id, who: "Client Desk Agent" });
        }
      });
      s.orders.unshift(o);
      r.orderId = id;
      r.status = "Ordered";
      const n = lines.reduce((a, l) => a + l.qty, 0);
      const cid = "cm-" + r.id.toLowerCase();
      if (!byId(s.comms, cid)) {
        s.comms.unshift({
          id: cid, messageId: `<${r.id}@portal.dvprofessional.ie>`, fromName: by, fromEmail: "portal", clientId: cl.id, propertyId: prop.id,
          subject: `${r.kind} request ${r.id}${e ? " for " + e.name : ""}`, body: `${by} approved ${r.id} in the ${prop.name} portal.\n\n${r.lines.map((l) => `${l.qty} × ${garment(s, l.garmentId).name}, ${l.size}${l.fromStockId ? " (from the property stockroom)" : ""}`).join("\n")}`,
          receivedAt: now(), channel: "Portal", category: "Replenishment order", priority: "Normal", dept: "Client services", assignee: "ciara",
          suggested: `Fulfil ${id}: ${n} item${n > 1 ? "s" : ""}, ${lines.filter((l) => l.fromStock).length ? "part from Ballymount stock" : "to order"}`, confidence: 1, status: "Routed", routedBy: "agent", orderId: id,
        });
      }
      addTask(s, `Pick ${n} item${n > 1 ? "s" : ""} for ${id} (${prop.name}${e ? ", " + e.name : ""})`, "paul", 2, { kind: "order", id }, "Uniform Management Agent");
      if (lines.some((l) => (l.fromStock || 0) < l.qty)) addTask(s, `Order the shortfall on ${id} from the supplier`, "tomas", 2, { kind: "order", id }, "Uniform Management Agent");
      log(s, "Client Desk Agent", `${r.id} approved by ${by}: ${id} created with ${n} item${n > 1 ? "s" : ""}, written to Zedonk on approval`, { kind: "order", id }, "ok");
      const zr = "ZD-SO-" + (30200 + (parseInt(id.slice(3), 10) - 5500));
      o.zedonk = { state: "synced", ref: zr, attempts: 1, lastAt: now() };
      o.history.push({ at: now(), text: `Written to Zedonk as ${zr} (simulated)`, who: "Zedonk (simulated)" });
    }
    if (r.lines.some((l) => l.fromStockId)) addTask(s, `Issue the stockroom items for ${r.id} at ${prop.name}`, "ciara", 3, { kind: "request", id: r.id }, "Uniform Management Agent");
    if (e) e.status = "Approved";
    log(s, by, `Approved ${r.id}${e ? " for " + e.name : ""}`, { kind: "request", id: r.id }, "ok");
    return r.orderId;
  });
}

export function rejectRequest(requestId: string, by: string) {
  commit((s) => {
    const r = byId(s.requests, requestId)!;
    if (r.status !== "Awaiting approval") return;
    r.status = "Rejected";
    r.decidedBy = by;
    r.decidedAt = now();
    const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
    if (e) e.status = "Choosing";
    log(s, by, `Declined ${r.id}`, { kind: "request", id: r.id }, "warn");
  });
}

/** Hand a reserved stockroom garment to the wearer: physical and reserved stock each fall by one and the allocation is made. */
export function issueFromStock(requestId: string, by: string) {
  commit((s) => {
    const r = byId(s.requests, requestId)!;
    const e = r.employeeId ? byId(s.employees, r.employeeId) : undefined;
    r.lines.filter((l) => l.fromStockId).forEach((l) => {
      const st = byId(s.stock, l.fromStockId)!;
      const issued = s.allocations.some((a) => a.ref === r.id && a.garmentId === l.garmentId);
      if (issued || st.reserved < l.qty) return;
      st.onHand -= l.qty;
      st.reserved -= l.qty;
      s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId: st.id, kind: "Issue", qty: l.qty, note: `Issued to ${e?.name || r.id}`, ref: r.id, who: by });
      if (e) s.allocations.push({ id: uid(s, "al"), employeeId: e.id, garmentId: l.garmentId, colour: l.colour, size: l.size, qty: l.qty, issuedAt: now(), source: "Property stock", status: "Issued", ref: r.id });
    });
    s.tasks.filter((t) => t.ref?.id === r.id && /Issue the stockroom/.test(t.title)).forEach((t) => (t.status = "Done"));
    if (e) {
      const role = byId(s.roles, e.roleId)!;
      const has = role.entitlement.every((en) => s.allocations.filter((a) => a.employeeId === e.id && a.garmentId === en.garmentId && a.status === "Issued").reduce((x, a) => x + a.qty, 0) >= en.qty);
      e.status = has ? "Active" : "Issued";
    }
    log(s, by, `Issued stockroom garments for ${r.id}${e ? " to " + e.name : ""}`, { kind: "request", id: r.id }, "ok");
  });
}

/** The DV order arrives at the property and is handed out. */
export function deliverOrder(orderId: string, by = "Paul Whelan") {
  commit((s) => {
    const o = byId(s.orders, orderId)!;
    if (o.status === "Delivered") return;
    o.status = "Delivered";
    o.history.push({ at: now(), text: "Delivered", who: by });
    o.lines.forEach((l) => {
      if (!l.fromStock) return;
      const st = s.stock.find((x) => x.owner === "DV" && x.garmentId === l.garmentId && x.size === l.size && x.reserved >= l.fromStock!);
      if (st) {
        st.onHand -= l.fromStock;
        st.reserved -= l.fromStock;
        s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId: st.id, kind: "Issue", qty: l.fromStock, note: `Dispatched on ${o.id}`, ref: o.id, who: by });
      }
    });
    const r = o.requestId ? byId(s.requests, o.requestId) : undefined;
    const e = r?.employeeId ? byId(s.employees, r.employeeId) : undefined;
    if (e) {
      o.lines.forEach((l) => s.allocations.push({ id: uid(s, "al"), employeeId: e.id, garmentId: l.garmentId, colour: l.colour, size: l.size, qty: l.qty, issuedAt: now(), source: "DV order", status: "Issued", ref: o.id }));
      const role = byId(s.roles, e.roleId)!;
      const has = role.entitlement.every((en) => s.allocations.filter((a) => a.employeeId === e.id && a.garmentId === en.garmentId).reduce((x, a) => x + a.qty, 0) >= en.qty);
      e.status = has ? "Active" : "Issued";
    }
    s.tasks.filter((t) => t.ref?.id === o.id).forEach((t) => (t.status = "Done"));
    log(s, by, `${o.id} delivered to ${byId(s.properties, o.propertyId)!.name}`, { kind: "order", id: o.id }, "ok");
  });
}

export function dispatchOrder(orderId: string) {
  commit((s) => {
    const o = byId(s.orders, orderId)!;
    if (o.status === "Draft" || o.status === "Dispatched" || o.status === "Delivered") return;
    o.status = "Dispatched";
    o.history.push({ at: now(), text: "Dispatched from Ballymount", who: "Paul Whelan" });
    log(s, "Paul Whelan", `Dispatched ${o.id}`, { kind: "order", id: o.id }, "ok");
  });
}

export function stockReturn(stockId: string, qty: number, by: string, note = "Returned, awaiting inspection") {
  commit((s) => {
    const st = byId(s.stock, stockId)!;
    st.inspection += qty;
    s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId, kind: "Return", qty, note, who: by });
  });
}

export function inspect(stockId: string, ok: boolean, by: string) {
  commit((s) => {
    const st = byId(s.stock, stockId)!;
    if (!st.inspection) return;
    st.inspection -= 1;
    if (ok) st.onHand += 1;
    else st.damaged += 1;
    s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId, kind: "Inspect", qty: 1, note: ok ? "Passed inspection, back on the shelf" : "Damaged, set aside", who: by });
  });
}

export function adjustStock(stockId: string, delta: number, by: string, note: string) {
  commit((s) => {
    const st = byId(s.stock, stockId)!;
    if (st.onHand + delta < st.reserved) return;
    st.onHand += delta;
    s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId, kind: "Adjust", qty: delta, note, who: by });
  });
}

export function reserveStock(stockId: string, by: string) {
  commit((s) => {
    const st = byId(s.stock, stockId)!;
    if (available(st) < 1) return;
    st.reserved += 1;
    s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId, kind: "Reserve", qty: 1, note: "Held by hand", who: by });
  });
}

export function releaseStock(stockId: string, by: string) {
  commit((s) => {
    const st = byId(s.stock, stockId)!;
    if (st.reserved < 1) return;
    st.reserved -= 1;
    s.moves.unshift({ id: uid(s, "mv"), at: now(), stockId, kind: "Release", qty: 1, note: "Released", who: by });
  });
}

export function submitBasket(propertyId: string, lines: Selection[], by: string, kind: PortalRequest["kind"] = "Basket"): string {
  return commit((s) => {
    const id = nextNumber(s.requests.map((r) => r.id), "PR-", 2092);
    s.requests.unshift({ id, propertyId, kind, lines: lines.map((l) => ({ garmentId: l.garmentId, colour: garment(s, l.garmentId).colours[0], size: l.size, qty: l.qty })), status: "Awaiting approval", raisedBy: by, raisedAt: now() });
    log(s, by, `Raised ${kind.toLowerCase()} request ${id} in the portal`, { kind: "request", id }, "info");
    return id;
  });
}

export function leaverRecovery(employeeId: string, by: string) {
  commit((s) => {
    const e = byId(s.employees, employeeId)!;
    s.allocations.filter((a) => a.employeeId === e.id && a.status === "Issued").forEach((a) => {
      a.status = "Awaiting inspection";
      const st = s.stock.find((k) => k.owner === "Customer" && k.propertyId === e.propertyId && k.garmentId === a.garmentId && k.size === a.size);
      if (st) st.inspection += a.qty;
      else s.stock.push({ id: uid(s, "st"), owner: "Customer", propertyId: e.propertyId, garmentId: a.garmentId, colour: a.colour, size: a.size, onHand: 0, reserved: 0, inspection: a.qty, damaged: 0 });
    });
    e.status = "Left";
    s.tasks.filter((t) => t.ref?.id === e.id).forEach((t) => (t.status = "Done"));
    log(s, by, `${e.name} has left. Garments returned to the stockroom for inspection.`, { kind: "employee", id: e.id }, "ok");
  });
}

/* ── integrations ────────────────────────────────────────────────────────── */

export function setFailNext(id: IntegrationId, on: boolean) {
  commit((s) => {
    byId(s.integrations, id)!.failNext = on;
  });
}

export function syncNow(id: IntegrationId): boolean {
  return commit((s) => {
    const z = byId(s.integrations, id)!;
    if (z.state === "Pending adoption") return false;
    if (z.failNext) {
      z.failNext = false;
      z.history.unshift({ at: now(), text: "Sync failed: timed out after 30 seconds (simulated). Nothing changed.", ok: false });
      log(s, z.name + " (simulated)", "Sync failed. Nothing changed; safe to retry.", undefined, "bad");
      return false;
    }
    z.lastSync = now();
    z.history.unshift({ at: now(), text: "Sync complete, no changes (simulated)", ok: true });
    return true;
  });
}

/* ── tasks and agents ────────────────────────────────────────────────────── */

export function toggleTask(taskId: string) {
  commit((s) => {
    const t = byId(s.tasks, taskId)!;
    t.status = t.status === "Open" ? "Done" : "Open";
  });
}

export function setSuggestion(id: string, state: "Done" | "Dismissed", result?: string) {
  commit((s) => {
    const x = byId(s.suggestions, id)!;
    x.state = state;
    if (result) x.result = result;
  });
}

/* ── what needs Charlie (Home, island, brief) ────────────────────────────── */

export type Need = { key: string; title: string; detail: string; ref: { kind: RefKind; id: string }; tone: "bad" | "warn" | "info"; module: string };

export function needsCharlie(s: DVState): Need[] {
  const out: Need[] = [];
  const hero = byId(s.comms, "cm-mw-0812");
  const heroOrder = hero?.orderId ? byId(s.orders, hero.orderId) : undefined;
  if (hero && (!heroOrder || heroOrder.status === "Draft")) out.push({ key: "merriwell", title: "Merriwell order to approve", detail: heroOrder ? `${heroOrder.id} drafted, ${heroOrder.flags.length} field${heroOrder.flags.length === 1 ? "" : "s"} to confirm` : "Hannah asked for 3 navy Larson jackets at 08:12", ref: heroOrder ? { kind: "order", id: heroOrder.id } : { kind: "comm", id: hero.id }, tone: "warn", module: "desk" });
  const failed = s.orders.find((o) => o.zedonk.state === "failed");
  if (failed) out.push({ key: "zedonk-" + failed.id, title: `${failed.id} did not reach Zedonk`, detail: "Simulated 503. Retry is safe: it cannot create a second order.", ref: { kind: "order", id: failed.id }, tone: "bad", module: "desk" });
  if (!s.versions.some((v) => v.garmentId === "ASH-JKT" && v.status === "Approved")) out.push({ key: "sample", title: "Ashbourne jacket sample is late", detail: "Heather piping 9 days late. v3 ready to show Elaine.", ref: { kind: "project", id: "PRJ-1041" }, tone: "bad", module: "projects" });
  s.approvals.filter((a) => a.status === "Awaiting Charlie").forEach((a) => out.push({ key: a.id, title: a.title, detail: a.amount ? eur(a.amount) + " · " + a.kind : a.kind, ref: { kind: "approval", id: a.id }, tone: a.kind === "Margin exception" ? "warn" : "info", module: "approvals" }));
  const cap = capacity(s, "res-alt", 1);
  if (cap.over) out.push({ key: "capacity", title: `Dublin alterations ${cap.over}h over next week`, detail: `${cap.committed} committed of ${cap.available} available`, ref: { kind: "batch", id: "PB-118" }, tone: "warn", module: "production" });
  return out;
}
