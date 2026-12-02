/* Agents › Org chart seed for DVProfessional Uniforms: luxury corporate uniforms designed at the
   studio in Fashion City, Ballymount, Dublin 24, made with partners in Guimarães and Łódź,
   and fitted on site at each client property. All clients and figures are demonstration data.

   Same schema as the org chart design, so its original data can be pasted in:
   DEPTS, ORCH, AGENTS (built with A), EX, ACT, SCENARIOS and DATA.
   Pulse adds a few optional fields, all safe to leave out:
   - DEPTS[].lead: the team lead's id when it is not the team's own id.
   - shape, tint on any agent: its AgentFace. An agent whose id is an AGENT_DEFS id
     takes that agent's real shape and tint, and Message opens its chat in Agents › Team.
   - ask on any other agent: what its Message button asks Helios instead.
   Team colours are the agent tints in FACE_TINTS, so the chart adds no new colours. */
import { AGENT_DEFS, FACE_SHAPES, FACE_TINTS } from "./data";

const TINT = Object.fromEntries(FACE_TINTS.map((t) => [t[1], { tint: t[0], color: t[2] }]));
const REAL = Object.fromEntries(AGENT_DEFS.map((a) => [a.id, a]));
/* A real agent's role comes from AGENT_DEFS; the second value only shows if that id is missing. */
const roleOf = (id, fallback) => (REAL[id] && REAL[id].role) || fallback;

/* Left to right as the business runs: your office, then a client from the first email to the final fitting. */
export const DEPTS = [
  { id: "office", short: "Office", name: "Owner's office", lead: "briefing", ...TINT.Lemon },
  { id: "desk", short: "Client Desk", name: "Client Desk", ...TINT.Sky },
  { id: "sales", short: "Commercial", name: "Sales & Commercial", lead: "commercial", ...TINT.Tangerine },
  { id: "studio", short: "Studio", name: "Studio & Operations", lead: "ops", ...TINT.Violet },
  { id: "production", short: "Production", name: "Production & Delivery", ...TINT.Coral },
  { id: "uniforms", short: "Uniforms", name: "Fittings & Uniforms", ...TINT.Mint },
];

const leadOf = (dept) => {
  const d = DEPTS.find((x) => x.id === dept);
  return d ? d.lead || d.id : dept;
};

export const STATUS = { live: "Live", idle: "Idle", approval: "Waiting on a person", planned: "Planned" };

export const ORCH = {
  id: "orch", kind: "orch", dept: null, name: "Helios", status: "live",
  role: "Routes every signal to the right team",
  summary: "Reads every email, portal request and sync as it lands, decides which team owns it and hands it over with the record attached. It tracks each one to done. Anything that writes to a client, commits a price, raises a purchase order or changes Zedonk waits for a person.",
  triggers: ["Email to orders@ or hello@", "A request from a client portal", "A Zedonk, Sage or Swan update", "The 02:00 sweep and the 07:00 briefing", "A team lead escalates"],
  tools: ["Outlook", "Zedonk", "Sage", "Swan", "Excel", "Portal"],
  outputs: "A routed task with an owner, a due time and the record it belongs to.",
  gate: "Client emails, prices, purchase orders and writes to Zedonk always wait for Charlie or the owner of the work.",
  handoffs: [],
  shape: "wide-eyed", tint: TINT.Lime.tint,
};

/* What the orchestrator does, for its card. */
export const DUTIES = [
  ["Reads every email, portal request and sync", "M4 6h16v12H4z M4 7l8 6 8-6"],
  ["Routes each task to the team that owns it", "M16 3h5v5 M4 20 21 3 M21 16v5h-5 M15 15l6 6 M4 4l5 5"],
  ["Holds anything client-facing for your yes", "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z M9 12l2 2 4-4"],
];

const A = (id, dept, name, role, status, summary, triggers, tools, outputs, handoffs, gate, extra) => {
  const real = REAL[id];
  return {
    id, dept, kind: id === leadOf(dept) ? "head" : "sub", name, role, status, summary, triggers, tools, outputs,
    handoffs: handoffs || [], gate: gate || "",
    shape: (extra && extra.shape) || (real && real.shape) || "",
    tint: (extra && extra.tint) || (real && real.tint) || "",
    ...(extra || {}),
  };
};

