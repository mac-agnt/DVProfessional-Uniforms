/* The DVProfessional data model. One dataset feeds the internal workspace, the customer
   portal (/portal), the employee phone view (/portal/me) and the fitter tablet (/fittings/mobile).
   Every id is stable so records can link to each other and survive a reload. */

import type { ImgKey } from "./media";

export type Model = "Ready-to-wear" | "Customised" | "Bespoke";
export type Category = "Jacket" | "Trousers" | "Shirt" | "Waistcoat" | "Dress" | "Coat" | "Embroidery";
export type Priority = "High" | "Normal" | "Low";
export type Dept = "Management" | "Operations" | "Client services" | "Sales" | "Design studio" | "Production" | "Fittings" | "Accounts" | "Logistics";

export type Person = { id: string; name: string; role: string; dept: Dept; initials: string };

export type Client = {
  id: string;
  name: string;
  kind: "Hotel" | "Retail" | "Institution" | "Resort";
  since: string;
  owner: string; // Person id
  agreement?: string;
  status: "Managed account" | "Rollout" | "Prospect" | "Active";
  image: ImgKey;
  note: string;
};

export type Property = {
  id: string;
  clientId: string;
  name: string;
  address: string;
  deliveryAddress: string;
  wearers: number;
  portal: boolean;
};

export type Contact = { id: string; clientId: string; name: string; role: string; email: string; phone: string; portalRole?: "Manager" | "Coordinator" | "Approver" };

export type Department = { id: string; propertyId: string; name: string; manager: string };

export type Entitlement = { garmentId: string; qty: number };
export type JobRole = { id: string; propertyId: string; departmentId: string; name: string; entitlement: Entitlement[] };

export type Garment = {
  id: string;
  name: string;
  category: Category;
  model: Model;
  colours: string[];
  sizes: string[];
  price: number; // standard list price, ex VAT
  cost: number; // Zedonk costing, ex VAT
  zedonk: string;
  fabric: string;
  image: ImgKey;
  description: string;
  clientId?: string; // property-specific garment
};

export type Agreement = { id: string; clientId: string; name: string; lines: { garmentId: string; colour?: string; price: number; note: string }[]; crestPrice?: number; crestArtwork?: string; validTo: string };

/* ── client desk ─────────────────────────────────────────────────────────── */

export type CommCategory = "New enquiry" | "Replenishment order" | "Alteration" | "Design approval" | "Delivery query" | "Financial";
export type Extraction = {
  confidence: number;
  fields: { key: string; label: string; value: string; source: string; sure: boolean; note?: string }[];
  lines: { garmentId: string; colour: string; size: string; qty: number; customisation: string; unitPrice: number; sku: string }[];
};

export type Communication = {
  id: string;
  messageId: string; // the email's own id: processing the same one twice finds the same order
  fromName: string;
  fromEmail: string;
  clientId?: string;
  propertyId?: string;
  subject: string;
  body: string;
  receivedAt: number;
  channel: "Email" | "Portal" | "Phone note";
  category: CommCategory;
  priority: Priority;
  dept: Dept;
  assignee?: string;
  suggested: string;
  confidence: number;
  status: "New" | "Routed" | "Waiting" | "Done";
  routedBy?: "agent" | "person";
  orderId?: string;
  projectId?: string;
  extraction?: Extraction;
  reply?: { text: string; state: "draft" | "sent" };
};

/* ── orders ──────────────────────────────────────────────────────────────── */

export type OrderLine = { id: string; garmentId: string; colour: string; size: string; qty: number; unitPrice: number; customisation: string; sku: string; fromStock?: number };
export type ZedonkSync = { state: "none" | "queued" | "failed" | "synced"; ref?: string; attempts: number; error?: string; lastAt?: number };
export type Order = {
  id: string;
  clientId: string;
  propertyId: string;
  source: "Email" | "Portal" | "Project" | "Phone";
  commId?: string;
  requestId?: string;
  projectId?: string;
  lines: OrderLine[];
  status: "Draft" | "Approved" | "In production" | "Picking" | "Dispatched" | "Delivered";
  createdAt: number;
  approvedBy?: string;
  zedonk: ZedonkSync;
  deliverTo: string;
  needBy?: number;
  flags: string[]; // fields still to confirm
  ackDraft?: string;
  history: { at: number; text: string; who: string }[];
};

