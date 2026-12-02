/* Seed data for the DVProfessional demo. Deterministic: the same seed every reset, with dates
   counted from the day it was seeded so the demo always reads as this week.
   Client properties, wearers, prices and records are fictional demonstration data
   (docs/dv-story.md is the story bible). */

import type {
  Agreement, AgentSuggestion, Allocation, Approval, Batch, Client, Commitment, Communication, Contact, DVState,
  Department, DesignVersion, Employee, Fitting, Garment, Integration, Invoice, JobRole, LogEvent, Opportunity, Order,
  Person, PortalRequest, Project, Property, Resource, StockItem, StockMove, Task, Alteration,
} from "./types";

export const SEED_VERSION = 3;

const DAY = 86400000;
function base() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
/** A time relative to the seed day: D(0, 8, 12) is today at 08:12. */
const mk = (b: number) => (days: number, h = 9, m = 0) => b + days * DAY + h * 3600000 + m * 60000;

export function seed(): DVState {
  const b = base();
  const D = mk(b);
  // Next Monday (or the Monday after if today is Monday): when Darragh starts.
  const dow = new Date(b).getDay();
  const toMonday = ((8 - dow) % 7) || 7;

  const people: Person[] = [
    { id: "charlie", name: "Charlie Hanrahan", role: "Managing Director", dept: "Management", initials: "CH" },
    { id: "deborah", name: "Deborah Veale", role: "Creative Director", dept: "Design studio", initials: "DV" },
    { id: "laya", name: "Laya", role: "Operations Improvement", dept: "Operations", initials: "LA" },
    { id: "oscar", name: "Oscar", role: "Sales", dept: "Sales", initials: "OS" },
    { id: "sinead", name: "Sinéad Brennan", role: "Studio Manager", dept: "Design studio", initials: "SB" },
    { id: "tomas", name: "Tomás Kiely", role: "Production Coordinator", dept: "Production", initials: "TK" },
    { id: "ciara", name: "Ciara Doyle", role: "Client Services", dept: "Client services", initials: "CD" },
    { id: "marek", name: "Marek Nowak", role: "Pattern and digitisation", dept: "Design studio", initials: "MN" },
    { id: "ruth", name: "Ruth Carroll", role: "Lead Fitter", dept: "Fittings", initials: "RC" },
    { id: "paul", name: "Paul Whelan", role: "Logistics and dispatch", dept: "Logistics", initials: "PW" },
    { id: "grainne", name: "Gráinne Moran", role: "Accounts", dept: "Accounts", initials: "GM" },
  ];

  const garments: Garment[] = [
    { id: "LAR-JKT", name: "Larson tailored jacket", category: "Jacket", model: "Ready-to-wear", colours: ["Navy", "Charcoal", "Black"], sizes: ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "UK 18", "36R", "38R", "40R", "42R", "44R", "46R"], price: 139, cost: 71, zedonk: "ZD-LAR-JKT", fabric: "Wool-blend twill, stretch lining", image: "lineupNavy", description: "Single-breasted, two-button, soft shoulder. The house jacket most managed accounts wear." },
    { id: "HAV-TRS", name: "Haven tailored trouser", category: "Trousers", model: "Ready-to-wear", colours: ["Navy", "Charcoal", "Black"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "28R", "30R", "32R", "34R", "36R", "38R"], price: 62, cost: 29, zedonk: "ZD-HAV-TRS", fabric: "Wool-blend, part-elastic waistband", image: "lineupJackets", description: "Flat front with a hidden stretch waistband. Hems finished in the Dublin studio." },
    { id: "ORL-SHT", name: "Orla stretch shirt", category: "Shirt", model: "Ready-to-wear", colours: ["White", "Sky"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "14.5", "15", "15.5", "16", "16.5", "17"], price: 39, cost: 16, zedonk: "ZD-ORL-SHT", fabric: "Cotton with 3% elastane, easy care", image: "womanKnit", description: "Easy-care shirt and blouse in matching cloth." },
    { id: "FIN-WST", name: "Finn waistcoat", category: "Waistcoat", model: "Customised", colours: ["Grey", "Navy", "Burgundy"], sizes: ["XS", "S", "M", "L", "XL"], price: 74, cost: 33, zedonk: "ZD-FIN-WST", fabric: "Wool flannel front, satin back", image: "manWaistcoat", description: "Five-button waistcoat, customised with contrast backs and property buttons." },
    { id: "MAE-DRS", name: "Maeve shift dress", category: "Dress", model: "Ready-to-wear", colours: ["Navy", "Black"], sizes: ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14", "UK 16"], price: 96, cost: 44, zedonk: "ZD-MAE-DRS", fabric: "Stretch crepe", image: "lineupRed", description: "Knee-length shift with a back vent, front-of-house and spa." },
    { id: "KEN-COT", name: "Kenmare doorman coat", category: "Coat", model: "Bespoke", colours: ["Black", "Navy"], sizes: ["38R", "40R", "42R", "44R", "46R"], price: 420, cost: 230, zedonk: "ZD-KEN-COT", fabric: "Melton wool, quilted lining", image: "doormanCoat", description: "Full-length frock coat for door teams, made to measure." },
    { id: "ASH-JKT", name: "Ashbourne Heritage jacket", category: "Jacket", model: "Bespoke", colours: ["Navy"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "38R", "40R", "42R", "44R"], price: 145, cost: 84, zedonk: "ZD-ASH-JKT", fabric: "Navy wool barathea, heather-blue piping", image: "mannequinJacket", description: "Designed by Deborah for Ashbourne Manor: soft shoulder, piped lapel, horn buttons.", clientId: "c-ashbourne" },
    { id: "ASH-TRS", name: "Ashbourne trouser", category: "Trousers", model: "Customised", colours: ["Navy"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "30R", "32R", "34R", "36R"], price: 65, cost: 36, zedonk: "ZD-ASH-TRS", fabric: "Navy wool-blend, heather side tape", image: "lineupJackets", description: "Haven base with a heather-blue side tape to match the jacket.", clientId: "c-ashbourne" },
    { id: "ASH-SHT", name: "Ashbourne collar shirt", category: "Shirt", model: "Ready-to-wear", colours: ["White"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "15", "15.5", "16", "16.5"], price: 45, cost: 25, zedonk: "ZD-ASH-SHT", fabric: "Orla base, monogram on the collar", image: "couple", description: "Orla shirt with the Ashbourne monogram embroidered on the collar point.", clientId: "c-ashbourne" },
    { id: "LGH-JKT", name: "Loughmere front-of-house jacket", category: "Jacket", model: "Customised", colours: ["Forest green"], sizes: ["UK 8", "UK 10", "UK 12", "UK 14", "38R", "40R", "42R", "44R"], price: 152, cost: 78, zedonk: "ZD-LGH-JKT", fabric: "Larson base in forest green, gold crest", image: "couple", description: "Larson jacket recut in Loughmere green with the house crest.", clientId: "c-loughmere" },
    { id: "LGH-SHT", name: "Loughmere shirt", category: "Shirt", model: "Ready-to-wear", colours: ["White"], sizes: ["UK 8", "UK 10", "UK 12", "14.5", "15", "15.5", "16", "16.5"], price: 41, cost: 17, zedonk: "ZD-LGH-SHT", fabric: "Orla stretch cotton", image: "womanKnit", description: "Orla shirt with a green tipped collar.", clientId: "c-loughmere" },
    { id: "LGH-TRS", name: "Loughmere trouser", category: "Trousers", model: "Ready-to-wear", colours: ["Charcoal"], sizes: ["UK 8", "UK 10", "UK 12", "28R", "30R", "32R", "34R", "36R"], price: 64, cost: 30, zedonk: "ZD-LGH-TRS", fabric: "Haven wool-blend", image: "lineupJackets", description: "Haven trouser in charcoal.", clientId: "c-loughmere" },
    { id: "WEX-WST", name: "Wexley bar waistcoat", category: "Waistcoat", model: "Bespoke", colours: ["Bottle green"], sizes: ["XS", "S", "M", "L", "XL"], price: 88, cost: 41, zedonk: "ZD-WEX-WST", fabric: "Bottle green moleskin, brass buttons", image: "mannequinWaistcoat", description: "New bar waistcoat for The Wexley. Option B with brass buttons in review.", clientId: "c-wexley" },
    { id: "CRS-EMB", name: "Crest embroidery", category: "Embroidery", model: "Customised", colours: ["Thread to artwork"], sizes: ["One size"], price: 9, cost: 3.2, zedonk: "ZD-CRS-EMB", fabric: "Satin stitch, Dublin studio", image: "fabricCollage", description: "Property crest embroidered in Ballymount from approved artwork." },
  ];

  const clients: Client[] = [
    { id: "c-ashbourne", name: "Ashbourne Manor Hotel", kind: "Hotel", since: "2026", owner: "oscar", status: "Rollout", image: "lounge", note: "New five-star house opening early summer. Full front-of-house rollout, 60 wearers." },
    { id: "c-merriwell", name: "The Merriwell Hotel", kind: "Hotel", since: "2019", owner: "ciara", agreement: "AGR-MW-26", status: "Managed account", image: "restaurant", note: "Managed uniforms since 2019. Orders by email to Charlie, usually small top-ups." },
    { id: "c-loughmere", name: "Loughmere House", kind: "Hotel", since: "2023", owner: "ciara", status: "Managed account", image: "lineupJackets", note: "Country-house hotel. First property on the customer portal." },
    { id: "c-corrig", name: "Corrig Bay Hotel", kind: "Hotel", since: "2021", owner: "ciara", status: "Managed account", image: "lineupWaistcoats", note: "Seasonal replenishment ahead of Easter and summer." },
    { id: "c-wexley", name: "The Wexley Hotel", kind: "Hotel", since: "2018", owner: "oscar", status: "Active", image: "manWaistcoat", note: "Banqueting and bar teams. New bar waistcoat in design." },
    { id: "c-brennock", name: "Brennock Hall", kind: "Hotel", since: "New", owner: "oscar", status: "Prospect", image: "doormanCoat", note: "Estate hotel planning a 120-wearer refresh for spring." },
    { id: "c-kilcarra", name: "Kilcarra Golf Resort", kind: "Resort", since: "New", owner: "oscar", status: "Prospect", image: "womanWaistcoat", note: "Resort, clubhouse and pro shop teams." },
    { id: "c-lisvane", name: "Lisvane Retail", kind: "Retail", since: "2022", owner: "ciara", status: "Active", image: "lineupRed", note: "Fourteen stores. Seasonal knit and scarf programme." },
    { id: "c-fiacre", name: "St Fiacre's Clinic", kind: "Institution", since: "2024", owner: "ciara", status: "Active", image: "lineupSpa", note: "Ready-to-wear tunics for reception and clinical support." },
  ];

  const properties: Property[] = [
    { id: "pr-ashbourne", clientId: "c-ashbourne", name: "Ashbourne Manor", address: "Ashbourne, Co. Meath", deliveryAddress: "Goods inward, Ashbourne Manor Hotel, Ashbourne, Co. Meath", wearers: 60, portal: false },
    { id: "pr-merriwell", clientId: "c-merriwell", name: "The Merriwell Hotel", address: "Dublin 2", deliveryAddress: "Staff entrance, The Merriwell Hotel, Dublin 2. Attention Hannah Byrne", wearers: 46, portal: true },
    { id: "pr-loughmere", clientId: "c-loughmere", name: "Loughmere House", address: "Roundwood, Co. Wicklow", deliveryAddress: "Uniform room, Loughmere House, Roundwood, Co. Wicklow", wearers: 34, portal: true },
    { id: "pr-corrig", clientId: "c-corrig", name: "Corrig Bay Hotel", address: "Waterville, Co. Kerry", deliveryAddress: "Housekeeping, Corrig Bay Hotel, Co. Kerry", wearers: 38, portal: false },
    { id: "pr-wexley", clientId: "c-wexley", name: "The Wexley Hotel", address: "Dublin 4", deliveryAddress: "Banqueting office, The Wexley Hotel, Dublin 4", wearers: 52, portal: false },
    { id: "pr-brennock", clientId: "c-brennock", name: "Brennock Hall", address: "Co. Kildare", deliveryAddress: "Brennock Hall, Co. Kildare", wearers: 120, portal: false },
    { id: "pr-kilcarra", clientId: "c-kilcarra", name: "Kilcarra Golf Resort", address: "Co. Wexford", deliveryAddress: "Clubhouse, Kilcarra Golf Resort, Co. Wexford", wearers: 80, portal: false },
    { id: "pr-lisvane", clientId: "c-lisvane", name: "Lisvane Retail head office", address: "Dublin 12", deliveryAddress: "Distribution centre, Lisvane Retail, Dublin 12", wearers: 210, portal: false },
    { id: "pr-fiacre", clientId: "c-fiacre", name: "St Fiacre's Clinic", address: "Dublin 6", deliveryAddress: "Reception, St Fiacre's Clinic, Dublin 6", wearers: 40, portal: false },
  ];

  const contacts: Contact[] = [
    { id: "ct-elaine", clientId: "c-ashbourne", name: "Elaine Corcoran", role: "Director of Rooms", email: "elaine.corcoran@ashbournemanor.ie", phone: "+353 1 835 2271" },
    { id: "ct-hannah", clientId: "c-merriwell", name: "Hannah Byrne", role: "HR and Uniform Coordinator", email: "hannah.byrne@merriwellhotel.ie", phone: "+353 1 676 4410", portalRole: "Coordinator" },
    { id: "ct-aisling", clientId: "c-loughmere", name: "Aisling Furlong", role: "HR Manager", email: "aisling.furlong@loughmerehouse.ie", phone: "+353 1 281 9935", portalRole: "Manager" },
    { id: "ct-declan", clientId: "c-loughmere", name: "Declan Moore", role: "Front Office Manager", email: "declan.moore@loughmerehouse.ie", phone: "+353 1 281 9902", portalRole: "Approver" },
    { id: "ct-fiona", clientId: "c-corrig", name: "Fiona Keogh", role: "Head of Housekeeping", email: "fiona.keogh@corrigbay.ie", phone: "+353 66 947 3318" },
    { id: "ct-rory", clientId: "c-wexley", name: "Rory Tierney", role: "Director of Food and Beverage", email: "rory.tierney@thewexley.ie", phone: "+353 1 667 0294" },
    { id: "ct-siobhan", clientId: "c-brennock", name: "Siobhán Lyons", role: "General Manager", email: "siobhan.lyons@brennockhall.ie", phone: "+353 45 872 610" },
    { id: "ct-mark", clientId: "c-kilcarra", name: "Mark Delaney", role: "Resort Operations Manager", email: "mark.delaney@kilcarra.ie", phone: "+353 53 914 2207" },
    { id: "ct-joanne", clientId: "c-lisvane", name: "Joanne Price", role: "Buying Manager", email: "joanne.price@lisvane.ie", phone: "+353 1 456 8820" },
    { id: "ct-clare", clientId: "c-fiacre", name: "Clare Phelan", role: "Practice Manager", email: "clare.phelan@stfiacres.ie", phone: "+353 1 497 1133" },
  ];

  const agreements: Agreement[] = [
    { id: "AGR-MW-26", clientId: "c-merriwell", name: "Merriwell managed uniforms 2026", validTo: "31 Dec 2026", crestPrice: 9, crestArtwork: "Merriwell crest, artwork v3 (approved March 2025)",
      lines: [{ garmentId: "LAR-JKT", colour: "Navy", price: 139, note: "Agreed price, any size" }, { garmentId: "HAV-TRS", colour: "Navy", price: 58, note: "Agreed price" }, { garmentId: "ORL-SHT", colour: "White", price: 36, note: "Agreed price" }, { garmentId: "FIN-WST", colour: "Burgundy", price: 70, note: "Restaurant team" }] },
    { id: "AGR-LH-25", clientId: "c-loughmere", name: "Loughmere House programme", validTo: "30 Jun 2027", crestPrice: 0,
      lines: [{ garmentId: "LGH-JKT", price: 152, note: "Crest included" }, { garmentId: "LGH-SHT", price: 41, note: "" }, { garmentId: "LGH-TRS", price: 64, note: "" }, { garmentId: "FIN-WST", colour: "Grey", price: 72, note: "Restaurant" }] },
  ];

  /* ── departments, roles, wearers ───────────────────────────────────── */

  const departments: Department[] = [
    { id: "d-lgh-foh", propertyId: "pr-loughmere", name: "Front of house", manager: "Declan Moore" },
    { id: "d-lgh-fb", propertyId: "pr-loughmere", name: "Restaurant", manager: "Eoin Daly" },
    { id: "d-lgh-hk", propertyId: "pr-loughmere", name: "Housekeeping", manager: "Marta Kowalska" },
    { id: "d-mw-fo", propertyId: "pr-merriwell", name: "Front office", manager: "Ellen Murphy" },
    { id: "d-mw-con", propertyId: "pr-merriwell", name: "Concierge and door", manager: "Kevin Doran" },
    { id: "d-mw-rest", propertyId: "pr-merriwell", name: "Restaurant", manager: "Lucia Ferreira" },
  ];

  const roles: JobRole[] = [
    { id: "r-lgh-foh", propertyId: "pr-loughmere", departmentId: "d-lgh-foh", name: "Front of House Associate", entitlement: [{ garmentId: "LGH-JKT", qty: 1 }, { garmentId: "LGH-SHT", qty: 2 }, { garmentId: "LGH-TRS", qty: 2 }] },
    { id: "r-lgh-server", propertyId: "pr-loughmere", departmentId: "d-lgh-fb", name: "Restaurant Server", entitlement: [{ garmentId: "FIN-WST", qty: 1 }, { garmentId: "LGH-SHT", qty: 2 }, { garmentId: "LGH-TRS", qty: 2 }] },
    { id: "r-lgh-hk", propertyId: "pr-loughmere", departmentId: "d-lgh-hk", name: "Room Attendant", entitlement: [{ garmentId: "MAE-DRS", qty: 2 }] },
    { id: "r-mw-fo", propertyId: "pr-merriwell", departmentId: "d-mw-fo", name: "Front Office Agent", entitlement: [{ garmentId: "LAR-JKT", qty: 1 }, { garmentId: "HAV-TRS", qty: 2 }, { garmentId: "ORL-SHT", qty: 3 }] },
    { id: "r-mw-con", propertyId: "pr-merriwell", departmentId: "d-mw-con", name: "Concierge", entitlement: [{ garmentId: "LAR-JKT", qty: 1 }, { garmentId: "HAV-TRS", qty: 2 }, { garmentId: "ORL-SHT", qty: 3 }] },
    { id: "r-mw-door", propertyId: "pr-merriwell", departmentId: "d-mw-con", name: "Door Team", entitlement: [{ garmentId: "KEN-COT", qty: 1 }, { garmentId: "HAV-TRS", qty: 2 }, { garmentId: "ORL-SHT", qty: 3 }] },
    { id: "r-mw-rest", propertyId: "pr-merriwell", departmentId: "d-mw-rest", name: "Restaurant Host", entitlement: [{ garmentId: "FIN-WST", qty: 1 }, { garmentId: "HAV-TRS", qty: 2 }, { garmentId: "ORL-SHT", qty: 3 }] },
  ];

  type EmpSeed = [string, string, string, string, string, Employee["status"], Partial<Record<"Jacket" | "Trousers" | "Shirt" | "Waistcoat" | "Dress" | "Coat", string>>, number];
  const empSeeds: EmpSeed[] = [
    // Loughmere House
    ["e-darragh", "pr-loughmere", "d-lgh-foh", "r-lgh-foh", "Darragh Kenny", "Invited", { Jacket: "40R", Shirt: "15.5", Trousers: "32R" }, toMonday],
    ["e-orla", "pr-loughmere", "d-lgh-foh", "r-lgh-foh", "Orla Cullen", "Active", { Jacket: "UK 10", Shirt: "UK 10", Trousers: "UK 10" }, -420],
    ["e-patrick", "pr-loughmere", "d-lgh-foh", "r-lgh-foh", "Patrick Shiels", "Leaving", { Jacket: "42R", Shirt: "16", Trousers: "34R" }, -610],
    ["e-chloe", "pr-loughmere", "d-lgh-foh", "r-lgh-foh", "Chloe Fagan", "Active", { Jacket: "UK 8", Shirt: "UK 8", Trousers: "UK 8" }, -120],
    ["e-eoin", "pr-loughmere", "d-lgh-fb", "r-lgh-server", "Eoin Daly", "Active", { Waistcoat: "M", Shirt: "16", Trousers: "32R" }, -900],
    ["e-liam", "pr-loughmere", "d-lgh-fb", "r-lgh-server", "Liam Hughes", "Active", { Waistcoat: "L", Shirt: "16.5", Trousers: "34R" }, -230],
    ["e-marta", "pr-loughmere", "d-lgh-hk", "r-lgh-hk", "Marta Kowalska", "Active", { Dress: "UK 12" }, -700],
    ["e-nadia", "pr-loughmere", "d-lgh-hk", "r-lgh-hk", "Nadia Rossi", "Active", { Dress: "UK 10" }, -88],
    // The Merriwell Hotel
    ["e-ellen", "pr-merriwell", "d-mw-fo", "r-mw-fo", "Ellen Murphy", "Active", { Jacket: "UK 12", Shirt: "UK 12", Trousers: "UK 12" }, -1400],
    ["e-grace", "pr-merriwell", "d-mw-fo", "r-mw-fo", "Grace O'Neill", "Active", { Jacket: "UK 10", Shirt: "UK 10", Trousers: "UK 10" }, -300],
    ["e-hana", "pr-merriwell", "d-mw-fo", "r-mw-fo", "Hana Sato", "Active", { Jacket: "UK 8", Shirt: "UK 8", Trousers: "UK 8" }, -160],
    ["e-megan", "pr-merriwell", "d-mw-fo", "r-mw-fo", "Megan Quinn", "Active", { Jacket: "UK 10", Shirt: "UK 10", Trousers: "UK 10" }, -40],
    ["e-kevin", "pr-merriwell", "d-mw-con", "r-mw-con", "Kevin Doran", "Active", { Jacket: "42R", Shirt: "16", Trousers: "34R" }, -2100],
    ["e-niall", "pr-merriwell", "d-mw-con", "r-mw-con", "Niall Brady", "Active", { Jacket: "40R", Shirt: "15.5", Trousers: "32R" }, -510],
    ["e-tomasz", "pr-merriwell", "d-mw-con", "r-mw-door", "Tomasz Zieliński", "Active", { Coat: "44R", Shirt: "16.5", Trousers: "34R" }, -820],
    ["e-lucia", "pr-merriwell", "d-mw-rest", "r-mw-rest", "Lucia Ferreira", "Active", { Waistcoat: "S", Shirt: "UK 10", Trousers: "UK 10" }, -990],
    ["e-sam", "pr-merriwell", "d-mw-rest", "r-mw-rest", "Sam Okafor", "Active", { Waistcoat: "L", Shirt: "16", Trousers: "34R" }, -260],
    ["e-ruairi", "pr-merriwell", "d-mw-rest", "r-mw-rest", "Ruairí Dunphy", "Active", { Waistcoat: "M", Shirt: "15.5", Trousers: "32R" }, -75],
  ];
  const employees: Employee[] = empSeeds.map(([id, propertyId, departmentId, roleId, name, status, sz, start]) => ({
    id, propertyId, departmentId, roleId, name, status,
    start: D(start),
    swan: id === "e-darragh"
      ? { status: "Recommended", ref: "SWN-LH-4471", sizes: sz, at: D(-1, 16, 40) }
      : { status: "Recommended", ref: "SWN-" + id.slice(2, 6).toUpperCase(), sizes: sz, at: D(start - 6) },
    sizes: id === "e-darragh" ? {} : sz,
    email: name.toLowerCase().replace(/[^a-z ]/g, "").replace(" ", ".") + (propertyId === "pr-loughmere" ? "@loughmerehouse.ie" : "@merriwellhotel.ie"),
  }));

  /* Allocations: everyone active wears their full entitlement already. */
  const allocations: Allocation[] = [];
  const colourOf = (g: string) => garments.find((x) => x.id === g)!.colours[0];
  const catOf = (g: string) => garments.find((x) => x.id === g)!.category;
  employees.filter((e) => e.status !== "Invited").forEach((e, i) => {
    const role = roles.find((r) => r.id === e.roleId)!;
    role.entitlement.forEach((en, j) => {
      allocations.push({
        id: `al-${e.id.slice(2)}-${j}`, employeeId: e.id, garmentId: en.garmentId, colour: colourOf(en.garmentId),
        size: (e.sizes as Record<string, string>)[catOf(en.garmentId)] || "M", qty: en.qty, issuedAt: D(Math.min(-3, Math.round((e.start - b) / DAY) + 2)),
        source: i % 3 === 0 ? "Property stock" : "DV order", status: "Issued",
      });
    });
  });

  /* Stock: what DV holds in Ballymount (Zedonk) and what properties hold on site. */
  const stock: StockItem[] = [
    { id: "st-lgh-jkt-40R", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-JKT", colour: "Forest green", size: "40R", onHand: 1, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-jkt-38R", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-JKT", colour: "Forest green", size: "38R", onHand: 2, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-jkt-uk10", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-JKT", colour: "Forest green", size: "UK 10", onHand: 1, reserved: 0, inspection: 1, damaged: 0 },
    { id: "st-lgh-sht-16", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-SHT", colour: "White", size: "16", onHand: 3, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-sht-uk10", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-SHT", colour: "White", size: "UK 10", onHand: 2, reserved: 0, inspection: 0, damaged: 1 },
    { id: "st-lgh-trs-34R", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-TRS", colour: "Charcoal", size: "34R", onHand: 2, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-trs-30R", owner: "Customer", propertyId: "pr-loughmere", garmentId: "LGH-TRS", colour: "Charcoal", size: "30R", onHand: 1, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-wst-M", owner: "Customer", propertyId: "pr-loughmere", garmentId: "FIN-WST", colour: "Grey", size: "M", onHand: 1, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-lgh-drs-12", owner: "Customer", propertyId: "pr-loughmere", garmentId: "MAE-DRS", colour: "Navy", size: "UK 12", onHand: 2, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-mw-jkt-12", owner: "Customer", propertyId: "pr-merriwell", garmentId: "LAR-JKT", colour: "Navy", size: "UK 12", onHand: 2, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-mw-jkt-14", owner: "Customer", propertyId: "pr-merriwell", garmentId: "LAR-JKT", colour: "Navy", size: "UK 14", onHand: 1, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-mw-sht-10", owner: "Customer", propertyId: "pr-merriwell", garmentId: "ORL-SHT", colour: "White", size: "UK 10", onHand: 6, reserved: 0, inspection: 0, damaged: 0 },
    { id: "st-mw-trs-32", owner: "Customer", propertyId: "pr-merriwell", garmentId: "HAV-TRS", colour: "Navy", size: "32R", onHand: 3, reserved: 0, inspection: 2, damaged: 0 },
    { id: "st-dv-lar-10", owner: "DV", garmentId: "LAR-JKT", colour: "Navy", size: "UK 10", onHand: 6, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-A3-14" },
    { id: "st-dv-lar-12", owner: "DV", garmentId: "LAR-JKT", colour: "Navy", size: "UK 12", onHand: 4, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-A3-15" },
    { id: "st-dv-lgh-sht-155", owner: "DV", garmentId: "LGH-SHT", colour: "White", size: "15.5", onHand: 8, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-C1-02" },
    { id: "st-dv-lgh-trs-32", owner: "DV", garmentId: "LGH-TRS", colour: "Charcoal", size: "32R", onHand: 1, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-C1-07" },
    { id: "st-dv-orl-155", owner: "DV", garmentId: "ORL-SHT", colour: "White", size: "15.5", onHand: 24, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-B2-01" },
    { id: "st-dv-hav-32", owner: "DV", garmentId: "HAV-TRS", colour: "Navy", size: "32R", onHand: 11, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-B2-09" },
    { id: "st-dv-fin-m", owner: "DV", garmentId: "FIN-WST", colour: "Burgundy", size: "M", onHand: 5, reserved: 0, inspection: 0, damaged: 0, zedonk: "BAL-B4-03" },
  ];
  const moves: StockMove[] = [
    { id: "mv-1", at: D(-6, 11, 20), stockId: "st-lgh-jkt-uk10", kind: "Return", qty: 1, note: "Returned by a leaver, awaiting inspection", who: "Aisling Furlong" },
    { id: "mv-2", at: D(-14, 10, 5), stockId: "st-lgh-sht-16", kind: "Count", qty: 3, note: "Quarterly stock count", who: "Aisling Furlong" },
    { id: "mv-3", at: D(-3, 15, 0), stockId: "st-dv-lar-10", kind: "Receive", qty: 6, note: "Received from supplier, PO-6098", ref: "PO-6098", who: "Paul Whelan" },
  ];

  /* ── client desk ───────────────────────────────────────────────────── */

  const merriwellBody =
    "Hi Charlie,\n\nCould we get three additional navy Larson jackets in size 10, with our usual embroidered crest?\n\nWe have two new starters on the front desk next month and one replacement.\n\nThanks so much,\nHannah\n\nHannah Byrne\nHR and Uniform Coordinator\nThe Merriwell Hotel";
  const comms: Communication[] = [
    { id: "cm-mw-0812", messageId: "<CAMw8812.hb@merriwellhotel.ie>", fromName: "Hannah Byrne", fromEmail: "hannah.byrne@merriwellhotel.ie", clientId: "c-merriwell", propertyId: "pr-merriwell",
      subject: "Three more Larson jackets", body: merriwellBody, receivedAt: D(0, 8, 12), channel: "Email", category: "Replenishment order", priority: "High", dept: "Client services",
      suggested: "Create an order on agreement AGR-MW-26 and route to Client services", confidence: 0.94, status: "New",
      extraction: {
        confidence: 0.94,
        fields: [
          { key: "customer", label: "Customer", value: "The Merriwell Hotel", source: "Sender domain matches the account", sure: true },
          { key: "property", label: "Property", value: "The Merriwell Hotel, Dublin 2", source: "Only property on the account", sure: true },
          { key: "garment", label: "Garment", value: "Larson tailored jacket (LAR-JKT)", source: "\"Larson jackets\" matched the catalogue", sure: true },
          { key: "colour", label: "Colour", value: "Navy", source: "\"navy\" in the email", sure: true },
          { key: "qty", label: "Quantity", value: "3", source: "\"three additional\"", sure: true },
          { key: "size", label: "Size", value: "UK 10", source: "\"size 10\". Merriwell orders women's Larson in UK sizes", sure: true },
          { key: "custom", label: "Customisation", value: "Merriwell crest, artwork v3", source: "\"our usual embroidered crest\"", sure: false, note: "Two crest artworks on file. v3 is the approved one; v2 was retired in 2025. Confirm v3." },
          { key: "price", label: "Price", value: "€139 jacket + €9 crest = €148 each", source: "Agreement AGR-MW-26", sure: true },
          { key: "deliver", label: "Deliver to", value: "Staff entrance, The Merriwell Hotel, Dublin 2", source: "Customer record", sure: true },
          { key: "needby", label: "Needed by", value: "Not stated", source: "\"new starters next month\"", sure: false, note: "No date in the email. Standard lead time with embroidery is 8 working days." },
        ],
        lines: [{ garmentId: "LAR-JKT", colour: "Navy", size: "UK 10", qty: 3, customisation: "Merriwell crest, artwork v3", unitPrice: 148, sku: "LAR-JKT-NVY-W10" }],
      } },
    { id: "cm-ash-0744", messageId: "<ASH0744.ec@ashbournemanor.ie>", fromName: "Elaine Corcoran", fromEmail: "elaine.corcoran@ashbournemanor.ie", clientId: "c-ashbourne", propertyId: "pr-ashbourne",
      subject: "Jacket sample before our board meeting", body: "Hi Deborah, Charlie,\n\nOur GM would love to see the revised jacket before the board meets on the 16th. Is the new sample with the heather piping still on track? If it slips we may need to move the first fitting day.\n\nBest,\nElaine", receivedAt: D(0, 7, 44), channel: "Email",
      category: "Design approval", priority: "High", dept: "Design studio", assignee: "deborah", suggested: "Link to PRJ-1041 jacket sampling and reply with the v3 plan", confidence: 0.9, status: "Routed", routedBy: "agent", projectId: "PRJ-1041" },
    { id: "cm-wex-0905", messageId: "<WEX0905.rt@thewexley.ie>", fromName: "Rory Tierney", fromEmail: "rory.tierney@thewexley.ie", clientId: "c-wexley", propertyId: "pr-wexley",
      subject: "Banqueting jackets, sleeves", body: "Charlie, four of the banqueting jackets need sleeves taken up before the party season. Can your team collect them this week? Names and measurements attached.\n\nRory", receivedAt: D(0, 9, 5), channel: "Email",
      category: "Alteration", priority: "Normal", dept: "Design studio", suggested: "Book 4 jackets into Dublin alterations (about 6 hours) and arrange collection", confidence: 0.88, status: "New" },
    { id: "cm-cor-0831", messageId: "<COR0831.fk@corrigbay.ie>", fromName: "Fiona Keogh", fromEmail: "fiona.keogh@corrigbay.ie", clientId: "c-corrig", propertyId: "pr-corrig",
      subject: "Where is our replenishment?", body: "Hello, just checking on our order of housekeeping tunics, SO-5488. We were told this week. Thanks, Fiona", receivedAt: D(0, 8, 31), channel: "Email",
      category: "Delivery query", priority: "Normal", dept: "Logistics", assignee: "paul", suggested: "Reply with tracking: dispatched yesterday, arrives Thursday", confidence: 0.97, status: "Routed", routedBy: "agent",
      orderId: "SO-5488", reply: { text: "Hi Fiona,\n\nSO-5488 left Ballymount yesterday afternoon with An Post Parcels, tracking CX 4471 2290 IE. It is due with you on Thursday.\n\nKind regards,\nPaul Whelan, DVProfessional", state: "draft" } },
    { id: "cm-bren-1010", messageId: "<BREN1010.sl@brennockhall.ie>", fromName: "Siobhán Lyons", fromEmail: "siobhan.lyons@brennockhall.ie", clientId: "c-brennock", propertyId: "pr-brennock",
      subject: "Spring uniform refresh, 120 staff", body: "Dear Charlie,\n\nWe are refreshing all guest-facing uniforms for spring: reception, porters, restaurant, spa. Around 120 staff. Could Deborah and your team come out for a first conversation?\n\nSiobhán Lyons\nGeneral Manager, Brennock Hall", receivedAt: D(-1, 10, 10), channel: "Email",
      category: "New enquiry", priority: "High", dept: "Sales", assignee: "oscar", suggested: "Open OPP-2214 and book a creative consultation with Deborah", confidence: 0.96, status: "Routed", routedBy: "agent" },
    { id: "cm-lis-1122", messageId: "<LIS1122.jp@lisvane.ie>", fromName: "Joanne Price", fromEmail: "joanne.price@lisvane.ie", clientId: "c-lisvane", propertyId: "pr-lisvane",
      subject: "INV-7781 query", body: "Hi, INV-7781 charges us for 14 scarves but our stores received 12. Can you check before we pay? Joanne", receivedAt: D(-1, 11, 22), channel: "Email",
      category: "Financial", priority: "Normal", dept: "Accounts", assignee: "grainne", suggested: "Check SO-5509 dispatch against INV-7781 in Sage", confidence: 0.92, status: "Routed", routedBy: "agent" },
    { id: "cm-wex-1514", messageId: "<WEX1514.rt@thewexley.ie>", fromName: "Rory Tierney", fromEmail: "rory.tierney@thewexley.ie", clientId: "c-wexley", propertyId: "pr-wexley",
      subject: "Bar waistcoat, option B", body: "Deborah, the team prefer option B with the brass buttons. Happy to approve if the price holds. Rory", receivedAt: D(-1, 15, 14), channel: "Email",
      category: "Design approval", priority: "Normal", dept: "Design studio", assignee: "deborah", suggested: "Record approval on the Wexley waistcoat and confirm price with Oscar", confidence: 0.86, status: "Routed", routedBy: "agent", projectId: "PRJ-1038" },
    { id: "cm-fia-0950", messageId: "<FIA0950.cp@stfiacres.ie>", fromName: "Clare Phelan", fromEmail: "clare.phelan@stfiacres.ie", clientId: "c-fiacre", propertyId: "pr-fiacre",
      subject: "Ten more tunics", body: "Hi team, please send 10 more reception tunics, sizes on the attached sheet (tunics.xlsx). Thanks, Clare", receivedAt: D(0, 9, 50), channel: "Email",
      category: "Replenishment order", priority: "Normal", dept: "Client services", suggested: "Read the attached sheet and draft a replenishment order", confidence: 0.81, status: "New",
      extraction: {
        confidence: 0.81,
        fields: [
          { key: "customer", label: "Customer", value: "St Fiacre's Clinic", source: "Sender domain matches the account", sure: true },
          { key: "garment", label: "Garment", value: "Orla stretch shirt, sky (clinic tunic)", source: "\"reception tunics\" matched the clinic's usual item", sure: true },
          { key: "qty", label: "Quantity", value: "10", source: "tunics.xlsx, 10 rows", sure: true },
          { key: "sizes", label: "Sizes", value: "UK 10 ×3, UK 12 ×4, UK 14 ×2, row 9 unreadable", source: "Excel sheet validated against the Orla size range", sure: false, note: "Row 9 says \"22\", which is not in the Orla range. Probably UK 12 like the rest of reception. Confirm with Clare." },
          { key: "custom", label: "Customisation", value: "Clinic logo, left chest", source: "Previous order SO-5503", sure: true },
          { key: "price", label: "Price", value: "€37 each", source: "Price on SO-5503", sure: true },
        ],
        lines: [
          { garmentId: "ORL-SHT", colour: "Sky", size: "UK 10", qty: 3, customisation: "Clinic logo", unitPrice: 37, sku: "ORL-SHT-SKY-W10" },
          { garmentId: "ORL-SHT", colour: "Sky", size: "UK 12", qty: 5, customisation: "Clinic logo", unitPrice: 37, sku: "ORL-SHT-SKY-W12" },
          { garmentId: "ORL-SHT", colour: "Sky", size: "UK 14", qty: 2, customisation: "Clinic logo", unitPrice: 37, sku: "ORL-SHT-SKY-W14" },
        ],
      } },
    { id: "cm-kil-1640", messageId: "<KIL1640.md@kilcarra.ie>", fromName: "Mark Delaney", fromEmail: "mark.delaney@kilcarra.ie", clientId: "c-kilcarra", propertyId: "pr-kilcarra",
      subject: "Proposal pricing", body: "Charlie, we like the proposal. The board will ask whether the waistcoats can come in a bit lower. Mark", receivedAt: D(-2, 16, 40), channel: "Email",
      category: "Financial", priority: "Normal", dept: "Sales", assignee: "oscar", suggested: "Link to OPP-2211. Margin already below threshold; hold price", confidence: 0.84, status: "Waiting", routedBy: "person" },
    { id: "cm-mw-prev", messageId: "<CAMw1102.hb@merriwellhotel.ie>", fromName: "Hannah Byrne", fromEmail: "hannah.byrne@merriwellhotel.ie", clientId: "c-merriwell", propertyId: "pr-merriwell",
      subject: "Waistcoats arrived", body: "Thanks Ciara, the two waistcoats arrived and fit well. Hannah", receivedAt: D(-6, 11, 2), channel: "Email",
      category: "Delivery query", priority: "Low", dept: "Client services", assignee: "ciara", suggested: "No action needed", confidence: 0.99, status: "Done", orderId: "SO-5497" },
  ];

  /* ── orders already in flight ──────────────────────────────────────── */

  const ord = (id: string, clientId: string, propertyId: string, source: Order["source"], status: Order["status"], days: number, lines: Order["lines"], zedRef: string): Order => ({
    id, clientId, propertyId, source, status, createdAt: D(days, 10), lines, approvedBy: "Ciara Doyle",
    zedonk: { state: "synced", ref: zedRef, attempts: 1, lastAt: D(days, 10, 20) }, deliverTo: properties.find((p) => p.id === propertyId)!.deliveryAddress, flags: [],
    history: [{ at: D(days, 10), text: "Order created", who: "Ciara Doyle" }, { at: D(days, 10, 20), text: "Written to Zedonk as " + zedRef + " (simulated)", who: "Client Desk Agent" }],
  });
  const orders: Order[] = [
    ord("SO-5488", "c-corrig", "pr-corrig", "Email", "Dispatched", -5, [{ id: "l1", garmentId: "MAE-DRS", colour: "Navy", size: "Mixed", qty: 12, unitPrice: 92, customisation: "None", sku: "MAE-DRS-NVY" }], "ZD-SO-30188"),
    ord("SO-5497", "c-merriwell", "pr-merriwell", "Email", "Delivered", -12, [{ id: "l1", garmentId: "FIN-WST", colour: "Burgundy", size: "M", qty: 2, unitPrice: 70, customisation: "Merriwell buttons", sku: "FIN-WST-BUR-M" }], "ZD-SO-30172"),
    ord("SO-5503", "c-fiacre", "pr-fiacre", "Email", "In production", -8, [{ id: "l1", garmentId: "ORL-SHT", colour: "Sky", size: "Mixed", qty: 40, unitPrice: 37, customisation: "Clinic logo", sku: "ORL-SHT-SKY" }], "ZD-SO-30180"),
    ord("SO-5506", "c-wexley", "pr-wexley", "Phone", "Picking", -3, [{ id: "l1", garmentId: "HAV-TRS", colour: "Black", size: "Mixed", qty: 8, unitPrice: 60, customisation: "None", sku: "HAV-TRS-BLK" }], "ZD-SO-30194"),
    ord("SO-5509", "c-lisvane", "pr-lisvane", "Email", "Delivered", -9, [{ id: "l1", garmentId: "CRS-EMB", colour: "Thread to artwork", size: "One size", qty: 14, unitPrice: 155, customisation: "Winter scarf programme", sku: "LIS-SCF-W26" }], "ZD-SO-30183"),
    ord("SO-5510", "c-loughmere", "pr-loughmere", "Portal", "Approved", -2, [{ id: "l1", garmentId: "FIN-WST", colour: "Grey", size: "M", qty: 1, unitPrice: 72, customisation: "None", sku: "FIN-WST-GRY-M" }], "ZD-SO-30197"),
    ord("SO-5511", "c-corrig", "pr-corrig", "Project", "Picking", -1, [{ id: "l1", garmentId: "MAE-DRS", colour: "Navy", size: "Mixed", qty: 22, unitPrice: 96, customisation: "None", sku: "MAE-DRS-NVY" }], "ZD-SO-30199"),
    ord("SO-5494", "c-loughmere", "pr-loughmere", "Portal", "Delivered", -20, [{ id: "l1", garmentId: "LGH-SHT", colour: "White", size: "UK 10", qty: 2, unitPrice: 41, customisation: "None", sku: "LGH-SHT-WHT-W10" }], "ZD-SO-30160"),
  ];

  /* ── sales ─────────────────────────────────────────────────────────── */

  const opps: Opportunity[] = [
    { id: "OPP-2207", clientId: "c-ashbourne", property: "Ashbourne Manor", contact: "Elaine Corcoran", stage: "Won", departments: ["Reception", "Concierge", "Restaurant", "Bar"], wearers: 60, model: "Mixed", collection: "Ashbourne Heritage", value: 15300,
      next: "Handed to PRJ-1041", nextDue: D(-30), owner: "oscar", requirements: "Heritage feel for a restored Georgian house, navy with a soft heather accent, hard-wearing for a busy front of house, ready before the summer opening.",
      palette: [{ name: "Ashbourne navy", hex: "#1d2747" }, { name: "Heather blue", hex: "#8e9cc4" }, { name: "Horn", hex: "#7a5f45" }, { name: "Linen white", hex: "#f2efe8" }], boards: ["board3", "board6"],
      lines: [{ garmentId: "ASH-JKT", qty: 60, unitPrice: 145, unitCost: 84, model: "Bespoke" }, { garmentId: "ASH-TRS", qty: 60, unitPrice: 65, unitCost: 36, model: "Customised" }, { garmentId: "ASH-SHT", qty: 60, unitPrice: 45, unitCost: 25, model: "Ready-to-wear" }],
      delivery: "Jackets made in Guimarães, trousers in Łódź, shirts embroidered in Dublin. Two fitting days at the hotel before opening.", projectId: "PRJ-1041", quoteId: "Q-3318", marginApproval: "none" },
    { id: "OPP-2214", clientId: "c-brennock", property: "Brennock Hall", contact: "Siobhán Lyons", stage: "Consultation", departments: ["Reception", "Porters", "Restaurant", "Spa"], wearers: 120, model: "Mixed", collection: "To define", value: 41600,
      next: "Creative consultation with Deborah", nextDue: D(3, 11), owner: "oscar", requirements: "Spring refresh across four teams. Estate setting, wants something warmer than their current black.",
      palette: [{ name: "Moss", hex: "#4b5a3a" }, { name: "Oat", hex: "#d9cfbb" }, { name: "Peat", hex: "#3b2f2a" }], boards: ["board2", "board5"], lines: [], delivery: "To confirm after consultation.", marginApproval: "none" },
    { id: "OPP-2211", clientId: "c-kilcarra", property: "Kilcarra Golf Resort", contact: "Mark Delaney", stage: "Commercial approval", departments: ["Clubhouse", "Pro shop", "Restaurant"], wearers: 80, model: "Customised", collection: "Kilcarra Links", value: 38400,
      next: "Margin approval before sending revised proposal", nextDue: D(1, 12), owner: "oscar", requirements: "Clubhouse and restaurant teams, embroidered resort crest, easy care.",
      palette: [{ name: "Links green", hex: "#2f4a3a" }, { name: "Sand", hex: "#cbb89a" }, { name: "Sea", hex: "#5d7c8f" }], boards: ["board8", "board1"],
      lines: [{ garmentId: "LAR-JKT", qty: 80, unitPrice: 210, unitCost: 148, model: "Customised" }, { garmentId: "HAV-TRS", qty: 80, unitPrice: 95, unitCost: 66, model: "Ready-to-wear" }, { garmentId: "ORL-SHT", qty: 160, unitPrice: 45, unitCost: 30, model: "Ready-to-wear" }, { garmentId: "FIN-WST", qty: 50, unitPrice: 136, unitCost: 90, model: "Customised" }],
      delivery: "Ready-to-wear base from stock, embroidery in Dublin, six weeks from sign-off.", marginApproval: "requested", quoteId: "Q-3324" },
    { id: "OPP-2216", clientId: "c-wexley", property: "The Wexley Hotel", contact: "Rory Tierney", stage: "Design direction", departments: ["Bar"], wearers: 18, model: "Bespoke", collection: "Wexley bar", value: 4800,
      next: "Price option B with brass buttons", nextDue: D(1, 15), owner: "oscar", requirements: "Bar team waistcoat with more character than the banqueting kit.",
      palette: [{ name: "Bottle green", hex: "#23402f" }, { name: "Brass", hex: "#a8874e" }], boards: ["board4"], lines: [{ garmentId: "WEX-WST", qty: 18, unitPrice: 88, unitCost: 41, model: "Bespoke" }], delivery: "Made in the Dublin studio.", projectId: "PRJ-1038", marginApproval: "none" },
    { id: "OPP-2218", clientId: "c-corrig", property: "Corrig Bay Hotel", contact: "Fiona Keogh", stage: "Proposal", departments: ["Spa"], wearers: 22, model: "Ready-to-wear", collection: "Corrig spa", value: 6900,
      next: "Send proposal", nextDue: D(2, 10), owner: "oscar", requirements: "Spa team tunics and dresses, calm colours, ready for Easter.",
      palette: [{ name: "Sea glass", hex: "#9fb8ad" }, { name: "Stone", hex: "#c9c2b6" }], boards: ["board5"],
      lines: [{ garmentId: "MAE-DRS", qty: 44, unitPrice: 96, unitCost: 44, model: "Ready-to-wear" }, { garmentId: "ORL-SHT", qty: 44, unitPrice: 39, unitCost: 16, model: "Ready-to-wear" }], delivery: "From stock, two weeks.", marginApproval: "none" },
    { id: "OPP-2219", clientId: "c-fiacre", property: "St Fiacre's Clinic", contact: "Clare Phelan", stage: "Enquiry", departments: ["Reception", "Clinical support"], wearers: 40, model: "Ready-to-wear", collection: "Clinic 2027", value: 5600,
      next: "Qualify: sizes and budget", nextDue: D(4), owner: "oscar", requirements: "Refresh of reception tunics for 2027.", palette: [], boards: [], lines: [], delivery: "", marginApproval: "none" },
    { id: "OPP-2203", clientId: "c-lisvane", property: "Lisvane Retail", contact: "Joanne Price", stage: "Lost", departments: ["Stores"], wearers: 210, model: "Ready-to-wear", collection: "Winter knit", value: 18200,
      next: "Lost on price to an online supplier", nextDue: D(-18), owner: "oscar", requirements: "Store knitwear.", palette: [], boards: [], lines: [], delivery: "", marginApproval: "none" },
  ];

  /* ── projects ──────────────────────────────────────────────────────── */

  const ws = (id: string, name: string, owner: string, status: Project["workstreams"][number]["status"], s: number, e: number, dependsOn: string[], note: string, lane: Project["workstreams"][number]["lane"]) =>
    ({ id, name, owner, status, start: D(s), end: D(e), dependsOn, note, lane });

  const projects: Project[] = [
    { id: "PRJ-1041", name: "Ashbourne Manor rollout", clientId: "c-ashbourne", propertyId: "pr-ashbourne", oppId: "OPP-2207", quoteId: "Q-3318", models: ["Bespoke", "Customised", "Ready-to-wear"], owner: "laya", designLead: "deborah",
      wearers: 60, value: 15300, cost: 8700, actualCost: 3120, start: D(-42), due: D(84), health: "At risk",
      risk: "Jacket sample v2 is late: the heather piping is late from the mill. Client review slipped 6 days and the first fitting day is at risk.",
      brief: "Front-of-house uniforms for a restored Georgian house reopening as a five-star hotel. 60 wearers across reception, concierge, restaurant and bar.",
      brandDirection: "Quiet heritage. Ashbourne navy with a heather-blue accent drawn from the house's original wallpaper, horn buttons, nothing shiny.",
      palette: [{ name: "Ashbourne navy", hex: "#1d2747" }, { name: "Heather blue", hex: "#8e9cc4" }, { name: "Horn", hex: "#7a5f45" }, { name: "Linen white", hex: "#f2efe8" }],
      boards: ["board3", "board6", "board1"],
      fabrics: [{ name: "Navy wool barathea", detail: "Ave Tailoring Atelier, 280 g", status: "In stock at the mill" }, { name: "Heather-blue piping", detail: "Silk-blend cord, 3 mm", status: "Late: due in 9 days" }, { name: "Horn buttons", detail: "20 mm and 15 mm", status: "Received" }, { name: "Collar monogram thread", detail: "Madeira 1843", status: "In Dublin" }],
      collection: [{ garmentId: "ASH-JKT", qty: 60, model: "Bespoke", unitPrice: 145, unitCost: 84 }, { garmentId: "ASH-TRS", qty: 60, model: "Customised", unitPrice: 65, unitCost: 36 }, { garmentId: "ASH-SHT", qty: 60, model: "Ready-to-wear", unitPrice: 45, unitCost: 25 }],
      commercialSignOff: false, quantitiesConfirmed: false,
      workstreams: [
        ws("w1", "Creative consultation", "deborah", "Done", -42, -40, [], "Two sessions with Elaine and the GM.", "Design"),
        ws("w2", "Mood boards and brand direction", "deborah", "Done", -40, -33, ["w1"], "Heritage board approved by the GM.", "Design"),
        ws("w3", "Jacket design and sampling", "deborah", "Blocked", -33, 4, ["w2"], "v2 is waiting on heather piping. v3 can be made with in-stock cord.", "Design"),
        ws("w4", "Trouser customisation sample", "sinead", "Done", -30, -18, ["w2"], "Side tape approved first time.", "Design"),
        ws("w5", "Shirt selection (ready-to-wear)", "sinead", "Done", -30, -24, ["w2"], "Orla base with collar monogram. No sampling round needed.", "Design"),
        ws("w6", "Commercial sign-off", "charlie", "Waiting", -10, 2, ["w2"], "Quote Q-3318, €15,300 at 43.1%. Waiting on Charlie.", "Commercial"),
        ws("w7", "Confirm quantities and size run (Swan)", "ruth", "In progress", -14, 5, ["w2"], "52 of 60 staff measured through Swan. 8 invites outstanding.", "Fitting"),
        ws("w8", "Pattern digitisation", "marek", "In progress", -12, 8, ["w3"], "Base block digitised. Grading waits for the final jacket.", "Production"),
        ws("w9", "Jacket production PB-118, Guimarães", "tomas", "Not started", 9, 49, ["w3", "w6", "w7"], "Locked until the sample, sign-off and quantities are in.", "Production"),
        ws("w10", "Trouser production PB-119, Łódź", "tomas", "In progress", -6, 35, ["w4"], "Cutting this week.", "Production"),
        ws("w11", "Shirts and collar embroidery PB-120", "sinead", "Waiting", 10, 40, ["w5", "w7"], "Waiting on confirmed sizes.", "Production"),
        ws("w12", "Fitting days at the hotel", "ruth", "Not started", 63, 64, ["w9", "w10", "w11"], "Two days on site, 30 fittings a day.", "Fitting"),
        ws("w13", "Delivery and rollout", "paul", "Not started", 77, 84, ["w12"], "Bagged and named per wearer.", "Fitting"),
      ] },
    { id: "PRJ-1038", name: "Wexley bar waistcoat", clientId: "c-wexley", propertyId: "pr-wexley", oppId: "OPP-2216", models: ["Bespoke"], owner: "oscar", designLead: "deborah", wearers: 18, value: 1584, cost: 738, actualCost: 210,
      start: D(-21), due: D(40), health: "On track", brief: "A bar waistcoat with more character than the banqueting kit.", brandDirection: "Bottle green moleskin, brass buttons, a little Dublin pub.",
      palette: [{ name: "Bottle green", hex: "#23402f" }, { name: "Brass", hex: "#a8874e" }, { name: "Oxford white", hex: "#f1efe9" }], boards: ["board4"],
      fabrics: [{ name: "Bottle green moleskin", detail: "Dublin stock", status: "In studio" }, { name: "Brass buttons", detail: "18 mm", status: "Ordered" }],
      collection: [{ garmentId: "WEX-WST", qty: 18, model: "Bespoke", unitPrice: 88, unitCost: 41 }], commercialSignOff: true, quantitiesConfirmed: true,
      workstreams: [
        ws("w1", "Design options A and B", "deborah", "Done", -21, -10, [], "Two options presented.", "Design"),
        ws("w2", "Client choice", "deborah", "In progress", -10, 1, ["w1"], "Rory prefers option B.", "Design"),
        ws("w3", "Make in Dublin studio", "sinead", "Not started", 3, 30, ["w2"], "18 waistcoats.", "Production"),
        ws("w4", "Fit and deliver", "ruth", "Not started", 33, 40, ["w3"], "", "Fitting"),
      ] },
    { id: "PRJ-1040", name: "Corrig Bay spa team", clientId: "c-corrig", propertyId: "pr-corrig", oppId: "OPP-2218", models: ["Ready-to-wear"], owner: "ciara", designLead: "sinead", wearers: 22, value: 5940, cost: 2640, actualCost: 0,
      start: D(-4), due: D(30), health: "On track", brief: "Spa team dresses and shirts from stock.", brandDirection: "Calm sea colours.",
      palette: [{ name: "Sea glass", hex: "#9fb8ad" }, { name: "Stone", hex: "#c9c2b6" }], boards: ["board5"], fabrics: [],
      collection: [{ garmentId: "MAE-DRS", qty: 44, model: "Ready-to-wear", unitPrice: 96, unitCost: 44 }, { garmentId: "ORL-SHT", qty: 44, model: "Ready-to-wear", unitPrice: 39, unitCost: 16 }], commercialSignOff: false, quantitiesConfirmed: false,
      workstreams: [
        ws("w1", "Creative consultation", "deborah", "Not needed", -4, -4, [], "Ready-to-wear: catalogue choice only.", "Design"),
        ws("w2", "Sampling rounds", "sinead", "Not needed", -4, -4, [], "Ready-to-wear: no sampling.", "Design"),
        ws("w3", "Size run from Swan", "ruth", "In progress", -2, 6, [], "Invites sent to 22 staff.", "Fitting"),
        ws("w4", "Pick from Ballymount stock", "paul", "Not started", 8, 12, ["w3"], "", "Production"),
        ws("w5", "Deliver", "paul", "Not started", 14, 16, ["w4"], "", "Fitting"),
      ] },
    { id: "PRJ-1029", name: "Merriwell managed uniforms 2026", clientId: "c-merriwell", propertyId: "pr-merriwell", models: ["Ready-to-wear", "Customised"], owner: "ciara", designLead: "sinead", wearers: 46, value: 21400, cost: 10900, actualCost: 10450,
      start: D(-330), due: D(29), health: "On track", brief: "Year-round managed programme: replenishment, starters, leavers, alterations.", brandDirection: "Navy Larson with the Merriwell crest.",
      palette: [{ name: "Merriwell navy", hex: "#1f2a44" }, { name: "Crest gold", hex: "#b8995a" }], boards: ["board1"], fabrics: [],
      collection: [{ garmentId: "LAR-JKT", qty: 46, model: "Customised", unitPrice: 148, unitCost: 74 }, { garmentId: "HAV-TRS", qty: 92, model: "Ready-to-wear", unitPrice: 58, unitCost: 29 }], commercialSignOff: true, quantitiesConfirmed: true,
      workstreams: [
        ws("w1", "Annual review", "ciara", "Done", -60, -58, [], "", "Commercial"),
        ws("w2", "Fitting day today", "ruth", "In progress", 0, 0, [], "Six appointments at the hotel.", "Fitting"),
        ws("w3", "2027 renewal", "charlie", "Waiting", 10, 29, ["w1"], "Renewal out for signature.", "Commercial"),
      ] },
  ];

  const versions: DesignVersion[] = [
    { id: "v-ashjkt-1", projectId: "PRJ-1041", garmentId: "ASH-JKT", label: "v1", status: "Superseded", image: "sketch", changes: "First toile from Deborah's sketch. Structured shoulder, plain lapel.", submittedAt: D(-28), decidedAt: D(-25),
      feedback: [{ at: D(-25, 14), who: "Elaine Corcoran", text: "Love the colour. The shoulder feels too formal for us: softer please, and can the lapel carry the heather accent?" }] },
    { id: "v-ashjkt-2", projectId: "PRJ-1041", garmentId: "ASH-JKT", label: "v2", status: "Delayed", image: "mannequinJacket", changes: "Softer shoulder, heather-blue piping on the lapel and cuffs.",
      feedback: [{ at: D(-2, 10), who: "Tomás Kiely", text: "Mill has moved the heather cord by 9 days. v2 cannot be finished until it lands." }] },
    { id: "v-ashjkt-3", projectId: "PRJ-1041", garmentId: "ASH-JKT", label: "v3", status: "Draft", image: "bespokeJacket", changes: "v2 shape, finished with heather cord from Ave Tailoring's stock (same colour, 2.5 mm). Ready to show Elaine.", feedback: [] },
    { id: "v-ashtrs-1", projectId: "PRJ-1041", garmentId: "ASH-TRS", label: "v1", status: "Approved", image: "lineupJackets", changes: "Haven base, heather side tape.", submittedAt: D(-22), decidedAt: D(-18), feedback: [{ at: D(-18, 11), who: "Elaine Corcoran", text: "Perfect, approved." }] },
    { id: "v-ashsht-1", projectId: "PRJ-1041", garmentId: "ASH-SHT", label: "v1", status: "Approved", image: "couple", changes: "Orla shirt with the Ashbourne monogram on the collar point.", submittedAt: D(-26), decidedAt: D(-24), feedback: [{ at: D(-24, 9), who: "Elaine Corcoran", text: "Approved." }] },
    { id: "v-wexwst-a", projectId: "PRJ-1038", garmentId: "WEX-WST", label: "Option A", status: "Superseded", image: "manWaistcoat", changes: "Horn buttons, notched hem.", submittedAt: D(-10), decidedAt: D(-1), feedback: [] },
    { id: "v-wexwst-b", projectId: "PRJ-1038", garmentId: "WEX-WST", label: "Option B", status: "In client review", image: "mannequinWaistcoat", changes: "Brass buttons, straight hem, satin back.", submittedAt: D(-10), feedback: [{ at: D(-1, 15, 14), who: "Rory Tierney", text: "The team prefer option B with the brass buttons. Happy to approve if the price holds." }] },
  ];

  const batches: Batch[] = [
    { id: "PB-118", projectId: "PRJ-1041", partner: "Ave Tailoring Atelier, Guimarães", garmentId: "ASH-JKT", qty: 60, stage: "Locked", po: "PO-6120 (draft)", due: D(49),
      materials: [{ name: "Navy wool barathea", eta: D(-3), ok: true }, { name: "Heather-blue piping", eta: D(9), ok: false }, { name: "Horn buttons", eta: D(-10), ok: true }],
      unlockNeeds: ["Jacket sample approved", "Commercial sign-off", "Quantities confirmed"] },
    { id: "PB-119", projectId: "PRJ-1041", partner: "Szwalnia Wisła, Łódź", garmentId: "ASH-TRS", qty: 60, stage: "Cutting", po: "PO-6117", due: D(35), materials: [{ name: "Navy wool-blend", eta: D(-8), ok: true }, { name: "Heather side tape", eta: D(-8), ok: true }] },
    { id: "PB-120", projectId: "PRJ-1041", partner: "Dublin studio", garmentId: "ASH-SHT", qty: 60, stage: "Locked", po: "PO-6119", due: D(40), materials: [{ name: "Orla shirts, white", eta: D(6), ok: true }, { name: "Monogram thread", eta: D(-4), ok: true }], unlockNeeds: ["Quantities confirmed"] },
    { id: "PB-121", projectId: "PRJ-1038", partner: "Dublin studio", garmentId: "WEX-WST", qty: 18, stage: "Locked", due: D(30), materials: [{ name: "Bottle green moleskin", eta: D(-5), ok: true }, { name: "Brass buttons", eta: D(4), ok: true }], unlockNeeds: ["Design approved"] },
    { id: "PB-115", orderId: "SO-5503", partner: "RTW supplier", garmentId: "ORL-SHT", qty: 40, stage: "In transit", po: "PO-6108", due: D(3), shipment: "DHL 4471 2291", materials: [] },
    { id: "PB-117", orderId: "SO-5497", partner: "Dublin studio", garmentId: "FIN-WST", qty: 6, stage: "Quality check", due: D(2), qc: "Button spacing checked on 4 of 6", materials: [] },
    { id: "PB-116", projectId: "PRJ-1040", partner: "RTW supplier", garmentId: "MAE-DRS", qty: 22, stage: "Received", po: "PO-6111", due: D(-1), qc: "Passed", materials: [] },
  ];

  const resources: Resource[] = [
    { id: "res-alt", name: "Dublin alterations", team: "Sinéad Brennan and two seamstresses", hoursPerWeek: [80, 80, 80, 80] },
    { id: "res-pattern", name: "Pattern and digitisation", team: "Marek Nowak", hoursPerWeek: [38, 38, 38, 38] },
    { id: "res-emb", name: "Embroidery", team: "Dublin studio", hoursPerWeek: [30, 30, 30, 30] },
    { id: "res-fit", name: "Fitting team", team: "Ruth Carroll", hoursPerWeek: [32, 32, 32, 32] },
  ];
  const cm = (id: string, label: string, hours: number, week: number, movable: boolean, projectId?: string, clientId?: string, clientDay?: number): Commitment =>
    ({ id, label, hours, week, movable, projectId, clientId, clientDate: clientDay !== undefined ? D(clientDay) : undefined });
  const commitments: Commitment[] = [
    // Dublin alterations, keyed by resource prefix
    cm("res-alt:c1", "Merriwell fitting day alterations", 22, 0, false, "PRJ-1029", "c-merriwell", 5),
    cm("res-alt:c2", "St Fiacre's tunic hems", 18, 0, false, undefined, "c-fiacre", 6),
    cm("res-alt:c3", "Studio samples", 36, 0, true),
    cm("res-alt:c4", "Ashbourne jacket v3 finishing", 8, 1, false, "PRJ-1041", "c-ashbourne", 9),
    cm("res-alt:c5", "Ashbourne pre-fit alterations", 34, 1, false, "PRJ-1041", "c-ashbourne", 12),
    cm("res-alt:c6", "Merriwell sleeve adjustments", 14, 1, false, "PRJ-1029", "c-merriwell", 11),
    cm("res-alt:c7", "Wexley banqueting jackets", 12, 1, true, undefined, "c-wexley", 21),
    cm("res-alt:c8", "Corrig Bay hems", 10, 1, false, "PRJ-1040", "c-corrig", 12),
    cm("res-alt:c9", "Wexley waistcoat make", 14, 1, true, "PRJ-1038", "c-wexley", 30),
    cm("res-alt:c10", "Wexley waistcoat make", 30, 2, true, "PRJ-1038", "c-wexley", 30),
    cm("res-alt:c11", "Loughmere repairs", 12, 2, true, undefined, "c-loughmere", 25),
    cm("res-alt:c12", "Studio samples", 12, 2, true),
    cm("res-alt:c13", "Studio samples", 40, 3, true),
    cm("res-pattern:c1", "Ashbourne jacket digitisation", 26, 0, false, "PRJ-1041"),
    cm("res-pattern:c2", "Ashbourne grading", 30, 1, false, "PRJ-1041"),
    cm("res-pattern:c3", "Brennock Hall early blocks", 10, 2, true),
    cm("res-emb:c1", "Lisvane scarves rework", 6, 0, true),
    cm("res-emb:c2", "Merriwell crests", 8, 1, false, "PRJ-1029"),
    cm("res-emb:c3", "Ashbourne collar monograms", 24, 2, false, "PRJ-1041"),
    cm("res-fit:c1", "Merriwell fitting day", 8, 0, false, "PRJ-1029", "c-merriwell", 0),
    cm("res-fit:c2", "Corrig Bay size checks", 6, 1, false, "PRJ-1040"),
    cm("res-fit:c3", "Swan follow-ups, Ashbourne", 10, 1, true, "PRJ-1041"),
  ];

  /* Today's fitting day at The Merriwell (Ruth's tablet), plus the next ones. */
  const fit = (id: string, employeeId: string, h: number, m: number, garmentsList: { garmentId: string; size: string }[], days = 0, status: Fitting["status"] = "Booked"): Fitting =>
    ({ id, propertyId: employees.find((e) => e.id === employeeId)!.propertyId, projectId: "PRJ-1029", employeeId, at: D(days, h, m), place: "Meeting room 2, The Merriwell", fitter: "ruth", garments: garmentsList, status, alterationIds: [] });
  const fittings: Fitting[] = [
    fit("ft-1", "e-megan", 10, 0, [{ garmentId: "LAR-JKT", size: "UK 10" }, { garmentId: "HAV-TRS", size: "UK 10" }]),
    fit("ft-2", "e-hana", 10, 30, [{ garmentId: "LAR-JKT", size: "UK 8" }]),
    fit("ft-3", "e-niall", 11, 0, [{ garmentId: "LAR-JKT", size: "40R" }, { garmentId: "HAV-TRS", size: "32R" }]),
    fit("ft-4", "e-ruairi", 11, 30, [{ garmentId: "FIN-WST", size: "M" }, { garmentId: "HAV-TRS", size: "32R" }]),
    fit("ft-5", "e-tomasz", 12, 0, [{ garmentId: "KEN-COT", size: "44R" }]),
    fit("ft-6", "e-grace", 12, 30, [{ garmentId: "LAR-JKT", size: "UK 10" }]),
    { id: "ft-7", propertyId: "pr-loughmere", employeeId: "e-chloe", at: D(3, 14, 0), place: "Uniform room, Loughmere House", fitter: "ruth", garments: [{ garmentId: "LGH-JKT", size: "UK 8" }], status: "Booked", alterationIds: [] },
    { id: "ft-0", propertyId: "pr-merriwell", projectId: "PRJ-1029", employeeId: "e-ellen", at: D(-7, 11, 0), place: "Meeting room 2, The Merriwell", fitter: "ruth", garments: [{ garmentId: "LAR-JKT", size: "UK 12" }], status: "Done", alterationIds: ["alt-0"], notes: "Sleeves 1 cm shorter." },
  ];
  const alterations: Alteration[] = [
    { id: "alt-0", employeeId: "e-ellen", garmentId: "LAR-JKT", note: "Shorten sleeves 1 cm", hours: 0.75, status: "Done", fittingId: "ft-0" },
    { id: "alt-1", employeeId: "e-kevin", garmentId: "HAV-TRS", note: "Let out waist 2 cm", hours: 0.5, status: "In studio" },
  ];

  const requests: PortalRequest[] = [
    { id: "PR-2087", propertyId: "pr-loughmere", employeeId: "e-orla", kind: "Replacement", lines: [{ garmentId: "LGH-SHT", colour: "White", size: "UK 10", qty: 1 }], status: "Ordered", raisedBy: "Orla Cullen", raisedAt: D(-21), decidedBy: "Declan Moore", decidedAt: D(-20), orderId: "SO-5494", note: "Collar worn" },
    { id: "PR-2090", propertyId: "pr-loughmere", kind: "Replenishment", lines: [{ garmentId: "LGH-TRS", colour: "Charcoal", size: "32R", qty: 2 }, { garmentId: "LGH-TRS", colour: "Charcoal", size: "UK 10", qty: 1 }], status: "Awaiting approval", raisedBy: "Aisling Furlong", raisedAt: D(-1, 16), note: "Running low after the summer" },
  ];

  const invoices: Invoice[] = [
    { id: "INV-7781", clientId: "c-lisvane", orderId: "SO-5509", amount: 2180, issued: D(-9), due: D(21), status: "Queried", sage: "SI-7781", note: "14 billed, 12 received" },
    { id: "INV-7790", clientId: "c-corrig", orderId: "SO-5488", amount: 1104, issued: D(-4), due: D(26), status: "Outstanding", sage: "SI-7790" },
    { id: "INV-7768", clientId: "c-merriwell", projectId: "PRJ-1029", amount: 5860, issued: D(-48), due: D(-18), status: "Paid", sage: "SI-7768" },
    { id: "INV-7772", clientId: "c-wexley", amount: 1940, issued: D(-39), due: D(-9), status: "Overdue", sage: "SI-7772" },
    { id: "INV-7795", clientId: "c-ashbourne", projectId: "PRJ-1041", amount: 4590, issued: D(-7), due: D(7), status: "Outstanding", sage: "SI-7795", note: "30% deposit on Q-3318" },
    { id: "INV-7759", clientId: "c-fiacre", orderId: "SO-5503", amount: 2600, issued: D(-46), due: D(-16), status: "Overdue", sage: "SI-7759" },
    { id: "INV-7799", clientId: "c-loughmere", amount: 1184, issued: D(-2), due: D(28), status: "Outstanding", sage: "SI-7799" },
    { id: "INV-7740", clientId: "c-merriwell", projectId: "PRJ-1029", amount: 4210, issued: D(-80), due: D(-50), status: "Paid", sage: "SI-7740" },
    { id: "INV-7802", clientId: "c-wexley", orderId: "SO-5506", amount: 480, issued: D(-1), due: D(29), status: "Outstanding", sage: "SI-7802" },
  ];

  const approvals: Approval[] = [
    { id: "a1", kind: "Commercial sign-off", title: "Ashbourne Manor commercial sign-off", detail: "Quote Q-3318: €15,300 ex VAT, direct cost €8,700, gross profit €6,600, margin 43.1%. Signing off unlocks jacket production once the sample and quantities are in.", amount: 15300, raisedBy: "commercial", ref: { kind: "project", id: "PRJ-1041" }, status: "Awaiting Charlie", at: D(-1, 17, 10) },
    { id: "a2", kind: "Margin exception", title: "Kilcarra Golf Resort proposal at 31.2%", detail: "€38,400 proposal is below the 38% margin threshold. Commercial Assistant suggests holding price and moving the waistcoat to the Finn base to reach 38.6%.", amount: 38400, raisedBy: "commercial", ref: { kind: "opp", id: "OPP-2211" }, status: "Awaiting Charlie", at: D(-1, 12, 30) },
    { id: "a3", kind: "Purchase order", title: "Air freight for heather piping, PO-6121", detail: "€1,240 to bring the heather-blue cord from the mill by air. Recovers 6 of the 9 days on the Ashbourne jacket.", amount: 1240, raisedBy: "production", ref: { kind: "batch", id: "PB-118" }, status: "Awaiting Charlie", at: D(0, 7, 30) },
    { id: "a0", kind: "Customer email", title: "Credit note CN-311 to Lisvane Retail", detail: "€310 for two scarves short-shipped on SO-5509.", amount: 310, raisedBy: "grainne", ref: { kind: "invoice", id: "INV-7781" }, status: "Approved", at: D(-3), decidedAt: D(-3, 15) },
  ];

  const tasks: Task[] = [
    { id: "t-1", title: "Chase Ave Tailoring for the heather piping date", owner: "tomas", due: D(0, 12), ref: { kind: "batch", id: "PB-118" }, status: "Open", source: "Production Coordinator", createdAt: D(-1) },
    { id: "t-2", title: "Send Swan invites to the 8 unmeasured Ashbourne staff", owner: "ruth", due: D(1), ref: { kind: "project", id: "PRJ-1041" }, status: "Open", source: "Uniform Management Agent", createdAt: D(-1) },
    { id: "t-3", title: "Book Brennock Hall creative consultation", owner: "oscar", due: D(1, 12), ref: { kind: "opp", id: "OPP-2214" }, status: "Open", source: "Client Desk Agent", createdAt: D(-1) },
    { id: "t-4", title: "Check SO-5509 dispatch against INV-7781", owner: "grainne", due: D(0, 16), ref: { kind: "invoice", id: "INV-7781" }, status: "Open", source: "Client Desk Agent", createdAt: D(-1) },
    { id: "t-5", title: "Cost option B for the Wexley bar waistcoat", owner: "oscar", due: D(1, 15), ref: { kind: "project", id: "PRJ-1038" }, status: "Open", source: "Commercial Assistant", createdAt: D(-1) },
    { id: "t-6", title: "Recover garments from Patrick Shiels before Friday", owner: "ciara", due: D(3), ref: { kind: "employee", id: "e-patrick" }, status: "Open", source: "Uniform Management Agent", createdAt: D(-2) },
    { id: "t-7", title: "Pack the fitting kit for The Merriwell", owner: "ruth", due: D(0, 8), ref: { kind: "project", id: "PRJ-1029" }, status: "Done", source: "Ruth Carroll", createdAt: D(-2) },
  ];

  const log: LogEvent[] = [
    { id: "lg-1", at: D(0, 8, 12), who: "Client Desk Agent", text: "Read an email from Hannah Byrne and recognised a replenishment order", ref: { kind: "comm", id: "cm-mw-0812" }, tone: "info" },
    { id: "lg-2", at: D(0, 7, 44), who: "Client Desk Agent", text: "Routed Elaine Corcoran's sample question to Deborah and linked it to PRJ-1041", ref: { kind: "comm", id: "cm-ash-0744" }, tone: "info" },
    { id: "lg-3", at: D(0, 7, 30), who: "Production Coordinator", text: "Raised PO-6121 for air freight on the heather piping, waiting for Charlie", ref: { kind: "approval", id: "a3" }, tone: "warn" },
    { id: "lg-4", at: D(0, 7, 0), who: "Executive Intelligence", text: "Prepared Charlie's morning brief: four decisions", tone: "info" },
    { id: "lg-5", at: D(-1, 16, 40), who: "Swan (simulated)", text: "Sent a size recommendation for Darragh Kenny, Loughmere House", ref: { kind: "employee", id: "e-darragh" }, tone: "ok" },
    { id: "lg-6", at: D(-1, 12, 30), who: "Commercial Assistant", text: "Flagged the Kilcarra proposal at 31.2% margin", ref: { kind: "opp", id: "OPP-2211" }, tone: "warn" },
    { id: "lg-7", at: D(-2, 9, 10), who: "Operations Coordinator", text: "Found Dublin alterations 12 hours over next week", ref: { kind: "batch", id: "PB-118" }, tone: "warn" },
  ];

  const integrations: Integration[] = [
    { id: "zedonk", name: "Zedonk", role: "Fashion ERP: catalogue, costings, stock, purchase orders, production", owner: "tomas", state: "Proposed · simulated", lastSync: D(0, 7, 58),
      objects: ["Styles and colourways", "Costings", "Stock by location", "Purchase orders", "Sales orders", "Production orders"],
      mapping: [{ from: "Garment", to: "Style", status: "Mapped" }, { from: "Variant", to: "Colourway and size", status: "Mapped" }, { from: "Order", to: "Sales order", status: "Mapped" }, { from: "Production batch", to: "Production order", status: "To verify" }, { from: "Customer-held stock", to: "Location: customer", status: "To verify" }],
      history: [{ at: D(0, 7, 58), text: "Pulled 214 styles and 3,180 stock lines (simulated)", ok: true }, { at: D(-1, 18, 2), text: "Wrote SO-5506 as ZD-SO-30194 (simulated)", ok: true }], failNext: false },
    { id: "sage", name: "Sage", role: "Accounting: invoices, receivables, credit notes", owner: "grainne", state: "Proposed · simulated", lastSync: D(0, 6, 30),
      objects: ["Sales invoices", "Receipts", "Credit notes", "Customer balances"], mapping: [{ from: "Invoice", to: "Sales invoice", status: "Mapped" }, { from: "Client", to: "Customer account", status: "Mapped" }, { from: "Project", to: "Analysis code", status: "To verify" }],
      history: [{ at: D(0, 6, 30), text: "Read 9 open invoices (simulated)", ok: true }], failNext: false },
    { id: "swan", name: "Swan", role: "Digital sizing: recommendations and fitting status", owner: "ruth", state: "Proposed · simulated", lastSync: D(-1, 16, 40),
      objects: ["Size recommendations", "Measurement status", "Fitting references"], mapping: [{ from: "Employee", to: "Swan wearer", status: "Mapped" }, { from: "Category size", to: "Recommendation", status: "Mapped" }, { from: "Body measurements", to: "Not imported (privacy)", status: "Mapped" }],
      history: [{ at: D(-1, 16, 40), text: "Received 1 recommendation for Loughmere House (simulated)", ok: true }], failNext: false },
    { id: "email", name: "Email (shared inbox)", role: "Ingests customer requests and order emails", owner: "ciara", state: "Proposed · simulated", lastSync: D(0, 9, 50),
      objects: ["orders@ and hello@ inboxes", "Attachments"], mapping: [{ from: "Message", to: "Communication", status: "Mapped" }, { from: "Message-ID", to: "Duplicate key", status: "Mapped" }],
      history: [{ at: D(0, 9, 50), text: "Read 4 new messages (simulated)", ok: true }], failNext: false },
    { id: "excel", name: "Excel", role: "Legacy order sheets: import and validation", owner: "ciara", state: "Proposed · simulated", lastSync: D(-3, 14),
      objects: ["Order sheets", "Size lists"], mapping: [{ from: "Sheet row", to: "Order line", status: "To verify" }], history: [{ at: D(-3, 14), text: "Validated 2025 order book: 1,284 rows, 31 flagged (simulated)", ok: true }], failNext: false },
    { id: "slack", name: "Slack", role: "Optional notifications, if adopted", owner: "laya", state: "Pending adoption", lastSync: 0,
      objects: ["Channel notifications"], mapping: [{ from: "Approval", to: "#approvals message", status: "To verify" }], history: [], failNext: false },
  ];

  const suggestions: AgentSuggestion[] = [
    { id: "sg-desk", agent: "desk", trigger: "Email from hannah.byrne@merriwellhotel.ie at 08:12", input: "The email, agreement AGR-MW-26, the Larson catalogue entry and the Merriwell customer record",
      proposal: "Draft an order for 3 navy Larson jackets, UK 10, Merriwell crest v3, €444. Route to Client services.", approval: "You approve the order before anything is written to Zedonk",
      evidence: [{ kind: "comm", id: "cm-mw-0812", label: "Email 08:12" }, { kind: "client", id: "c-merriwell", label: "AGR-MW-26" }, { kind: "garment", id: "LAR-JKT", label: "LAR-JKT" }], action: "open-merriwell", state: "Proposed" },
    { id: "sg-ops", agent: "ops", trigger: "Dublin alterations next week: 92 committed of 80 hours", input: "Capacity plan, client dates on every commitment",
      proposal: "Move the Wexley banqueting jackets (12 hours, due in three weeks) to the week after. No client date moves.", approval: "Laya or Charlie confirms. Client dates never move automatically",
      evidence: [{ kind: "client", id: "c-wexley", label: "Wexley alterations" }, { kind: "project", id: "PRJ-1041", label: "Ashbourne pre-fit" }], action: "rebalance", state: "Proposed" },
    { id: "sg-commercial", agent: "commercial", trigger: "Kilcarra proposal margin 31.2%, threshold 38%", input: "Zedonk costings, the proposal lines, Mark Delaney's email",
      proposal: "Hold the price. Move the waistcoat to the Finn ready-to-wear base, which takes the margin to 38.6%.", approval: "Price commitments need Charlie",
      evidence: [{ kind: "opp", id: "OPP-2211", label: "OPP-2211" }, { kind: "approval", id: "a2", label: "Approval a2" }], action: "open-kilcarra", state: "Proposed" },
    { id: "sg-production", agent: "production", trigger: "Heather piping ETA moved 9 days later", input: "Mill confirmation, PB-118, the Ashbourne fitting dates",
      proposal: "Air-freight the cord for €1,240 (recovers 6 days) and show Elaine v3, finished with Ave Tailoring's in-stock cord, this week.", approval: "Purchase orders need Charlie",
      evidence: [{ kind: "batch", id: "PB-118", label: "PB-118" }, { kind: "version", id: "v-ashjkt-3", label: "Sample v3" }, { kind: "approval", id: "a3", label: "PO-6121" }], action: "approve-a3", state: "Proposed" },
    { id: "sg-uniforms", agent: "uniforms", trigger: "Darragh Kenny starts at Loughmere House next Monday", input: "Front of House entitlement, Swan recommendation, Loughmere stockroom",
      proposal: "Reserve the one 40R jacket already in Loughmere's stockroom and order only 2 shirts and 2 trousers.", approval: "Loughmere's manager approves the request in the portal",
      evidence: [{ kind: "employee", id: "e-darragh", label: "Darragh Kenny" }, { kind: "stock", id: "st-lgh-jkt-40R", label: "Jacket 40R in stock" }], action: "open-portal", state: "Proposed" },
    { id: "sg-briefing", agent: "briefing", trigger: "Every weekday morning", input: "Every open decision across orders, projects, capacity and approvals",
      proposal: "Morning brief: four decisions, the rest is moving.", approval: "Read only", evidence: [{ kind: "approval", id: "a1", label: "Ashbourne sign-off" }], action: "open-brief", state: "Done", result: "Brief posted at 08:20" },
  ];

  return {
    v: SEED_VERSION, seededAt: b, people, clients, properties, contacts, departments, roles, garments, agreements, comms, orders, opps, projects, versions, batches,
    resources, commitments, employees, allocations, stock, moves, requests, fittings, alterations, invoices, approvals, tasks, log, integrations, suggestions, seq: 100,
  };
}