export const AGENTS = [
  /* Owner's office */
  A("briefing", "office", "Executive Intelligence", roleOf("briefing", "Prepares your daily briefing and answers business questions from linked records"), "idle",
    "Reads orders, production, approvals and Sage overnight and posts the 07:00 briefing to Home. This morning it put four decisions in front of you, led by the delayed Ashbourne jacket sample and the Kilcarra margin, and left the rest with the teams.",
    ["Every weekday at 07:00", "A team lead escalates overnight"], ["Tasks", "Approvals", "Zedonk", "Sage"],
    "One briefing with at most three things that need you, each with one action.", ["office.approvals", "office.report"]),
  A("office.approvals", "office", "Approval Router", "Sends each decision to the right person", "live",
    "Runs every request through the approval rules: prices, margins and purchase commitments go to Charlie, sample sign-off to Deborah, capacity moves to Laya. Each decision is written as the person who made it.",
    ["An approval is raised", "A request sits unanswered for 4 hours"], ["Approvals", "Tasks", "Outlook"],
    "Each request in the right queue, with its owner and due time.", ["briefing"],
    "It routes requests. Only a person approves them.", { ask: "What needs my decision today?" }),
  A("office.report", "office", "Weekly Report", "Writes Monday's management one-pager", "idle",
    "Pulls last week's orders, production and margin from every team, flags anything that moved more than 10% and sends one page to Charlie, Deborah and Laya before Monday's meeting.",
    ["Mondays at 08:00"], ["Zedonk", "Sage", "Tasks", "Outlook"],
    "A one-page report filed against the week.", ["sales.sage"], "",
    { ask: "Which milestones slipped last week?" }),
  A("office.decisions", "office", "Decision Packs", "Puts the facts behind each big call on one page", "approval",
    "Builds the pack behind each decision that needs Charlie. The Kilcarra Golf Resort proposal at €38,400 sits at 31.2% against a 38% threshold, so the pack shows the costing line by line and the way back to 38.6%.",
    ["A proposal falls below the margin threshold", "A purchase commitment over €10,000"], ["Zedonk", "Sage", "Files"],
    "A one-page decision pack with the numbers and a recommendation.", ["briefing", "sales.margin"],
    "Prices and margins are set by Charlie. The agent only proposes them.", { ask: "Why is the Kilcarra margin below threshold?" }),

  /* Client Desk */
  A("desk", "desk", "Client Desk Agent", roleOf("desk", "Classifies incoming email, extracts orders and drafts replies"), "live",
    "Reads orders@, hello@ and the emails clients send to Charlie as they land, sorts each by client and intent, and hands orders to Order Extraction. This morning's Merriwell email for three Larson jackets is now draft order SO-5512, waiting for your yes.",
    ["Email to orders@ or hello@", "A request from a client portal"], ["Outlook", "Zedonk", "Portal"],
    "Every email with a client, an intent and an owner, and a draft order when it is one.", ["desk.orders", "desk.replies"],
    "It never sends to a client. Replies wait for Ciara or Charlie, and nothing is written to Zedonk without a yes."),
  A("desk.orders", "desk", "Order Extraction", "Turns order emails into draft sales orders", "approval",
    "Read Hannah Byrne's 08:12 email from the Merriwell, matched it to LAR-JKT-NVY-W10 and agreement AGR-MW-26, and drafted SO-5512: three navy Larson jackets in UK 10 with crest artwork v3, €444 ex VAT, for two new starters and one replacement.",
    ["An order email lands", "An order sheet is uploaded"], ["Outlook", "Zedonk", "Excel"],
    "A draft sales order with catalogue items, agreed prices and the delivery address.", ["desk.replies", "uniforms"],
    "Nothing is written to Zedonk until you approve the order.", { ask: "What is in SO-5512?" }),
  A("desk.replies", "desk", "Reply Drafts", "Drafts replies in DV's own voice", "live",
    "Drafts the reply to each client email with the facts filled in: order number, delivery date and anything still needed. The Merriwell reply confirming SO-5512 is drafted and parked for Ciara.",
    ["An email needs a reply", "An order is confirmed"], ["Outlook", "Zedonk"],
    "A reply draft beside the email, ready to send.", ["desk"],
    "Nothing goes to a client until a person presses send.", { ask: "Which client emails are waiting on a reply?" }),
  A("desk.portal", "desk", "Portal Requests", "Handles requests from client portals", "live",
    "Picks up new starter and replacement requests from client portals and routes them for manager approval. Darragh Kenny's request at Loughmere House is with Declan Moore, the Front Office Manager.",
    ["A portal request is raised", "A manager approves a request"], ["Portal", "Swan", "Tasks"],
    "A request with the wearer, the role entitlement and the approver.", ["uniforms", "uniforms.onboarding"], "",
    { ask: "Which portal requests are waiting on a manager?" }),

  /* Sales & Commercial */
  A("commercial", "sales", "Commercial Assistant", roleOf("commercial", "Drafts quotes from Zedonk costings and flags margin exceptions"), "approval",
    "Drafts quotes from Zedonk costings and checks the margin on every line. Ashbourne Manor came in at €15,300 and 43.1%. The Kilcarra Golf Resort proposal at €38,400 is at 31.2% against a 38% threshold, so it is with Charlie.",
    ["A proposal is started", "A costing changes in Zedonk"], ["Zedonk", "Sage", "Files"],
    "A priced proposal with its indicative margin, and any exception flagged.", ["sales.proposals", "sales.margin"],
    "It never commits a price. Charlie approves anything below threshold."),
  A("sales.proposals", "sales", "Proposal Builder", "Writes proposals from the costing", "idle",
    "Builds each proposal from the collection, the costing and the delivery model: ready-to-wear, customised or bespoke. OPP-2207 for Ashbourne Manor was won on Q-3318. The revised Kilcarra proposal, Q-3324, waits on the margin decision.",
    ["An opportunity reaches proposal stage", "Oscar asks for a revision"], ["Zedonk", "Files", "Outlook"],
    "A proposal page with scope, price, timeline and terms.", ["commercial", "office.decisions"],
    "Proposals go out from Oscar or Charlie, never from the agent.", { ask: "Which proposals are waiting to go out?" }),
  A("sales.margin", "sales", "Margin Check", "Checks every quote against the margin floor", "approval",
    "Compares each line's price with its Zedonk costing, partner prices and embroidery. Kilcarra is at 31.2% against 38%. Holding the price and moving the waistcoats to the Finn ready-to-wear base takes it to 38.6%.",
    ["A quote is drafted", "A partner price changes"], ["Zedonk", "Sage"],
    "A margin per line and a flag on anything under the floor.", ["office.decisions", "commercial"],
    "Margins below the floor wait for Charlie.", { ask: "Why is the Kilcarra margin below threshold?" }),
  A("sales.pipeline", "sales", "Pipeline Watch", "Keeps Oscar's opportunities moving", "live",
    "Watches every opportunity from first enquiry to won. Brennock Hall's 120-wearer refresh is booking its creative consultation with Deborah, and the Corrig Bay spa proposal goes out this week.",
    ["A new enquiry lands", "An opportunity sits still for 7 days"], ["Outlook", "Tasks", "Calendar"],
    "A next step and a date on every open opportunity.", ["sales.proposals", "desk"], "",
    { ask: "What is in Oscar's pipeline this month?" }),
  A("sales.sage", "sales", "Sage Reconciler", "Matches invoices and payments in Sage", "idle",
    "Matches each Sage invoice to its order and each payment to its invoice, and lists anything it can't explain for Gráinne. The Lisvane Retail query on INV-7781 for €2,180 is with her, checked against the SO-5509 dispatch.",
    ["New Sage entries at 06:00", "A client queries an invoice"], ["Sage", "Zedonk", "Outlook"],
    "A reconciled ledger and a short query list for Gráinne.", ["commercial", "briefing"],
    "Credit notes and write-offs are made by Gráinne.", { ask: "What is the Lisvane Retail invoice query?" }),

  /* Studio & Operations */
  A("ops", "studio", "Operations Coordinator", roleOf("ops", "Finds missing owners, late milestones and dependencies, and creates tasks to review"), "live",
    "Walks every project for missing owners, late milestones and work waiting on something else. It found Dublin alterations 12 hours over next week, and the Ashbourne jacket sample is the one dependency holding a fitting day.",
    ["A milestone slips", "A task has no owner by 17:00"], ["Tasks", "Calendar", "Zedonk", "Excel"],
    "A task to review for every gap, with a suggested owner.", ["studio.samples", "studio.capacity", "production"],
    "Tasks are suggestions until Laya or the owner accepts them."),
  A("studio.samples", "studio", "Sample Tracker", "Follows every sample round to sign-off", "approval",
    "Tracks DV-ASH-JKT from v1 to sign-off. v2 is delayed: the heather piping is late from the mill and the client review slipped six days. v3, finished with Ave Tailoring's in-stock cord, is ready to show Elaine, and approving it marks the design ready.",
    ["A sample is sent or received", "A review date slips"], ["Zedonk", "Tasks", "Files"],
    "Each sample round with its status, reviewer and next date.", ["ops", "production"],
    "Only Deborah signs off a sample.", { ask: "Where is the Ashbourne jacket sample?" }),
  A("studio.capacity", "studio", "Capacity Planner", "Balances the Dublin alterations hours", "approval",
    "Next week the Dublin alterations team has 80 hours available and 92 committed. It proposes moving the 12 hours of Wexley banqueting jackets, due in three weeks, to the following week, so Ashbourne pre-fit and the Merriwell sleeves keep their dates.",
    ["Committed hours pass available hours", "A new alteration job is booked"], ["Calendar", "Tasks", "Zedonk"],
    "A plan that fits the week, with the jobs it moved.", ["ops", "uniforms.fittings"],
    "Laya or Charlie confirms. Client dates never move on their own.", { ask: "Can we rebalance next week's alterations?" }),
  A("studio.patterns", "studio", "Pattern Files", "Keeps patterns and size sets in order", "idle",
    "Files each pattern Marek digitises against its catalogue item and grade set, and sends the right version to Ave Tailoring Atelier or Szwalnia Wisła with the tech pack.",
    ["A pattern is digitised", "A tech pack is requested"], ["Files", "Zedonk"],
    "A current pattern and tech pack on every production style.", ["production.partners"], "",
    { ask: "Which patterns changed this week?" }),
  A("studio.excel", "studio", "Excel Import", "Brings the old order sheets in, checked line by line", "idle",
    "Reads the legacy Excel order sheets, checks every line against the catalogue and the wearer register, and holds anything that does not match for Ciara to look at before it lands.",
    ["An Excel sheet is uploaded", "Fridays at 18:00"], ["Excel", "Zedonk"],
    "Clean order lines, and a short list of rows to check.", ["desk.orders"], "",
    { ask: "Which order sheets are still in Excel?" }),

  /* Production & Delivery */
  A("production", "production", "Production Coordinator", roleOf("production", "Watches material delays, partner risks and capacity, and proposes recovery"), "live",
    "Watches every batch at Ave Tailoring Atelier in Guimarães, Szwalnia Wisła in Łódź and the Dublin studio. PB-118 jackets for Ashbourne stay locked until the sample, commercial sign-off and quantities are all in. PB-119 trousers are cutting this week.",
    ["A partner updates a batch", "A material date moves"], ["Zedonk", "Outlook", "Tasks"],
    "A batch plan with dates, risks and a recovery option when something moves.", ["production.partners", "production.materials", "studio.capacity"],
    "Purchase orders and partner commitments wait for Charlie."),
  A("production.partners", "production", "Partner Watch", "Keeps in step with the partners in Portugal and Poland", "live",
    "Reads each update from Ave Tailoring Atelier and Szwalnia Wisła, checks it against the batch plan and tells Tomás when a date moves. It drafted the chase to Ave Tailoring Atelier for the heather piping date.",
    ["A partner email or update", "A batch date is 7 days away"], ["Outlook", "Zedonk"],
    "Each batch's latest date, and a draft to the partner when one is needed.", ["production", "production.materials"],
    "Messages to partners go out from Tomás.", { ask: "When does PB-118 start in Guimarães?" }),
  A("production.materials", "production", "Material Tracker", "Follows fabric and trims from mill to workroom", "live",
    "Tracks the navy wool barathea, the heather-blue piping and the horn buttons for Ashbourne Heritage. The mill moved the piping by 9 days, which is what delayed sample v2. Air freight would win back 6 of them for €1,240, on PO-6121 for Charlie.",
    ["A mill confirms a date", "A trim is late for a sample or batch"], ["Zedonk", "Outlook"],
    "A date on every fabric and trim, and the batches each one holds up.", ["studio.samples", "production"], "",
    { ask: "When does the heather piping arrive?" }),
  A("production.dispatch", "production", "Dispatch", "Books deliveries to client properties", "live",
    "Plans each delivery with Paul: what goes, to which property and which entrance. SO-5512 goes to the Merriwell's staff entrance once the jackets are embroidered.",
    ["An order is ready to ship", "A delivery date is confirmed"], ["Zedonk", "Outlook", "Calendar"],
    "A booked delivery with a date and a packing list.", ["uniforms", "desk.replies"], "",
    { ask: "Which deliveries go out this week?" }),
  A("rollout", "production", "Ashbourne rollout", roleOf("rollout", "Operations, production and commercial working the Ashbourne Manor rollout"), "live",
    "Three agents working one project: PRJ-1041 for Ashbourne Manor Hotel, 60 wearers in the Ashbourne Heritage collection. The jacket sample is the one thing holding the first fitting day. PB-119 trousers are cutting in Łódź.",
    ["A rollout milestone is due", "PB-118, PB-119 or PB-120 moves"], ["Zedonk", "Tasks", "Calendar"],
    "One rollout plan from sample to fitting day, with the next decision named.", ["uniforms.fittings", "briefing"],
    "Production starts only after commercial sign-off and confirmed quantities."),

  /* Fittings & Uniforms */
  A("uniforms", "uniforms", "Uniform Management Agent", roleOf("uniforms", "Tracks entitlements, sizing and stock, and suggests replenishment"), "live",
    "Keeps every wearer's entitlement, size and garments in one place. For Darragh Kenny at Loughmere House it found one eligible 40R jacket in the stockroom, reserved it and drafted PR-2093 for 2 shirts and 2 pairs of trousers.",
    ["A new starter or leaver", "Stock for a role drops below its level"], ["Swan", "Zedonk", "Portal"],
    "Each wearer's kit, with what is issued, reserved and still to order.", ["uniforms.sizing", "uniforms.replenish", "uniforms.onboarding"],
    "Purchase requests wait for the client manager's approval."),
  A("uniforms.sizing", "uniforms", "Swan Sizing", "Brings Swan size recommendations onto each wearer", "live",
    "Matches every Swan recommendation to the wearer and the garment. Darragh Kenny is a 40R jacket, a 15.5 shirt and 32R trousers. For Ashbourne, 52 of 60 staff are measured and Ruth is sending the last 8 invites.",
    ["Swan returns a recommendation", "A wearer is added"], ["Swan", "Zedonk"],
    "A confirmed size per garment for every wearer.", ["uniforms", "uniforms.fittings"], "",
    { ask: "Which Ashbourne wearers still need a size?" }),
  A("uniforms.replenish", "uniforms", "Replenishment", "Suggests reorders before a property runs short", "idle",
    "Compares each property's stock with its wearers and entitlements. The Merriwell's 46 wearers are covered once SO-5512 lands, Corrig Bay's 38 are covered to January, and St Fiacre's Clinic is due a tunic top-up.",
    ["Mondays at 09:00", "A garment is issued"], ["Zedonk", "Portal"],
    "A suggested reorder per property, priced at the agreement.", ["desk.orders", "commercial"],
    "Reorders go to the client for approval first.", { ask: "Which properties need a reorder?" }),
  A("uniforms.onboarding", "uniforms", "New Starters", "Kits out new starters from their role", "approval",
    "Builds each new starter's kit from the role entitlement. Darragh Kenny starts at Loughmere House next Monday as Front of House: 1 jacket, 2 shirts and 2 pairs of trousers. The jacket is reserved, and PR-2093 for the other four waits for Declan Moore.",
    ["A portal new starter request", "A start date is 7 days away"], ["Portal", "Swan", "Zedonk"],
    "A reserved kit, a purchase request for the rest and a fulfilment task.", ["uniforms", "production.dispatch"],
    "Nothing is ordered until the department manager approves.", { ask: "Is Darragh Kenny's kit ready for Monday?" }),
  A("uniforms.fittings", "uniforms", "Fitting Days", "Plans on-site fitting days with Ruth", "idle",
    "Plans each fitting day with Ruth: who is seen when, which sizes to bring and which alterations to book. Today she is at The Merriwell. The two Ashbourne days are about ten weeks out, 30 fittings a day, and depend on the jacket sample.",
    ["A fitting day is booked", "A sample is signed off"], ["Calendar", "Swan", "Tasks"],
    "A fitting schedule, a size kit list and the alterations that follow.", ["studio.capacity", "uniforms"], "",
    { ask: "What is planned for the Ashbourne fitting days?" }),
];