/* ── sales ───────────────────────────────────────────────────────────────── */

export type OppStage = "Enquiry" | "Consultation" | "Design direction" | "Proposal" | "Commercial approval" | "Won" | "Lost";
export type ProposalLine = { garmentId: string; qty: number; unitPrice: number; unitCost: number; model: Model };
export type Opportunity = {
  id: string;
  clientId: string;
  property: string;
  contact: string;
  stage: OppStage;
  departments: string[];
  wearers: number;
  model: Model | "Mixed";
  collection: string;
  value: number;
  next: string;
  nextDue: number;
  owner: string;
  requirements: string;
  palette: { name: string; hex: string }[];
  boards: ImgKey[];
  lines: ProposalLine[];
  delivery: string;
  narrative?: string;
  followUp?: string;
  marginApproval?: "none" | "requested" | "approved";
  projectId?: string;
  quoteId?: string;
};

/* ── projects and design ─────────────────────────────────────────────────── */

export type WsStatus = "Done" | "In progress" | "Waiting" | "Blocked" | "Not started" | "Not needed";
export type Workstream = { id: string; name: string; owner: string; status: WsStatus; start: number; end: number; dependsOn: string[]; note: string; lane: "Design" | "Commercial" | "Production" | "Fitting" };

export type VersionStatus = "Draft" | "In client review" | "Approved" | "Revision requested" | "Superseded" | "Delayed";
export type DesignVersion = {
  id: string;
  projectId: string;
  garmentId: string;
  label: string; // v1, v2
  status: VersionStatus;
  image: ImgKey;
  changes: string;
  submittedAt?: number;
  decidedAt?: number;
  feedback: { at: number; who: string; text: string }[];
};

export type Project = {
  id: string;
  name: string;
  clientId: string;
  propertyId: string;
  oppId?: string;
  quoteId?: string;
  models: Model[];
  owner: string;
  designLead: string;
  wearers: number;
  value: number;
  cost: number;
  actualCost: number;
  start: number;
  due: number;
  brief: string;
  brandDirection: string;
  palette: { name: string; hex: string }[];
  boards: ImgKey[];
  fabrics: { name: string; detail: string; status: string }[];
  collection: { garmentId: string; qty: number; model: Model; unitPrice: number; unitCost: number }[];
  workstreams: Workstream[];
  commercialSignOff: boolean;
  quantitiesConfirmed: boolean;
  risk?: string;
  health: "On track" | "At risk" | "Late" | "Done";
};

/* ── production and capacity ─────────────────────────────────────────────── */

export type Batch = {
  id: string;
  projectId?: string;
  orderId?: string;
  partner: "Dublin studio" | "Ave Tailoring Atelier, Guimarães" | "Szwalnia Wisła, Łódź" | "RTW supplier";
  garmentId: string;
  qty: number;
  stage: "Locked" | "Ready" | "Cutting" | "Sewing" | "Quality check" | "In transit" | "Received";
  po?: string;
  materials: { name: string; eta: number; ok: boolean }[];
  due: number;
  qc?: string;
  shipment?: string;
  unlockNeeds?: string[];
};

export type Commitment = { id: string; label: string; projectId?: string; clientId?: string; hours: number; clientDate?: number; movable: boolean; week: number; moved?: boolean };
export type Resource = { id: string; name: string; team: string; hoursPerWeek: number[] };

/* ── fittings, wearers, stock ────────────────────────────────────────────── */

export type SwanRec = { status: "Not started" | "Invited" | "Measured" | "Recommended"; ref?: string; sizes: Partial<Record<Category, string>>; at?: number };
export type Employee = {
  id: string;
  propertyId: string;
  name: string;
  departmentId: string;
  roleId: string;
  start: number;
  status: "Invited" | "Choosing" | "Awaiting approval" | "Approved" | "Issued" | "Active" | "Leaving" | "Left";
  swan: SwanRec;
  sizes: Partial<Record<Category, string>>; // confirmed sizes
  manualSize?: boolean;
  email: string;
};

export type Allocation = { id: string; employeeId: string; garmentId: string; colour: string; size: string; qty: number; issuedAt: number; source: "Property stock" | "DV order"; status: "Issued" | "Returned" | "Awaiting inspection" | "Damaged"; ref?: string };