/* Faces: agents without a real Pulse face take their team's tint and a shape no one else in the team has. */
const SHAPES = FACE_SHAPES.map((s) => s[0]);
DEPTS.forEach((d, di) => {
  const team = AGENTS.filter((a) => a.dept === d.id);
  const used = new Set(team.map((a) => a.shape).filter(Boolean));
  let k = di * 5;
  team.forEach((a) => {
    if (!a.tint) a.tint = d.tint;
    if (a.shape) return;
    while (used.has(SHAPES[k % SHAPES.length])) k++;
    a.shape = SHAPES[k % SHAPES.length];
    used.add(a.shape);
    k++;
  });
});

/* What each agent handles, for the inspector. */
export const EX = {
  "orch": ["Routing every new email and request", "Holding drafts for a person's yes", "The 02:00 overnight sweep"],
  "briefing": ["The 07:00 briefing", "What needs Charlie today", "Answers from linked records"],
  "office.approvals": ["Prices and margins to Charlie", "Sample sign-off to Deborah", "Decision history"],
  "office.report": ["Monday's one-pager", "Moves over 10%", "Orders, production and margin"],
  "office.decisions": ["Margin exceptions", "Purchase commitments", "Recovery options"],
  "desk": ["Sorting orders@ and hello@", "Routing by client and intent", "Handing orders on"],
  "desk.orders": ["Order emails", "Catalogue matching", "Agreement prices"],
  "desk.replies": ["Reply drafts", "Order confirmations", "Delivery questions"],
  "desk.portal": ["New starter requests", "Replacement requests", "Manager approvals"],
  "commercial": ["Quotes from Zedonk costings", "Indicative margin", "Price exceptions"],
  "sales.proposals": ["Proposal pages", "Delivery models", "Revisions for Oscar"],
  "sales.margin": ["Margin per line", "Partner price changes", "The margin floor"],
  "sales.pipeline": ["New enquiries", "Consultations", "Next steps for Oscar"],
  "sales.sage": ["Invoice matching", "Payments", "Queries for Gráinne"],
  "ops": ["Missing owners", "Late milestones", "Dependencies between teams"],
  "studio.samples": ["Sample rounds", "Review dates", "Design sign-off"],
  "studio.capacity": ["Dublin alterations hours", "Moving flexible work", "Keeping client dates"],
  "studio.patterns": ["Digitised patterns", "Grade sets", "Tech packs"],
  "studio.excel": ["Legacy order sheets", "Line checks", "Rows to review"],
  "production": ["Batch plans", "Partner risk", "Recovery options"],
  "production.partners": ["Ave Tailoring Atelier", "Szwalnia Wisła", "Partner dates"],
  "production.materials": ["Fabric from the mill", "Trims and piping", "Batches waiting on material"],
  "production.dispatch": ["Delivery bookings", "Packing lists", "Property entrances"],
  "rollout": ["The PRJ-1041 plan", "PB-118, PB-119 and PB-120", "Fitting day readiness"],
  "uniforms": ["Role entitlements", "Reservations and issues", "Missing garments"],
  "uniforms.sizing": ["Swan recommendations", "Size runs", "Wearer size profiles"],
  "uniforms.replenish": ["Stock against wearers", "Suggested reorders", "Agreement prices"],
  "uniforms.onboarding": ["New starter kits", "Purchase requests", "Fulfilment tasks"],
  "uniforms.fittings": ["Fitting schedules", "Size kits", "Alterations after fitting"],
};

/* What each agent is doing now. Live agents with more than one line cycle through them. */
export const ACT = {
  "orch": ["Routing the Merriwell email to the Client Desk", "Sweeping orders@ and hello@", "Holding the SO-5512 reply for Ciara", "Filing a Swan result to Loughmere House"],
  "briefing": ["Next briefing tomorrow at 07:00"],
  "office.approvals": ["Routing the Kilcarra margin to Charlie", "Routing PO-6121 for the air freight to Charlie", "Nudging a request open 4 hours"],
  "office.report": ["Next report Monday at 08:00"],
  "office.decisions": ["Kilcarra decision pack is with Charlie"],
  "desk": ["Sorting this morning's orders@ mail", "Matching an email to the Wexley account", "Handing an order to Order Extraction"],
  "desk.orders": ["SO-5512 is waiting for your yes"],
  "desk.replies": ["Drafting the SO-5512 reply to Hannah", "Answering the Corrig Bay delivery query", "Parking two drafts for Ciara"],
  "desk.portal": ["Darragh Kenny's request is with Declan Moore", "Checking a replacement request from Corrig Bay"],
  "commercial": ["Kilcarra proposal is with Charlie"],
  "sales.proposals": ["Q-3324 for Kilcarra waits on the margin decision"],
  "sales.margin": ["Kilcarra at 31.2%, waiting on Charlie"],
  "sales.pipeline": ["Booking the Brennock Hall consultation with Deborah", "Readying the Corrig Bay spa proposal", "Logging a new enquiry from hello@"],
  "sales.sage": ["Next Sage match at 06:00"],
  "ops": ["Raising the 12 hours over with Laya", "Finding an owner for the Wexley waistcoat costing", "Checking this week's milestones"],
  "studio.samples": ["Sample v3 is ready to show Elaine"],
  "studio.capacity": ["The 12-hour Wexley move is waiting for Laya"],
  "studio.patterns": ["Waiting for a pattern from Marek"],
  "studio.excel": ["Next import Friday at 18:00"],
  "production": ["Checking PB-119 cutting in Łódź", "Holding PB-118 until sign-off", "Comparing partner dates with fitting days"],
  "production.partners": ["Reading an update from Szwalnia Wisła", "The atelier chase is drafted for Tomás", "Checking PB-120 embroidery dates"],
  "production.materials": ["Tracking the heather piping from the mill", "Matching barathea to PB-118", "Checking trims for the PB-120 shirts"],
  "production.dispatch": ["Booking SO-5512 to the Merriwell staff entrance", "Packing the Corrig Bay replenishment", "Planning this week's deliveries with Paul"],
  "rollout": ["Walking PRJ-1041 from sample to fitting day", "Holding PB-118 for sign-off", "Checking the Ashbourne fitting days"],
  "uniforms": ["Reserving a 40R jacket for Darragh Kenny", "Checking the Merriwell's 46 wearers", "Updating Loughmere stock"],
  "uniforms.sizing": ["Matching a Swan result to Darragh Kenny", "52 of 60 Ashbourne staff measured", "Checking a 15.5 shirt against the catalogue"],
  "uniforms.replenish": ["Next check Monday at 09:00"],
  "uniforms.onboarding": ["PR-2093 is waiting for Declan Moore"],
  "uniforms.fittings": ["Ruth is at The Merriwell fitting day"],
};