export type StockItem = { id: string; owner: "DV" | "Customer"; propertyId?: string; garmentId: string; colour: string; size: string; onHand: number; reserved: number; inspection: number; damaged: number; zedonk?: string };
export type StockMove = { id: string; at: number; stockId: string; kind: "Reserve" | "Release" | "Issue" | "Return" | "Inspect" | "Adjust" | "Receive" | "Count"; qty: number; note: string; ref?: string; who: string };

export type RequestLine = { garmentId: string; colour: string; size: string; qty: number; fromStockId?: string };
export type PortalRequest = {
  id: string;
  propertyId: string;
  employeeId?: string;
  kind: "New starter" | "Replacement" | "Replenishment" | "Basket";
  lines: RequestLine[];
  status: "Awaiting approval" | "Approved" | "Rejected" | "Ordered";
  raisedBy: string;
  raisedAt: number;
  decidedBy?: string;
  decidedAt?: number;
  orderId?: string;
  note?: string;
};

export type Alteration = { id: string; employeeId: string; garmentId: string; note: string; hours: number; status: "Open" | "In studio" | "Done"; fittingId?: string };
export type Fitting = {
  id: string;
  propertyId: string;
  projectId?: string;
  employeeId: string;
  at: number;
  place: string;
  fitter: string;
  garments: { garmentId: string; size: string }[];
  status: "Booked" | "Done" | "No show";
  notes?: string;
  alterationIds: string[];
};

/* ── commercial, approvals, work ─────────────────────────────────────────── */

export type Invoice = { id: string; clientId: string; projectId?: string; orderId?: string; amount: number; issued: number; due: number; status: "Paid" | "Outstanding" | "Overdue" | "Queried"; sage: string; note?: string };

export type Approval = {
  id: string;
  kind: "Commercial sign-off" | "Margin exception" | "Purchase order" | "ERP write-back" | "Customer email" | "Capacity change";
  title: string;
  detail: string;
  amount?: number;
  raisedBy: string; // person id or agent id
  ref: { kind: RefKind; id: string };
  status: "Awaiting Charlie" | "Approved" | "Declined";
  at: number;
  decidedAt?: number;
};

export type Task = { id: string; title: string; owner: string; due: number; ref?: { kind: RefKind; id: string }; status: "Open" | "Done"; source: string; createdAt: number };

export type RefKind = "comm" | "order" | "opp" | "project" | "version" | "batch" | "employee" | "fitting" | "stock" | "request" | "invoice" | "client" | "approval" | "task" | "garment";

export type LogEvent = { id: string; at: number; who: string; text: string; ref?: { kind: RefKind; id: string }; tone?: "ok" | "warn" | "bad" | "info" };

export type IntegrationId = "zedonk" | "sage" | "swan" | "email" | "excel" | "slack";
export type Integration = {
  id: IntegrationId;
  name: string;
  role: string;
  owner: string;
  state: "Proposed · simulated" | "Pending adoption";
  lastSync: number;
  objects: string[];
  mapping: { from: string; to: string; status: "Mapped" | "To verify" }[];
  history: { at: number; text: string; ok: boolean }[];
  failNext: boolean;
};

export type AgentSuggestion = {
  id: string;
  agent: "briefing" | "desk" | "ops" | "commercial" | "production" | "uniforms";
  trigger: string;
  input: string;
  proposal: string;
  approval: string;
  evidence: { kind: RefKind; id: string; label: string }[];
  action: string;
  state: "Proposed" | "Done" | "Dismissed";
  result?: string;
};

export type DVState = {
  v: number;
  seededAt: number;
  people: Person[];
  clients: Client[];
  properties: Property[];
  contacts: Contact[];
  departments: Department[];
  roles: JobRole[];
  garments: Garment[];
  agreements: Agreement[];
  comms: Communication[];
  orders: Order[];
  opps: Opportunity[];
  projects: Project[];
  versions: DesignVersion[];
  batches: Batch[];
  resources: Resource[];
  commitments: Commitment[];
  employees: Employee[];
  allocations: Allocation[];
  stock: StockItem[];
  moves: StockMove[];
  requests: PortalRequest[];
  fittings: Fitting[];
  alterations: Alteration[];
  invoices: Invoice[];
  approvals: Approval[];
  tasks: Task[];
  log: LogEvent[];
  integrations: Integration[];
  suggestions: AgentSuggestion[];
  seq: number;
};