/* Workflows the Run button plays: [agent id, what it does at that step], and the line it ends on. */
export const SCENARIOS = [
  { id: "email", name: "Email to order", done: "Done. SO-5512 is drafted and waiting for your yes before it goes to Zedonk.", steps: [
    ["orch", "Hannah Byrne's 08:12 email to Charlie lands and goes to the Client Desk."],
    ["desk", "Reads it as an order from the Merriwell: three navy Larson jackets, UK 10, with the crest."],
    ["desk.orders", "Matches LAR-JKT-NVY-W10 and agreement AGR-MW-26, and drafts SO-5512 for €444 ex VAT."],
    ["uniforms", "Checks the Merriwell register: 46 wearers, crest artwork v3 on file."],
    ["desk.replies", "Drafts the reply confirming SO-5512 and parks it for Ciara."]]},
  { id: "sample", name: "Sample approval to production", done: "Done. PB-118 is ready to release once Charlie signs off the commercials.", steps: [
    ["orch", "Sample v3 of DV-ASH-JKT is finished with Ave Tailoring's in-stock heather cord."],
    ["studio.samples", "Deborah and Elaine approve it, and the design is marked ready."],
    ["ops", "Checks what PB-118 still needs: commercial sign-off and confirmed quantities."],
    ["commercial", "Confirms €15,300 at 43.1% against Q-3318 and sends it to Charlie for sign-off."],
    ["production", "Holds PB-118 for Guimarães until both are in, then books the start date."]]},
  { id: "starter", name: "New starter onboarding", done: "Done. PR-2093 is waiting for Declan Moore. Nothing needs you.", steps: [
    ["orch", "Aisling Furlong adds Darragh Kenny on the Loughmere House portal. He starts next Monday."],
    ["desk.portal", "Sends the request to Declan Moore, his manager, with the Front of House entitlement."],
    ["uniforms.sizing", "Swan recommends a 40R jacket, a 15.5 shirt and 32R trousers."],
    ["uniforms", "Finds one eligible 40R jacket in the stockroom and reserves it."],
    ["uniforms.onboarding", "Drafts PR-2093 for 2 shirts and 2 pairs of trousers, with a fulfilment task for each."]]},
  { id: "capacity", name: "Alterations over capacity", done: "Done. 12 hours of Wexley work are ready to move, waiting for Laya or Charlie.", steps: [
    ["orch", "Next week's Dublin alterations reach 92 committed hours against 80 available."],
    ["ops", "Finds the clash: Ashbourne pre-fit, the Merriwell sleeves and the Wexley banqueting jackets."],
    ["studio.capacity", "The Wexley jackets are due in three weeks, so they can move to the following week."],
    ["office.approvals", "Sends the 12-hour move to Laya. No client date changes."],
    ["briefing", "Notes it for tomorrow's briefing."]]},
  { id: "piping", name: "Material runs late", done: "Done. PO-6121 for the air freight is waiting for your yes.", steps: [
    ["orch", "The mill moves the heather-blue piping for Ashbourne Heritage by 9 days."],
    ["production.materials", "Finds what depends on it: sample v2 of DV-ASH-JKT and batch PB-118."],
    ["production.partners", "Drafts the chase to Ave Tailoring Atelier for the heather piping, for Tomás to send."],
    ["production", "Air freight wins back 6 of the 9 days for €1,240. Raises PO-6121 for Charlie."],
    ["briefing", "Puts the Ashbourne sample and PO-6121 in the 07:00 briefing."]]},
];

/* Data layer: what each team keeps in the shared database, and which agents use each table. */
export const DATA = {
  office: { name: "Office data", tables: [["Briefings", ["briefing"]], ["Approvals", ["office.approvals", "commercial", "uniforms.onboarding"]], ["Decision packs", ["office.decisions", "sales.margin"]], ["Reports", ["office.report"]]] },
  desk: { name: "Client data", tables: [["Customers", ["desk", "desk.replies", "sales.pipeline"]], ["Properties", ["desk", "uniforms", "production.dispatch"]], ["Client emails", ["desk", "desk.replies"]], ["Orders", ["desk.orders", "desk", "uniforms.replenish"]], ["Order lines", ["desk.orders", "studio.excel"]], ["Portal requests", ["desk.portal", "uniforms.onboarding"]]] },
  sales: { name: "Commercial data", tables: [["Opportunities", ["sales.pipeline", "commercial"]], ["Proposals", ["sales.proposals", "commercial"]], ["Costings", ["commercial", "sales.margin"]], ["Pricing agreements", ["commercial", "desk.orders"]], ["Invoices", ["sales.sage", "commercial", "briefing"]], ["Payments", ["sales.sage"]]] },
  studio: { name: "Studio data", tables: [["Projects", ["ops", "rollout"]], ["Samples", ["studio.samples", "ops"]], ["Patterns", ["studio.patterns"]], ["Alteration hours", ["studio.capacity", "ops"]], ["Legacy sheets", ["studio.excel", "ops"]]] },
  production: { name: "Production data", tables: [["Production batches", ["production", "rollout"]], ["Purchase orders", ["production", "office.approvals"]], ["Materials", ["production.materials"]], ["Partner updates", ["production.partners"]], ["Deliveries", ["production.dispatch"]]] },
  uniforms: { name: "Uniform data", tables: [["Wearers", ["uniforms", "uniforms.sizing", "uniforms.onboarding"]], ["Garments", ["uniforms", "uniforms.replenish"]], ["Entitlements", ["uniforms", "uniforms.onboarding"]], ["Size profiles", ["uniforms.sizing"]], ["Fittings", ["uniforms.fittings", "uniforms.sizing"]], ["Stock movements", ["uniforms", "uniforms.replenish"]]] },
};

/* The one database underneath. */
export const DB = {
  name: "DVProfessional database",
  blurb: "One source of truth for the studio at Ballymount, the partners in Guimarães and Łódź and every client property. Every agent reads and writes here, and anything that leaves the business waits for a person.",
  syncs: ["Zedonk", "Sage", "Swan", "Outlook", "Excel"],
};

/* The connectors: each tool that used to be a silo, what it holds, where that lands and who
   watches it. Re-skin them here. Every one is live: the demo shows the tools working.
   - id: the tool's key in the brand logo file under components/, which draws its real logo.
   - last: when it last synced. note: an optional line of reassurance under what it brings in.
   - holds: what sits in the tool, with a count each (sample figures, like the rest of the seed).
   - feeds: the DATA teams it lands in. by: the agent that looks after it (an agent id, or "orch").
   Slack is under consideration for notifications only and is not deployed, so it has no connector. */
export const CONNECTORS = [
  { id: "outlook", name: "Outlook", status: "live", last: "Last read just now",
    brings: "Brings in the shared inboxes, orders@ and hello@, and client emails to Charlie, with every attachment filed.",
    note: "Helios reads and files. Nothing is sent without a person's yes.",
    holds: [["Client emails", "14,862"], ["Order emails", "3,208"], ["Partner emails", "2,341"], ["Attachments filed", "6,415"]],
    feeds: ["desk", "production"], by: "desk", how: "Read by" },
  { id: "zedonk", name: "Zedonk", status: "live", last: "Last sync 3 minutes ago",
    brings: "Brings in the catalogue, costings, stock, purchase orders and production batches.",
    note: "Pulse reads from Zedonk. It writes back only after a person says yes.",
    holds: [["Styles", "214"], ["Stock lines", "3,180"], ["Purchase orders", "947"], ["Production orders", "186"]],
    feeds: ["production", "sales", "uniforms", "desk"], by: "production", how: "Kept in step by" },
  { id: "sage", name: "Sage", status: "live", last: "Last sync 5 minutes ago",
    brings: "Brings in invoices, payments, credit notes and customer balances.",
    holds: [["Invoices", "8,926"], ["Payments", "7,410"], ["Credit notes", "214"], ["Customer accounts", "64"]],
    feeds: ["sales", "desk"], by: "commercial", how: "Watched by" },
  { id: "swan", name: "Swan", status: "live", last: "Last sync 8 minutes ago",
    brings: "Brings in size recommendations, measurement status and fitting results for every wearer.",
    holds: [["Size profiles", "2,716"], ["Recommendations", "7,842"], ["Fittings", "1,935"], ["Measurement invites", "3,104"]],
    feeds: ["uniforms"], by: "uniforms", how: "Worked by" },
  { id: "excel", name: "Excel", status: "live", last: "Last import 2 hours ago",
    brings: "Brings in the legacy order sheets, each line checked before it lands.",
    holds: [["Order sheets", "38"], ["Rows checked", "1,284"], ["Rows to review", "31"], ["Size lists", "27"]],
    feeds: ["studio", "desk"], by: "ops", how: "Checked by" },
];

/* What each table holds and where it comes from: [rows, the connector that feeds it or ""].
   Keyed by the table names in DATA. Sample figures; a table with no connector is made in Pulse. */
export const TABLE_ROWS = {
  "Briefings": ["214", ""], "Approvals": ["1,038", ""], "Decision packs": ["47", ""], "Reports": ["96", ""],
  "Customers": ["64", "sage"], "Properties": ["93", ""], "Client emails": ["14,862", "outlook"], "Orders": ["3,412", "zedonk"], "Order lines": ["11,806", "zedonk"], "Portal requests": ["1,137", ""],
  "Opportunities": ["212", ""], "Proposals": ["158", ""], "Costings": ["612", "zedonk"], "Pricing agreements": ["31", ""], "Invoices": ["8,926", "sage"], "Payments": ["7,410", "sage"],
  "Projects": ["74", ""], "Samples": ["388", ""], "Patterns": ["1,046", ""], "Alteration hours": ["52", ""], "Legacy sheets": ["38", "excel"],
  "Production batches": ["186", "zedonk"], "Purchase orders": ["947", "zedonk"], "Materials": ["338", "zedonk"], "Partner updates": ["2,341", "outlook"], "Deliveries": ["2,655", ""],
  "Wearers": ["2,840", ""], "Garments": ["9,120", "zedonk"], "Entitlements": ["126", ""], "Size profiles": ["2,716", "swan"], "Fittings": ["1,935", "swan"], "Stock movements": ["24,318", "zedonk"],
};
