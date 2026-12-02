/* Demo data and pure helpers for the Pulse prototype (DVProfessional). */

const INK="var(--ink)", BODY="var(--body)", DIM="var(--dim)", FAINT="var(--faint)";
const LIME="var(--accent)", GREEN="var(--ok)", AMBER="var(--warn)", RED="var(--bad)", NEUTRAL="var(--neutral)";
const MONO="var(--mono)";

const ICONS = {
  navHome:"M12 3.2 3.6 9.1v10a1.5 1.5 0 0 0 1.5 1.5h13.8a1.5 1.5 0 0 0 1.5-1.5v-10L12 3.2Z M8.9 13.1h2l1-2.6 1.5 5 1.1-2.4h1.6",
  navAgents:"M12 2.4v2.3 M12 2.4a.9.9 0 1 0 0-.02 M8.2 6.5h7.6A2.2 2.2 0 0 1 18 8.7v5.1a2.2 2.2 0 0 1-2.2 2.2H8.2A2.2 2.2 0 0 1 6 13.8V8.7a2.2 2.2 0 0 1 2.2-2.2Z M9.9 10.6v1.4 M14.1 10.6v1.4 M6 10h-1.9 M18 10h1.9 M9.2 18.6h5.6 M9.2 21.2h5.6",
  navDash:"M4 5.6h7.2v5.1H4V5.6Z M13.6 5.6H20v8.6h-6.4V5.6Z M4 13.1h7.2v5.3H4v-5.3Z M13.6 16.6H20v1.8h-6.4v-1.8Z",
  navWork:"M9.4 4.4h5.2a1.4 1.4 0 0 1 1.4 1.4v1.1h2.4A1.6 1.6 0 0 1 20 8.5v9.1a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 17.6V8.5a1.6 1.6 0 0 1 1.6-1.6H8V5.8a1.4 1.4 0 0 1 1.4-1.4Z M8 6.9h8 M9.6 13.3l1.8 1.8 3.4-3.6",
  navRecords:"M12 3.6c3.9 0 7 1.1 7 2.5S15.9 8.6 12 8.6 5 7.5 5 6.1 8.1 3.6 12 3.6Z M5 6.1v5.7c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6.1 M5 11.8v5.7c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5.7",
  navActivity:"M4.6 4.6h14.8A1.6 1.6 0 0 1 21 6.2v11.6a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 17.8V6.2a1.6 1.6 0 0 1 1.6-1.6Z M6 12.4h2.2l1.5-4.1 2.3 8 1.9-5.4 1.2 1.5H18",
  navAdmin:"M12 2.9 5 5.6v5.9c0 4 2.8 7.1 7 8.6 4.2-1.5 7-4.6 7-8.6V5.6L12 2.9Z M12 8.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z M8.8 16.3a3.6 3.6 0 0 1 6.4 0",
  helios:"M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-4-.8L3 21l1.9-4.9A8.3 8.3 0 0 1 4 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z M8 12h1.6l1.2-2.6 1.6 5 1.4-2.4H16",
  inbox:"M3 13h4l1.5 3h7l1.5-3h4 M3 13l2.4-7A2 2 0 0 1 7.3 4.6h9.4a2 2 0 0 1 1.9 1.4L21 13v4.4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V13Z",
  work:"M6 4.6h12a1.6 1.6 0 0 1 1.6 1.6v12.2A1.6 1.6 0 0 1 18 20H6a1.6 1.6 0 0 1-1.6-1.6V6.2A1.6 1.6 0 0 1 6 4.6Z M8.4 10.4l1.9 1.9 3.9-3.9 M8.4 15.6h7.2",
  approvals:"M12 3.6 19.5 6v6.1c0 4-3.1 6.9-7.5 8.3-4.4-1.4-7.5-4.3-7.5-8.3V6L12 3.6Z M9.2 12.2l2 2 3.6-3.7",
  insights:"M4.5 19.5V13 M9.7 19.5V7.5 M14.9 19.5v-8 M20 19.5V5",
  people:"M12 12.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z M5 20.2c.9-3.1 3.6-4.9 7-4.9s6.1 1.8 7 4.9",
  orgs:"M4.5 20V6.4A1.4 1.4 0 0 1 5.9 5h6.2a1.4 1.4 0 0 1 1.4 1.4V20 M13.5 10.5h4.6A1.4 1.4 0 0 1 19.5 12v8 M3 20h18 M7.5 8.5h2.5 M7.5 12h2.5 M7.5 15.5h2.5",
  teams:"M9 12a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 12Z M16.5 12.5a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z M2.6 19.6c.8-2.8 3.2-4.4 6.4-4.4s5.6 1.6 6.4 4.4 M17 15.4c2.2.4 3.7 1.8 4.3 4.2",
  locations:"M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z M12 12.8a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z",
  visits:"M8 4v3 M16 4v3 M4.5 9.5h15 M6.4 6h11.2A1.9 1.9 0 0 1 19.5 8v10a1.9 1.9 0 0 1-1.9 1.9H6.4A1.9 1.9 0 0 1 4.5 18V8A1.9 1.9 0 0 1 6.4 6Z M9 13.5l1.6 1.6 3.4-3.4",
  autos:"M18.5 8.5A5 5 0 0 0 8.9 7.3 3.8 3.8 0 0 0 6 14.6 M8 17.5l3.2 3.2 M11.2 20.7l3.2-3.2 M11.2 20.7V9.6",
  health:"M3 12.5h3.4l2-5 3 10 2.2-5H21",
  modules:"M6.6 4.4h10.8a2.2 2.2 0 0 1 2.2 2.2v10.8a2.2 2.2 0 0 1-2.2 2.2H6.6a2.2 2.2 0 0 1-2.2-2.2V6.6a2.2 2.2 0 0 1 2.2-2.2Z M4.4 9.6h15.2 M9.6 19.6V9.6",
  agents:"M8.5 3.6h7A2.4 2.4 0 0 1 17.9 6v5.6a2.4 2.4 0 0 1-2.4 2.4h-7A2.4 2.4 0 0 1 6.1 11.6V6a2.4 2.4 0 0 1 2.4-2.4Z M9.6 8.2h.01 M14.4 8.2h.01 M12 14v2.6 M7.6 20.4h8.8 M12 16.6c-2.4 0-4.4 1.7-4.4 3.8h8.8c0-2.1-2-3.8-4.4-3.8Z",
  dash:"M4.4 4.4h6v6h-6v-6Z M13.6 4.4h6v3.6h-6V4.4Z M13.6 11.6h6v8h-6v-8Z M4.4 14h6v5.6h-6V14Z",
  files:"M5 7.2a1.8 1.8 0 0 1 1.8-1.8h3l1.8 2.2h5.6A1.8 1.8 0 0 1 19 9.4v7.4a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 16.8V7.2Z",
  pulseLine:"M2.5 12.5h3.6l2.1-6.4 3.2 12.2 2.6-8.4 1.8 2.6h5.7",
  records:"M6.4 3.6h7.4l4.2 4.2v12.6H6.4V3.6Z M13.4 3.8v4.2h4.2 M9 12.4h6 M9 16h4",
  tree:"M4.5 6h5 M4.5 12h5 M4.5 18h5 M12.5 6h7 M12.5 12h7 M12.5 18h7",
  graph:"M7 7.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z M17.6 10.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z M9.4 21.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z M8.6 6.4l7.6 2.6 M15.8 11.4l-5.6 5.2",
  bell:"M6 8.5a6 6 0 0 1 12 0c0 6.5 2.6 8.5 2.6 8.5H3.4S6 15 6 8.5Z M10.3 20.5a1.94 1.94 0 0 0 3.4 0",
  brief:"M3.5 17.5h17 M7 17.5a5 5 0 0 1 10 0 M12 5v2.6 M5.4 9.9l1.8 1.3 M18.6 9.9l-1.8 1.3 M9 20.5h6"
};

/* Ontology stays first and is never removed (PulseLogic enforces this too). */
const REC_SECTIONS = [
  {id:"ontology", label:"Ontology", blurb:"How every record connects: entities, predicates and the paths between them."},
  {id:"files", label:"Files", blurb:"Collections, tech packs, costings and invoices, indexed where Helios can read them."},
  {id:"contacts", label:"Contacts", blurb:"Everyone DV deals with: the studio team, client contacts and manufacturing partners."},
  {id:"data", label:"Data", blurb:"Zedonk, Sage, Swan, the shared inbox and the old Excel sheets, the one database they feed, and each team's tables."}
];

const CONTACTS = [
  ["Deborah Veale","Creative Director","deborah@dvprofessional.ie","DVProfessional","staff","var(--accent)"],
  ["Laya","Operations improvement lead","laya@dvprofessional.ie","DVProfessional","staff","#9fd6f0"],
  ["Oscar","Sales","oscar@dvprofessional.ie","DVProfessional","staff","#e6c78a"],
  ["Sinéad Brennan","Studio Manager","sinead@dvprofessional.ie","DVProfessional","staff","#c8b4f0"],
  ["Tomás Kiely","Production Coordinator","tomas@dvprofessional.ie","DVProfessional","staff","#a8e0c0"],
  ["Ciara Doyle","Client Services","ciara@dvprofessional.ie","DVProfessional","staff","#e2a08c"],
  ["Ruth Carroll","Lead Fitter","ruth@dvprofessional.ie","DVProfessional","staff","#f0c48a"],
  ["Gráinne Moran","Accounts","grainne@dvprofessional.ie","DVProfessional","staff","#9fd6f0"],
  ["Elaine Corcoran","Director of Rooms","elaine.corcoran@ashbournemanor.ie","Ashbourne Manor Hotel","customer","#9fd6f0"],
  ["Hannah Byrne","HR and Uniform Coordinator","hannah.byrne@merriwellhotel.ie","The Merriwell Hotel","customer","#a8e0c0"],
  ["Aisling Furlong","HR Manager","aisling.furlong@loughmerehouse.ie","Loughmere House","customer","#c8b4f0"],
  ["Conor Hayes","Banqueting Manager","conor.hayes@thewexley.ie","The Wexley Hotel","customer","#e6c78a"],
  ["Máire Sheehan","Front Office Manager","maire.sheehan@corrigbayhotel.ie","Corrig Bay Hotel","customer","#a8e0c0"],
  ["Úna Kavanagh","Facilities Manager","una.kavanagh@stfiacres.ie","St Fiacre's Clinic","customer","#9fd6f0"],
  ["Gavin Murray","Finance Manager","gavin.murray@lisvaneretail.ie","Lisvane Retail","watch","#e6c78a"],
  ["Declan Ryan","Operations Director","declan.ryan@brennockhall.ie","Brennock Hall","customer","#c8b4f0"],
  ["Fiona Lynch","General Manager","fiona.lynch@kilcarragolf.ie","Kilcarra Golf Resort","customer","#e2a08c"],
  ["Rui Costa","Production Manager","rui.costa@avetailoring.pt","Ave Tailoring Atelier","supplier","#c8b4f0"],
  ["Agnieszka Zielińska","Account Manager","a.zielinska@szwalniawisla.pl","Szwalnia Wisła","supplier","#a8e0c0"]
];

const FILE_TREE = [
  {type:"folder", id:"f-col", name:"Collections", depth:0},
  {type:"file", id:"fl-1", name:"Ashbourne Heritage mood board v2.pdf", depth:1, parent:"f-col", indexed:true,
   path:"Collections / Ashbourne Heritage", title:"Ashbourne Heritage mood board v2",
   facts:[["TYPE","PDF · 14 pages"],["ADDED","18 Sep 2026"],["INDEXED","All 14 pages"],["OWNER","Deborah Veale"]],
   body:["Navy wool barathea with heather-blue piping, taken from the hotel's own stair carpet and the hills behind it. Three garments for 60 front-of-house wearers.",
     "The jacket is bespoke, made by Ave Tailoring Atelier in Guimarães. Trousers are customised by Szwalnia Wisła in Łódź, and shirts are ready-to-wear with an embroidered collar finished in Dublin.",
     "Elaine Corcoran approved the direction on 2 October. Deborah's note on page 9: the piping colour is the point of the collection, so no substitutes."],
   links:[["Ashbourne Manor Hotel","org"],["Elaine Corcoran","person"],["PRJ-1041","order"]]},
  {type:"file", id:"fl-2", name:"DV-ASH-JKT v2 tech pack.pdf", depth:1, parent:"f-col", indexed:true,
   path:"Collections / Ashbourne Heritage", title:"DV-ASH-JKT v2 tech pack",
   facts:[["TYPE","PDF · 22 pages"],["ADDED","4 Nov 2026"],["INDEXED","All 22 pages"],["OWNER","Marek Nowak"]],
   body:["Construction, measurements and trims for the Ashbourne Heritage jacket, second sample round. Graded from 34 to 48 in short, regular and long.",
     "The heather-blue piping is specified at 3 mm from a single mill. It is late, which holds the v2 sample and the client review behind it by 6 days.",
     "Batch PB-118 at Ave Tailoring Atelier is planned from this pack. It starts once the sample is signed off and quantities are confirmed."],
   links:[["Ashbourne Manor Hotel","org"],["Ave Tailoring Atelier","org"],["PB-118","order"]]},
  {type:"folder", id:"f-agr", name:"Agreements and proposals", depth:0},
  {type:"file", id:"fl-3", name:"AGR-MW-26 Merriwell pricing agreement.pdf", depth:1, parent:"f-agr", indexed:true,
   path:"Agreements and proposals / The Merriwell Hotel", title:"AGR-MW-26 Merriwell pricing agreement",
   facts:[["TYPE","PDF · 3 pages"],["ADDED","14 Jan 2026"],["INDEXED","All 3 pages"],["OWNER","Charlie Hanrahan"]],
   body:["Agreed prices for The Merriwell Hotel's managed uniform, ex VAT. The Larson tailored jacket in navy is €139 and the approved crest embroidery is €9 a garment.",
     "Crest artwork v3 is the approved version. Orders under the agreement go to the hotel's staff entrance and show in the Merriwell portal.",
     "The agreement runs to the end of March 2027."],
   links:[["The Merriwell Hotel","org"],["Hannah Byrne","person"],["SO-5512","order"]]},
  {type:"file", id:"fl-4", name:"Kilcarra Golf Resort proposal draft.pdf", depth:1, parent:"f-agr", indexed:true,
   path:"Agreements and proposals / Kilcarra Golf Resort", title:"Kilcarra Golf Resort proposal draft",
   facts:[["TYPE","PDF · 9 pages"],["ADDED","1 Dec 2026"],["INDEXED","All 9 pages"],["OWNER","Oscar"]],
   body:["Clubhouse, pro shop and grounds uniforms for the resort, 84 wearers, quoted at €38,400 ex VAT.",
     "Indicative margin is 31.2%, below the 38% threshold. Knitwear rose 14% after the costing was done, and the embroidery was costed at one logo position instead of three.",
     "The Commercial Assistant flagged it and parked it for Charlie. At 38% the price would be about €42,600."],
   links:[["Kilcarra Golf Resort","org"],["Fiona Lynch","person"],["Oscar","person"]]},
  {type:"file", id:"fl-5", name:"Q-3318 Zedonk costing export.xlsx", depth:1, parent:"f-agr", indexed:false,
   path:"Agreements and proposals / Ashbourne Manor Hotel", title:"Q-3318 Zedonk costing export",
   facts:[["TYPE","XLSX · 4 sheets"],["ADDED","21 Oct 2026"],["INDEXED","Not indexed"],["OWNER","Oscar"]],
   body:["The costing behind the Ashbourne proposal: 60 jackets at €145, 60 trousers at €65 and 60 shirts at €45, €15,300 ex VAT.",
     "Illustrative direct cost is €8,700, so gross profit is €6,600 and margin is 43.1%.",
     "Spreadsheets are stored but not indexed by default. The figures Helios quotes come from the costing in Zedonk, not from this export."],
   links:[["Ashbourne Manor Hotel","org"],["Q-3318","order"],["OPP-2207","order"]]},
  {type:"folder", id:"f-size", name:"Sizing", depth:0},
  {type:"file", id:"fl-6", name:"Swan size report Loughmere House.pdf", depth:1, parent:"f-size", indexed:true,
   path:"Sizing / Loughmere House", title:"Swan size report, Loughmere House",
   facts:[["TYPE","PDF · 6 pages"],["ADDED","2 Dec 2026"],["INDEXED","All 6 pages"],["OWNER","Ruth Carroll"]],
   body:["Swan's size recommendations for 24 Loughmere House wearers across front of house and housekeeping.",
     "New starter Darragh Kenny, Front of House Associate: jacket 40R, shirt 15.5, trousers 32R. His role is entitled to 1 jacket, 2 shirts and 2 pairs of trousers.",
     "The property stockroom holds one eligible jacket in 40R. The other four items go on a purchase request for the department manager to approve."],
   links:[["Loughmere House","org"],["Aisling Furlong","person"],["PR-2093","order"]]},
  {type:"folder", id:"f-fin", name:"Finance", depth:0},
  {type:"file", id:"fl-7", name:"INV-7781 Lisvane Retail.pdf", depth:1, parent:"f-fin", indexed:true,
   path:"Finance / Invoices", title:"INV-7781, Lisvane Retail",
   facts:[["TYPE","PDF · 1 page"],["VALUE","€2,180"],["AGE","41 days"],["OWNER","Gráinne Moran"]],
   body:["Replenishment tunics and shirts for Lisvane Retail's 14 stores, invoiced from Sage.",
     "Their finance manager queried two delivery lines. Gráinne sent the delivery notes and the query is open in Sage, so no reminder goes out while it is."],
   links:[["Lisvane Retail","org"],["Gavin Murray","person"]]},
  {type:"file", id:"fl-8", name:"Sage invoice export November.csv", depth:1, parent:"f-fin", indexed:false,
   path:"Finance / Exports", title:"Sage invoice export, November",
   facts:[["TYPE","CSV · 1 sheet"],["ADDED","1 Dec 2026"],["INDEXED","Not indexed"],["OWNER","Gráinne Moran"]],
   body:["Every invoice raised in November, exported from Sage for the month-end pack. Cash received came to €231k against €214k in October.",
     "Stored but not indexed. The numbers Helios quotes come from the nightly Sage read, not from this file."],
   links:[["Finance","area"],["Month-end pack","workflow"]]},
  {type:"folder", id:"f-leg", name:"Legacy order sheets", depth:0},
  {type:"file", id:"fl-9", name:"Merriwell order sheet 2020 to 2026.xlsx", depth:1, parent:"f-leg", indexed:false,
   path:"Legacy order sheets / The Merriwell Hotel", title:"Merriwell order sheet, 2020 to 2026",
   facts:[["TYPE","XLSX · 7 sheets"],["ADDED","24 Nov 2026"],["INDEXED","Not indexed"],["OWNER","Ciara Doyle"]],
   body:["Seven years of Merriwell orders kept in Excel, one sheet a year, for 46 wearers.",
     "The import check read 412 rows. 14 have sizes written in another format and are set aside for Ciara to confirm before anything goes into Zedonk in January.",
     "The 2024 sheet still shows crest artwork v2. Orders since March 2025 use v3."],
   links:[["The Merriwell Hotel","org"],["Legacy order sheet import","workflow"]]}
];

const ONTO_NODES = [
  ["Client","entity",260,170,1,"Hotels, clinics, retailers and resorts DV dresses. Balances arrive from Sage through the record spine."],
  ["Property","entity",140,300,0,"A hotel or site that belongs to a client. Stockrooms, fitting days and deliveries hang off it."],
  ["Department","entity",300,300,0,"Front of house, housekeeping, banqueting. Department managers approve uniform requests."],
  ["Wearer","entity",300,430,1,"One person who wears the uniform: a member of staff at a client property, with their role and sizes."],
  ["Job role","entity",120,430,0,"Sets the entitlement: which garments a wearer in this role is due, and how many."],
  ["Collection","entity",520,300,0,"A designed range for a client, such as Ashbourne Heritage."],
  ["Design version","entity",700,300,0,"Each sample round of a garment. Signing one off marks the design ready."],
  ["Project","entity",470,170,1,"A rollout or refresh, from first design to final fitting."],
  ["Quote","entity",240,50,0,"A proposal priced from Zedonk costings, with its indicative margin."],
  ["Order","entity",420,50,1,"A sales order, linked to the client and the agreement that priced it."],
  ["Order line","entity",600,50,0,"One garment variant, quantity and branding on an order."],
  ["Supplier","entity",880,170,0,"Manufacturing partners and mills: Guimarães, Łódź and the fabric suppliers."],
  ["Approval","entity",680,170,0,"A request and its steps. Each decision is written as the person who made it."],
  ["Communication","entity",80,170,0,"Emails and notes against any record, from the shared inbox."],
  ["Garment","ledger",500,430,0,"Catalogue items read from Zedonk, such as the Larson tailored jacket."],
  ["Variant","ledger",680,430,0,"A garment in one colour and size, with its Zedonk code."],
  ["Production batch","ledger",880,300,0,"A batch at a partner, such as PB-118 jackets in Guimarães. Read from Zedonk."],
  ["Stock movement","ledger",860,430,0,"Stock in, out and reserved, per stockroom. Read from Zedonk."],
  ["Invoice","ledger",780,50,0,"Read through the spine from Sage, which stays the source of truth."],
  ["Fitting","module",220,560,0,"A fitting appointment and the Swan size recommendation behind it."],
  ["Alteration","module",400,560,0,"Work on a garment after fitting, booked into studio hours."],
  ["Allocation","module",600,560,0,"A garment issued to a wearer against their entitlement."],
  ["belongs to","predicate",200,235,0,"Property → Client."],
  ["works in","predicate",300,365,0,"Wearer → Department."],
  ["has role","predicate",210,430,0,"Wearer → Job role."],
  ["fulfils","predicate",640,240,0,"Order line → Variant."],
  ["made in","predicate",780,365,0,"Variant → Production batch."],
  ["fitted at","predicate",260,495,0,"Wearer → Fitting."],
  ["issued to","predicate",450,495,0,"Allocation → Wearer."],
  ["attached to","predicate",170,170,0,"Communication → anything."]
];

const ONTO_EDGES = [
  [260,170,140,300],[140,300,300,300],[300,300,300,430],[300,430,120,430],
  [260,170,470,170],[470,170,520,300],[520,300,700,300],[700,300,500,430],[500,430,680,430],
  [470,170,240,50],[240,50,420,50],[420,50,600,50],[600,50,680,430],[420,50,780,50],
  [470,170,680,170],[880,170,880,300],[880,300,680,430],[680,430,860,430],
  [300,430,220,560],[220,560,400,560],[300,430,600,560],[600,560,680,430],
  [80,170,260,170],[860,430,600,560]
];

const REC_TEMPLATES = [
  ["Fitting sheet","Wearers","Labelled fields in a grid: sizes, entitlement and notes for one wearer at a fitting.",
   "M5 5.5h14v13H5v-13Z M5 10h14 M12 10v8.5","grid"],
  ["Wearer card","Wearers","A portrait, sizes, role and every garment issued, in one compact panel.",
   "M12 11.5a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z M5.5 19c.8-3 3.3-4.7 6.5-4.7s5.7 1.7 6.5 4.7","card"],
  ["Wearer register","Wearers","A sortable table of every wearer at a property, built for long lists.",
   "M4.5 6.5h15 M4.5 12h15 M4.5 17.5h15 M4.5 6.5h.01 M4.5 12h.01 M4.5 17.5h.01","rows"],
  ["Sample round","Studio","Each version of a sample in order: who reviewed it, what changed and when.",
   "M12 3.5v17 M12 7.5h6 M12 13h-6 M12 18h6","timeline"],
  ["Design pipeline","Studio","A card per garment, in columns from brief to sign-off.",
   "M5 5h4.5v14H5V5Z M9.75 5h4.5v9h-4.5V5Z M14.5 5H19v6h-4.5V5Z","kanban"],
  ["Alteration ticket","Production","Ticked steps in order, with an owner and a due date on each.",
   "M5 6.5h2l1.4 1.4L11 5.5 M5 12.5h2l1.4 1.4 2.6-2.4 M5 18.5h2l1.4 1.4 2.6-2.4 M15 6.5h4 M15 12.5h4 M15 18.5h4","checklist"],
  ["Stock ledger","Production","Rows and running totals for a stockroom: in, out and reserved.",
   "M4 6h16 M4 12h16 M4 18h16 M9 3.5v17","ledger"],
  ["Pro forma","Finance","Order lines, totals and a status, built to be sent, not just stored.",
   "M7 3.5h10v17H7v-17Z M9.5 8h5 M9.5 11.5h5 M9.5 15h3","invoice"],
  ["Client brief","Studio","Long-form notes with the linked records pulled out down the side.",
   "M7 3.5h7l5 5v12H7v-17Z M14 3.7v5h5 M10 13h6 M10 16.5h4","document"],
  ["Swatch board","Studio","A wall of fabric and trim photos, with a note on each.",
   "M4.5 6h6v6h-6V6Z M13.5 6h6v6h-6V6Z M4.5 14h6v4h-6v-4Z M13.5 14h6v4h-6v-4Z","gallery"],
  ["Property map","Places","A pinboard of client properties, with the record's fields beside each pin.",
   "M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z M12 12.8a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z","map"],
  ["Fitting days","Places","A calendar of fitting days and deliveries for this record, with repeat rules.",
   "M8 4v3 M16 4v3 M4.5 9.5h15 M6.4 6h11.2A1.9 1.9 0 0 1 19.5 8v10a1.9 1.9 0 0 1-1.9 1.9H6.4A1.9 1.9 0 0 1 4.5 18V8A1.9 1.9 0 0 1 6.4 6Z","schedule"]
];
const REC_TEMPLATE_CATS = ["All","Wearers","Studio","Production","Finance","Places"];

/* ---- admin hub ---- */
/* ---- admin hub: 13 settings areas in five groups ---- */
const PEOPLE = [
  ["Deborah Veale","Creative Director","deborah@dvprofessional.ie","Ballymount studio","active","Admin","8 min ago"],
  ["Laya","Operations improvement lead","laya@dvprofessional.ie","Ballymount studio","active","Admin","2 min ago"],
  ["Oscar","Sales","oscar@dvprofessional.ie","Ballymount studio","active","Manager","34 min ago"],
  ["Sinéad Brennan","Studio Manager","sinead@dvprofessional.ie","Ballymount studio","active","Manager","14 min ago"],
  ["Tomás Kiely","Production Coordinator","tomas@dvprofessional.ie","Ballymount studio","active","Standard","34 min ago"],
  ["Ciara Doyle","Client Services","ciara@dvprofessional.ie","Ballymount studio","active","Standard","5 min ago"],
  ["Marek Nowak","Pattern and digitisation","marek@dvprofessional.ie","Ballymount studio","active","Standard","3 h ago"],
  ["Ruth Carroll","Lead Fitter","ruth@dvprofessional.ie","Ashbourne Manor","active","Standard","1 h ago"],
  ["Paul Whelan","Logistics and dispatch","paul@dvprofessional.ie","Ballymount studio","active","Standard","2 h ago"],
  ["Gráinne Moran","Accounts","grainne@dvprofessional.ie","Ballymount studio","active","Manager","20 min ago"],
  ["Hannah Byrne","HR · The Merriwell Hotel","hannah.byrne@merriwellhotel.ie","Client portal","external","External","Yesterday"],
  ["Aisling Furlong","HR · Loughmere House","aisling.furlong@loughmerehouse.ie","Client portal","external","External","2 days ago"]
];
const ROLE_LEVELS = ["Admin","Manager","Standard","External"];
const PERM_KEYS = [["view","View records"],["edit","Edit records"],["approve","Approve payments"]];
const GRANT_DEFS = [
  ["view","View records","Read anything in scope"],
  ["edit","Edit records","Create and change records"],
  ["approve","Approve decisions","Say yes to parked work"],
  ["pay","Release payments","Send money out"],
  ["export","Export data","Download and share out"],
  ["agents","Manage agents","Create and grant agents"],
  ["settings","Change settings","Modules, roles, integrations"],
  ["audit","Read the audit log","Every action, everyone"]
];
const ROLE_SCOPES = ["All records","Their location","Assigned only"];
const DEFAULT_PERMS = {Admin:{view:true,edit:true,approve:true}, Manager:{view:true,edit:true,approve:true},
  Standard:{view:true,edit:true,approve:false}, External:{view:true,edit:false,approve:false}};
const INTEGRATIONS = [
  {name:"Zedonk", blurb:"The fashion ERP, live from January 2027: catalogue, costings, purchasing, stock and production. Pulse reads it, and nothing is written back without a yes.", tint:"#c5a37d", status:"proposed · simulated", statusKind:"ok",
   glyph:"M4.5 12a7.5 7.5 0 0 1 12.8-5.3 M19.5 12a7.5 7.5 0 0 1-12.8 5.3 M17.3 4v3.3h-3.3 M6.7 20v-3.3H10",
   lastSync:"Simulated, 4 min ago", usage:"1,240 catalogue lines (sample)", auth:"API key (proposed)", scopes:["Read","Write with a yes"]},
  {name:"Sage", blurb:"Invoices, payments and credit notes, read nightly and matched to clients and orders. Sage stays the source of truth.", tint:"#00d639", status:"proposed · simulated", statusKind:"ok",
   glyph:"M4 8 12 4.5 20 8 12 11.5 4 8Z M4 13 12 16.5 20 13 M4 18 12 21.5 20 18",
   lastSync:"Simulated, 02:00", usage:"42 invoice lines last night", auth:"API key (proposed)", scopes:["Read"]},
  {name:"Swan", blurb:"Digital sizing: size recommendations and fitting status for each wearer, attached to the wearer record.", tint:"#8fa6ff", status:"proposed · simulated", statusKind:"ok",
   glyph:"M4 15.5 15.5 4l4.5 4.5L8.5 20 4 15.5Z M7.5 12l1.8 1.8 M10.5 9l1.8 1.8 M13.5 6l1.8 1.8",
   lastSync:"Simulated, 11 min ago", usage:"24 Loughmere wearers sized", auth:"API key (proposed)", scopes:["Read"]},
  {name:"Outlook", blurb:"The shared orders@ and hello@ inboxes. Each email is classed, routed and filed against the record it mentions, and replies wait for a yes.", tint:"#4f8ff0", status:"proposed · simulated", statusKind:"ok",
   glyph:"M4 7.2 12 13 20 7.2 M4 7.2v10.6h16V7.2 M4 7.2 8.5 4h7L20 7.2",
   lastSync:"Simulated, 2 min ago", usage:"38 emails a day", auth:"Microsoft 365 (proposed)", scopes:["Read","Draft"]},
  {name:"Excel", blurb:"Legacy order sheets, checked row by row before anything is imported into Zedonk.", tint:"#21a366", status:"proposed · simulated", statusKind:"ok",
   glyph:"M4.5 4.5h15v15h-15v-15Z M4.5 9.5h15 M4.5 14.5h15 M9.5 4.5v15",
   lastSync:"Simulated, Tuesday", usage:"412 rows checked", auth:"File upload", scopes:["Read"]},
  {name:"Slack", blurb:"Optional notifications for the studio team. Under consideration and not deployed.", tint:"#e01e5a", status:"pending", statusKind:"off",
   glyph:"M9.5 3.5 8 20.5 M16 3.5 14.5 20.5 M4.5 8.5H20 M4 15.5h15.5",
   lastSync:"Not connected", usage:"Pending adoption", auth:"OAuth 2.0 (proposed)", scopes:[]}
];

/* Background catalogue. Each entry is pure CSS so a tile is the real thing at
   thumbnail size, not a picture of it. */
const BG_DEFS = [
  {id:"bloom", name:"Bloom", cat:"Signature",
   css:"background:radial-gradient(60% 48% at 50% 34%, var(--accent-faint), transparent 72%), radial-gradient(44% 38% at 16% 84%, rgba(255,255,255,.05), transparent 70%)",
   thumb:"background:radial-gradient(62% 58% at 46% 34%, var(--accent-soft), transparent 74%), radial-gradient(50% 46% at 82% 84%, rgba(255,255,255,.08), transparent 72%), var(--surface-2)"},
  {id:"mist", name:"Mist", cat:"Signature",
   css:"background:radial-gradient(52% 44% at 24% 22%, rgba(255,255,255,.07), transparent 70%), radial-gradient(56% 46% at 80% 76%, rgba(255,255,255,.05), transparent 72%)",
   thumb:"background:radial-gradient(58% 52% at 24% 22%, rgba(255,255,255,.16), transparent 72%), radial-gradient(60% 54% at 82% 78%, rgba(255,255,255,.10), transparent 74%), var(--surface-2)"},
  {id:"grid", name:"Grid", cat:"Signature",
   css:"background-image:linear-gradient(var(--border) 1px, transparent 1px),linear-gradient(90deg, var(--border) 1px, transparent 1px);background-size:56px 56px;mask-image:radial-gradient(62% 56% at 50% 46%, #000, transparent 78%);-webkit-mask-image:radial-gradient(62% 56% at 50% 46%, #000, transparent 78%)",
   thumb:"background-color:var(--surface-2);background-image:linear-gradient(var(--border-strong) 1px, transparent 1px),linear-gradient(90deg, var(--border-strong) 1px, transparent 1px);background-size:14px 14px"},
  {id:"none", name:"None", cat:"Signature", css:"", thumb:"background:var(--surface-2)"},

  {id:"aurora", name:"Aurora", cat:"Gradient",
   css:"background:radial-gradient(70% 52% at 18% 8%, var(--bloom-a), transparent 66%), radial-gradient(64% 48% at 84% 22%, var(--bloom-b), transparent 68%), radial-gradient(70% 60% at 50% 104%, var(--bloom-c), transparent 70%);filter:blur(24px)",
   thumb:"background:radial-gradient(72% 60% at 16% 6%, var(--bloom-a), transparent 68%), radial-gradient(66% 54% at 86% 24%, var(--bloom-b), transparent 70%), radial-gradient(74% 66% at 50% 108%, var(--bloom-c), transparent 72%), var(--surface-2)"},
  {id:"horizon", name:"Horizon", cat:"Gradient",
   css:"background:linear-gradient(180deg, transparent 0%, var(--accent-faint) 58%, transparent 100%), radial-gradient(90% 40% at 50% 72%, var(--accent-soft), transparent 70%)",
   thumb:"background:linear-gradient(180deg, var(--surface-2) 0%, var(--accent-faint) 58%, var(--surface-2) 100%), radial-gradient(90% 44% at 50% 74%, var(--accent-soft), transparent 70%)"},
  {id:"dusk", name:"Dusk", cat:"Gradient",
   css:"background:linear-gradient(200deg, var(--bloom-c) -10%, transparent 46%), linear-gradient(20deg, var(--bloom-b) -10%, transparent 52%);opacity:.5",
   thumb:"background:linear-gradient(200deg, var(--bloom-c) -12%, transparent 48%), linear-gradient(20deg, var(--bloom-b) -12%, transparent 54%), var(--surface-2)"},
  {id:"ember", name:"Ember", cat:"Gradient",
   css:"background:radial-gradient(60% 70% at 84% 96%, var(--bloom-a), transparent 64%), radial-gradient(50% 60% at 10% 96%, var(--bloom-c), transparent 66%)",
   thumb:"background:radial-gradient(64% 76% at 84% 100%, var(--bloom-a), transparent 66%), radial-gradient(54% 66% at 8% 100%, var(--bloom-c), transparent 68%), var(--surface-2)"},

  {id:"mesh", name:"Mesh", cat:"Abstract",
   css:"background-image:radial-gradient(var(--border-strong) 1px, transparent 1px);background-size:22px 22px;mask-image:radial-gradient(70% 62% at 50% 46%, #000, transparent 76%);-webkit-mask-image:radial-gradient(70% 62% at 50% 46%, #000, transparent 76%)",
   thumb:"background-color:var(--surface-2);background-image:radial-gradient(var(--border-strong) 1px, transparent 1px);background-size:8px 8px"},
  {id:"contour", name:"Contour", cat:"Abstract",
   css:"background:repeating-radial-gradient(circle at 30% 110%, transparent 0 22px, var(--border) 22px 23px);mask-image:radial-gradient(80% 70% at 40% 80%, #000, transparent 78%);-webkit-mask-image:radial-gradient(80% 70% at 40% 80%, #000, transparent 78%)",
   thumb:"background:repeating-radial-gradient(circle at 26% 116%, var(--surface-2) 0 9px, var(--border-strong) 9px 10px)"},
  {id:"weave", name:"Weave", cat:"Abstract",
   css:"background:repeating-linear-gradient(48deg, transparent 0 16px, var(--border) 16px 17px), repeating-linear-gradient(-48deg, transparent 0 16px, var(--border) 16px 17px);opacity:.7",
   thumb:"background-color:var(--surface-2);background-image:repeating-linear-gradient(48deg, transparent 0 7px, var(--border-strong) 7px 8px), repeating-linear-gradient(-48deg, transparent 0 7px, var(--border-strong) 7px 8px)"},
  {id:"halo", name:"Halo", cat:"Abstract",
   css:"background:repeating-radial-gradient(circle at 50% 50%, transparent 0 46px, var(--accent-line) 46px 47px);mask-image:radial-gradient(60% 60% at 50% 50%, #000, transparent 72%);-webkit-mask-image:radial-gradient(60% 60% at 50% 50%, #000, transparent 72%)",
   thumb:"background:repeating-radial-gradient(circle at 50% 50%, var(--surface-2) 0 11px, var(--accent-line) 11px 12px)"},
  {id:"drift", name:"Drift", cat:"Abstract",
   css:"background:conic-gradient(from 210deg at 32% 38%, var(--bloom-b), transparent 38%), conic-gradient(from 20deg at 76% 70%, var(--bloom-a), transparent 34%);filter:blur(30px);opacity:.6",
   thumb:"background:conic-gradient(from 210deg at 32% 38%, var(--bloom-b), transparent 38%), conic-gradient(from 20deg at 76% 70%, var(--bloom-a), transparent 34%), var(--surface-2)"},
  {id:"scan", name:"Scanlines", cat:"Abstract",
   css:"background:repeating-linear-gradient(0deg, var(--border) 0 1px, transparent 1px 7px);mask-image:linear-gradient(180deg, #000, transparent 88%);-webkit-mask-image:linear-gradient(180deg, #000, transparent 88%)",
   thumb:"background-color:var(--surface-2);background-image:repeating-linear-gradient(0deg, var(--border-strong) 0 1px, transparent 1px 5px)"}
];

const THEMES = [
  {id:"dark", label:"Dark", group:"Dark", bg:"#0b0c0b", surface:"#1a1c19", ink:"#f2f3ef", accent:"#c8f04b"},
  {id:"indigo", label:"Indigo", group:"Dark", bg:"#0a0b13", surface:"#1a1b26", ink:"#f0f1fa", accent:"#8b93ff"},
  {id:"slate", label:"Slate", group:"Dark", bg:"#100e0c", surface:"#211c17", ink:"#f4f0ea", accent:"#e8a14a"},
  {id:"plum", label:"Plum", group:"Dark", bg:"#100a10", surface:"#20151f", ink:"#f6eef4", accent:"#f077b0"},
  {id:"ember", label:"Ember", group:"Dark", bg:"#0b0b0b", surface:"#1c1714", ink:"#f7f3ef", accent:"#f4561a"},
  {id:"harbour", label:"Atelier night", group:"Dark", bg:"#0c1120", surface:"#141a2c", ink:"#f2efe8", accent:"#c5a37d"},
  {id:"cargo", label:"Cargo", group:"Dark", bg:"#0a0a0a", surface:"#1a1c1a", ink:"#f2f5f2", accent:"#4ade80"},
  {id:"ocean", label:"Ocean", group:"Dark", bg:"#080e12", surface:"#141f25", ink:"#eaf4f8", accent:"#4fd4d0"},
  {id:"graphite", label:"Graphite", group:"Dark", bg:"#111112", surface:"#212124", ink:"#f4f4f5", accent:"#f4f4f5"},
  {id:"light", label:"Atelier", group:"Light", bg:"#f7f5f1", surface:"#fffdf9", ink:"#1f2128", accent:"#1a2756"},
  {id:"warm", label:"Warm paper", group:"Light", bg:"#faf5ec", surface:"#fffdf9", ink:"#2a2016", accent:"#c9683f"},
  {id:"mist", label:"Mist", group:"Light", bg:"#eef1f4", surface:"#ffffff", ink:"#141e20", accent:"#0e9f6e"},
  {id:"sand", label:"Sand", group:"Light", bg:"#f6f1e6", surface:"#fffdf7", ink:"#221d12", accent:"#7d5fd6"}
];

const ADMIN_ICONS = {
  people:"M12 12.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z M5 20.2c.9-3.1 3.6-4.9 7-4.9s6.1 1.8 7 4.9",
  teams:"M9 12a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 12Z M16.5 12.5a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z M2.6 19.6c.8-2.8 3.2-4.4 6.4-4.4s5.6 1.6 6.4 4.4 M17 15.4c2.2.4 3.7 1.8 4.3 4.2",
  structure:"M4.5 20V6.4A1.4 1.4 0 0 1 5.9 5h6.2a1.4 1.4 0 0 1 1.4 1.4V20 M13.5 10.5h4.6A1.4 1.4 0 0 1 19.5 12v8 M3 20h18 M7.5 8.5h2.5 M7.5 12h2.5",
  shield:"M12 3.6 19.5 6v6.1c0 4-3.1 6.9-7.5 8.3-4.4-1.4-7.5-4.3-7.5-8.3V6L12 3.6Z M9.2 12.2l2 2 3.6-3.7",
  agent:"M2 12h4l2.5-6 3.5 12 3-8 2 2h5",
  flow:"M18.5 8.5A5 5 0 0 0 8.9 7.3 3.8 3.8 0 0 0 6 14.6 M8 17.5l3.2 3.2 M11.2 20.7l3.2-3.2 M11.2 20.7V9.6",
  plug:"M9 3.5v5 M15 3.5v5 M6.5 8.5h11v3a5.5 5.5 0 0 1-11 0v-3Z M12 17v3.5",
  modules:"M6.6 4.4h10.8a2.2 2.2 0 0 1 2.2 2.2v10.8a2.2 2.2 0 0 1-2.2 2.2H6.6a2.2 2.2 0 0 1-2.2-2.2V6.6a2.2 2.2 0 0 1 2.2-2.2Z M4.4 9.6h15.2 M9.6 19.6V9.6",
  health:"M3 12.5h3.4l2-5 3 10 2.2-5H21",
  lock:"M6.5 10.5h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19v-7a1.5 1.5 0 0 1 1.5-1.5Z M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3",
  audit:"M8 3.5h8l3.5 3.5v13a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5h2Z M9 12h6 M9 16h4",
  brand:"M12 3.5 14.6 9l6.4.6-4.8 4.2 1.4 6.2-5.6-3.3-5.6 3.3 1.4-6.2L3 9.6 9.4 9 12 3.5Z",
  bell:"M6 8.5a6 6 0 0 1 12 0c0 6.5 2.6 8.5 2.6 8.5H3.4S6 15 6 8.5Z M10.3 20.5a1.94 1.94 0 0 0 3.4 0",
  data:"M4.5 7.5c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3Z M4.5 7.5v9c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-9 M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"
};

const ADMIN_CARDS = [
  {id:"people", group:"ORGANISATION", title:"People & access", icon:"people", tint:"#6ad0f0",
   blurb:"Invite, suspend and offboard the people who use Pulse.",
   tags:["14 people","5 teams","3 locations"], badge:"2 waiting", badgeKind:"warn",
   footer:"Last login checked 4 minutes ago", action:"Review 2 invites",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Add, invite or remove employees","",""],["Create teams and departments","5 teams"],["Assign managers","4 reporting lines"],
     ["Set locations","Ballymount studio · Ashbourne Manor · Loughmere House"],["Suspend accounts","none suspended"],["View last login","14 people tracked"]]},
  {id:"teams", group:"ORGANISATION", title:"Roles & permissions", icon:"shield", tint:"var(--accent)",
   blurb:"Permission templates, and exactly what each person can reach.",
   tags:["4 roles","64 permissions","3 scopes"],
   heroLabel:"THE QUESTION THIS ANSWERS", heroAction:"Show me what someone can access",
   heroText:"Pick a person and see every record, action and export they can reach, resolved through their grants rather than guessed from the menus.",
   footer:"Preview Pulse as another user", action:"Open preview",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Create permission templates","4 in use"],["View, edit, export and delete access","per permission"],
     ["Restrict by team, location or record owner","3 scopes"],["Set approval limits","€5,000 threshold"],["Preview Pulse as another user",""]]},
  {id:"structure", group:"ORGANISATION", title:"Company structure", icon:"structure", tint:"#f0c04b",
   blurb:"Who reports to whom, where they work and when.",
   tags:["3 locations","Europe/Dublin","EUR"],
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Company details","DVProfessional"],["Departments","5"],["Teams","5"],["Locations","3"],
     ["Reporting lines","4"],["Working hours","08:30 to 17:30, Mon to Fri"],["Holidays","Irish public holidays"],
     ["Default currency and timezone","EUR · Europe/Dublin"]]},

  {id:"agents", group:"CONTROL", title:"Agents & AI controls", icon:"agent", tint:"var(--accent)",
   blurb:"What agents may read, what they may do, and where they must stop.",
   tags:["7 agents","212 actions today","€0.48 spent"],
   heroLabel:"GLOBAL CONTROL", heroAction:"Pause every agent",
   heroText:"One switch stops every agent immediately. Anything mid-run finishes its current step and then holds.",
   footer:"Sends, purchase orders, prices and Zedonk write-backs always need a yes", action:"Review limits",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Create approved agent roles","7 approved"],["Control which data agents can read","by permission"],
     ["Control which actions agents can take","read · draft · write with a yes"],["Set approval requirements","all write tools", true],
     ["Set spending and usage limits","€40/month cap"],["Manage agent memory and retention","90 days"]]},
  {id:"wf", group:"CONTROL", title:"Workflow controls", icon:"flow", tint:"#9d8cf5",
   blurb:"The guardrails for anything that runs on its own.",
   tags:["Managers only","2 approval rules","Retry twice"],
   footer:"Recurring runs live in Work, on the Calendar", action:"Open Work",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Who can create workflows","Managers only"],["Maximum autonomy","proposes, never sends", true],
     ["Approval rules","2 configured"],["Failure handling","retry twice, then notify"],
     ["Usage limits","500 runs/day"],["Global pause","all workflows", true],["Default notification settings","inbox only"]]},
  {id:"notif", group:"CONTROL", title:"Notifications", icon:"bell", tint:"#f0994b",
   blurb:"Which events reach people, on which channel, and when not to.",
   tags:["Inbox","Email","Quiet 19:00 to 07:00"],
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Which events trigger notifications","12 of 21 events"],["Email","", true],["WhatsApp","", false],
     ["Mobile push","", false],["In-app","", true],["Escalation rules","after 4 hours unread"],
     ["Quiet hours","19:00 to 07:00"],["Daily and weekly summaries","07:00 daily"]]},

  {id:"integrations", group:"SYSTEMS", title:"Integrations", icon:"plug", tint:"#6ad0f0",
   blurb:"The ERP, accounts, sizing, the shared inbox and the old sheets, and which way data flows.",
   tags:["6 proposed","Simulated","Nothing live"],
   footer:"Every connection here is proposed and simulated", action:"Open integrations",
   listLabel:"CONNECTIONS",
   rows:[["Zedonk","Proposed · simulated"],["Sage","Proposed · simulated"],["Swan","Proposed · simulated"],
     ["Outlook","Proposed · simulated"],["Excel","Proposed · simulated"],["Slack","Proposed · simulated"]]},
  {id:"modules", group:"SYSTEMS", title:"Modules & configuration", icon:"modules", tint:"#f0c04b",
   blurb:"Turn modules on, and make Pulse speak the business's own words.",
   tags:["3 installed","1 available","2 renamed terms"],
   heroLabel:"TERMINOLOGY", heroAction:"Edit terminology",
   heroText:"Organisation reads as Client, and Person reads as Wearer, everywhere in the interface, including what Helios says back to you.",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Enable or disable modules","3 installed"],["Rename business terminology","2 overridden"],
     ["Create custom fields","11 fields"],["Configure statuses","6 sets"],["Edit record types","9 types"],
     ["Set required information","per record type"],["Manage form layouts","4 layouts"]]},
  {id:"health", group:"SYSTEMS", title:"Data health", icon:"health", tint:"#e2705c",
   blurb:"What Pulse found in the data, and the fix for each.",
   tags:["7 issue types","159 records affected"], badge:"2 fixes ready", badgeKind:"warn",
   footer:"Last scanned 12 minutes ago", action:"Fix 2 automatically",
   listLabel:"ISSUES FOUND",
   trend:[214,203,196,188,176,168,159],
   bySeverity:[["High","85",RED],["Medium","47",AMBER],["Low","27",DIM]],
   issues:[["Duplicate wearer records","46","high","Same wearer on two property lists, matched on name and staff number","Fix automatically"],
     ["Missing required fields","38","high","Wearers with no department, filled from the property list","Fix automatically"],
     ["Legacy sizes in another format","14","medium","Merriwell sheet rows set aside for Ciara to confirm","Review"],
     ["Out-of-date information","33","medium","Wearers not issued anything in over two years","Review"],
     ["Accounts with no owner","1","high","St Fiacre's Clinic has no account manager","Assign"],
     ["Unmatched records","17","low","Sage invoices with no order attached","Review"],
     ["Records needing review","10","low","Flagged by an agent as inconsistent","Review"]],
   rows:[]},

  {id:"security", group:"GOVERNANCE", title:"Security", icon:"lock", tint:"#8fa6ff",
   blurb:"Sign-in, sessions, devices and the keys that reach the API.",
   tags:["SSO on","2FA enforced","3 API keys"], badge:"1 advisory", badgeKind:"warn",
   footer:"1 security recommendation open", action:"Review",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Single sign-on","Microsoft 365", true],["Two-factor authentication","enforced", true],
     ["Login policies","30-day session"],["Active sessions","16"],["Approved devices","14"],
     ["IP restrictions","off", false],["Security alerts","on", true],["API keys","3 active"],
     ["Data retention rules","7 years"]]},
  {id:"audit", group:"GOVERNANCE", title:"Audit log", icon:"audit", tint:"#9d8cf5",
   blurb:"A locked history of who changed what. Searchable, exportable, never editable.",
   tags:["Append-only","7-year retention"],
   footer:"Nobody can edit or delete entries", action:"Export",
   listLabel:"WHAT IS RECORDED",
   rows:[["Permission changes","12 this month"],["Employee access","38"],["Data exports","4"],
     ["Integration changes","6"],["Agent actions","1,460"],["Deleted records","2"],["Admin changes","9"]]},
  {id:"datamgmt", group:"GOVERNANCE", title:"Data management", icon:"data", tint:"#5fe0a8",
   blurb:"Import, export, restore and, carefully, delete.",
   tags:["Backup 02:00","30-day restore"],
   footer:"Last backup completed 02:00 today", action:"Run backup",
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Import data","CSV, Excel, Zedonk"],["Export data","full or per module"],["Backup status","healthy · 02:00 daily"],
     ["Restore previous versions","30 days available"],["Merge records","46 candidates"],
     ["Data retention","7 years"],["Delete company data","requires two admins"]]},

  {id:"brand", group:"EXPERIENCE", title:"Branding", icon:"brand", tint:"var(--accent)",
   blurb:"Logo, accent colour, templates and how agents appear.",
   tags:["Navy accent","2 templates"],
   listLabel:"WHAT YOU CONTROL HERE",
   rows:[["Company logo","dvprofessional-mark.svg"],["Pulse accent colour","#1f2b5c"],
     ["Email templates","3"],["Document templates","2"],["Agent appearance","12 faces · 6 shells"],
     ["Customer-facing portal branding","on", true]]},
  {id:"appearance", group:"EXPERIENCE", title:"Appearance & themes", icon:"brand", tint:"#6ad0f0",
   blurb:"Pick a light or dark theme for how Pulse looks to you.",
   tags:["8 themes","4 dark","4 light"],
   listLabel:"THEMES", rows:[]}
];

/* How each Settings row is changed, keyed by the row's label in ADMIN_CARDS.
   A list = pick one from a menu (include the row's current value). "text" = type it in.
   A row with no entry here is shown as a fact and can't be edited. Re-skin with the rows. */
const ADMIN_CHOICES = {
  "Set approval limits": ["€2,500 threshold", "€5,000 threshold", "€10,000 threshold", "€25,000 threshold"],
  "Company details": "text",
  "Working hours": "text",
  "Holidays": ["Irish public holidays", "UK bank holidays", "No holidays set"],
  "Default currency and timezone": ["EUR · Europe/Dublin", "GBP · Europe/London", "USD · America/New_York"],
  "Set spending and usage limits": ["€20/month cap", "€40/month cap", "€100/month cap", "No cap"],
  "Manage agent memory and retention": ["30 days", "90 days", "1 year", "Until deleted"],
  "Who can create workflows": ["Admins only", "Managers only", "Everyone"],
  "Failure handling": ["retry once, then notify", "retry twice, then notify", "notify at once"],
  "Usage limits": ["100 runs/day", "500 runs/day", "2,000 runs/day"],
  "Default notification settings": ["inbox only", "inbox and email", "email only"],
  "Escalation rules": ["after 1 hour unread", "after 4 hours unread", "after 1 day unread", "never"],
  "Quiet hours": ["18:00 to 08:00", "19:00 to 07:00", "22:00 to 06:00", "off"],
  "Daily and weekly summaries": ["07:00 daily", "08:00 daily", "Mondays 08:00", "off"],
  "Login policies": ["8-hour session", "7-day session", "30-day session", "90-day session"],
  "Data retention rules": ["1 year", "3 years", "7 years", "10 years"],
  "Data retention": ["1 year", "3 years", "7 years", "10 years"],
  "Export data": ["full or per module", "full only", "admins only"],
  "Pulse accent colour": "text"
};

const ADMIN_GROUPS = [
  ["ORGANISATION", "repeat(3,1fr)"],
  ["CONTROL", "repeat(3,1fr)"],
  ["SYSTEMS", "repeat(3,1fr)"],
  ["GOVERNANCE", "repeat(3,1fr)"],
  ["EXPERIENCE", "repeat(3,1fr)"]
];

/* ---- activity feeds ---- */
const SRC_TINT = {Outlook:"#4f8ff0", Pulse:"var(--accent)", Sage:"#6ad0f0", Zedonk:"#c5a37d",
  Swan:"#8fa6ff", Excel:"#5fe0a8", Agent:"var(--accent)"};
const SRC_ABBR = {Outlook:"OL", Pulse:"PL", Sage:"SG", Zedonk:"ZD", Swan:"SW", Excel:"XL", Agent:"AI"};

const DATA_EVENTS = [
  ["Email received","Order for 3 Larson jackets, navy, UK 10. Read and filed against the Merriwell account.","hannah.byrne@merriwellhotel.ie","The Merriwell Hotel","Outlook","completed"],
  ["Invoice read","INV-7804 for €3,960 read from Sage and matched to SO-5498.","Sage read","The Merriwell Hotel","Sage","completed"],
  ["42 lines read","Nightly Sage read brought in 42 invoice lines across 11 clients.","Sage read","11 clients","Sage","completed"],
  ["Sizing batch received","24 Loughmere House wearers sized and attached to their records.","Swan","Loughmere House","Swan","completed"],
  ["New wearer added","Darragh Kenny, Front of House Associate, added to the Loughmere list.","Aisling Furlong","Loughmere House","Pulse","completed"],
  ["File uploaded","DV-ASH-JKT v2 tech pack, 22 pages indexed for Helios.","Marek Nowak","Ashbourne Manor Hotel","Pulse","completed"],
  ["Costing read","Q-3318 costing read from Zedonk: €8,700 direct cost on €15,300.","Zedonk read","Ashbourne Manor Hotel","Zedonk","completed"],
  ["Legacy sheet checked","Merriwell order sheet, 412 rows read and 14 set aside to confirm.","Excel import","The Merriwell Hotel","Excel","completed"],
  ["Email received","Delivery query from Corrig Bay, filed against their last order.","maire.sheehan@corrigbayhotel.ie","Corrig Bay Hotel","Outlook","completed"]
];

const PEOPLE_EVENTS = [
  ["Ruth packed a fitting kit","Thursday's Ashbourne pre-fit kit packed and booked out.","Ruth Carroll","Ashbourne Manor Hotel","Pulse","completed"],
  ["Tomás confirmed a batch","PB-119 trousers in Łódź confirmed on plan with Szwalnia Wisła.","Tomás Kiely","Szwalnia Wisła","Pulse","completed"],
  ["Deborah signed off artwork","Merriwell crest v3 confirmed as the only approved version.","Deborah Veale","The Merriwell Hotel","Pulse","completed"],
  ["Gráinne answered a query","Delivery notes for INV-7781 sent to Lisvane Retail.","Gráinne Moran","Lisvane Retail","Pulse","completed"],
  ["Ciara confirmed sizes","Swan sizes checked for 24 Loughmere House wearers.","Ciara Doyle","Loughmere House","Pulse","completed"],
  ["Sinéad booked studio hours","Merriwell sleeve adjustments booked into next week, 18 hours.","Sinéad Brennan","The Merriwell Hotel","Pulse","completed"],
  ["Purchase request raised","PR-2093 for Darragh Kenny's shirts and trousers, sent to his manager.","Uniform Management Agent","Loughmere House","Pulse","awaiting"],
  ["Wexley jackets waiting on sign-off","4 banqueting jackets and a bar waistcoat waiting on the client's approval.","Oscar","The Wexley Hotel","Pulse","awaiting"]
];

const AI_EVENTS = [
  ["Client Desk Agent drafted an order","SO-5512 for 3 Larson jackets, €444, matched to AGR-MW-26.","Client Desk Agent","The Merriwell Hotel","Agent","working"],
  ["Production Coordinator flagged a late trim","Heather piping for DV-ASH-JKT v2 ships late. The review slips 6 days.","Production Coordinator","Ashbourne Manor Hotel","Agent","working"],
  ["Operations Coordinator checked capacity","Next week is 92 of 80 hours. A move of 12 Wexley hours is proposed.","Operations Coordinator","Ballymount studio","Agent","awaiting"],
  ["Commercial Assistant checked a margin","Kilcarra at 31.2% against the 38% threshold, parked for Charlie.","Commercial Assistant","Kilcarra Golf Resort","Agent","awaiting"],
  ["Uniform Management Agent reserved a jacket","One 40R jacket held in the Loughmere stockroom for Darragh Kenny.","Uniform Management Agent","Loughmere House","Swan","completed"],
  ["Helios answered a question","Which wearers at The Merriwell are due a replacement this quarter.","Helios","The Merriwell Hotel","Agent","completed"],
  ["Commercial Assistant read the ledger","42 Sage lines matched to clients and orders overnight.","Commercial Assistant","11 clients","Sage","completed"],
  ["Executive Intelligence posted the morning brief","Four things need Charlie. The rest is in hand.","Executive Intelligence","Charlie Hanrahan","Agent","completed"]
];

const STREAM_DEFS = [
  {id:"data", title:"New data", sub:"Information entering Pulse", pool:DATA_EVENTS, every:3200,
   tint:"#6ad0f0", icon:"M4.5 7.5c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3Z M4.5 7.5v9c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-9 M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"},
  {id:"people", title:"Employee activity", sub:"Decisions people made", pool:PEOPLE_EVENTS, every:6400,
   tint:"#f0c04b", icon:"M12 12.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z M5 20.2c.9-3.1 3.6-4.9 7-4.9s6.1 1.8 7 4.9"},
  {id:"ai", title:"AI activity", sub:"Agents at work", pool:AI_EVENTS, every:4600,
   tint:"var(--accent)", icon:"M2 12h4l2.5-6 3.5 12 3-8 2 2h5"}
];

/* The side rail. Order is locked (PulseLogic puts it back): Home, Briefing, then the Dashboards
   group (Overview, one dashboard per ASPECT_DEFS area, then any added with Add dashboard), then
   the Workspace group (Agents, Approvals, Records, Work, Activity). Re-skin the labels, icons and
   the two group titles here. Records and Work nest their own tabs from REC_SECTIONS and WORK_SECTIONS. */
const NAV = [
  {label:"Home", icon:"helios", page:"Home"},
  {label:"Briefing", icon:"brief", page:"Brief"},
  {section:"Dashboards"},
  {label:"Overview", icon:"navDash", page:"Dashboard"},
  {section:"Workspace"},
  {label:"Agents", icon:"navAgents", page:"Agents"},
  {label:"Approvals", icon:"approvals", page:"Approvals"},
  {label:"Records", icon:"navRecords", page:"Records"},
  {label:"Work", icon:"navWork", page:"Work"},
  {label:"Activity", icon:"pulseLine", page:"Activity", live:true}
];

/* The signed-in owner: the rail card and the top bar read this. While they are
   Away, delegate takes their approvals. */
const OWNER = {name:"Charlie Hanrahan", initials:"CH", role:"Managing Director", org:"DVProfessional", delegate:"Laya"};

/* The top-bar island and its Today card.
   needs: what only the owner can do, most important first. key = an ITEMS key, so acting
   here clears the inbox item (and the Approvals entry when approval is set). subject names
   the record in short, for the line that confirms what was done.
   raised = minutes ago. due = {in: minutes from now} or {day: days from today, at: "HH:MM"};
   with no deadline give stat instead, the one number that matters.
   act: done = handled with that label, ask = a question for Helios, open = a page.
   busy shows while a done action runs. critical items still reach the owner in Focus or Away.
   updates: for your information. They never badge the island.
   arrival: one live update the island shows once, delay seconds after the app opens. */
/* `by` on a need is the AGENT_DEFS id of the agent that raised it: its face shows on the item. */
const NOTIFY = {
  needs: [
    {key:"merriwell", by:"desk", subject:"SO-5512", title:"Process the Merriwell order", meta:"3 Larson jackets, navy, UK 10, crest v3. €444 under AGR-MW-26.",
     tone:"accent", raised:34, due:{in:180}, dueLabel:"Reply by",
     act:{label:"Process order", done:"Order drafted"}, open:{page:"Desk", extra:{tab:"inbox", sel:{kind:"comm", id:"cm-mw-0812"}}, label:"Open Client Desk"}},
    {key:"sample", by:"production", subject:"DV-ASH-JKT v2", title:"Ashbourne jacket sample is late", meta:"Heather piping is late from the mill. The client review slips 6 days.",
     tone:"warn", raised:96, due:{day:2, at:"12:00"}, dueLabel:"Client review",
     act:{label:"Prep me", ask:"Which Ashbourne milestones does the late jacket sample put at risk?"}, open:{page:"Projects", extra:{tab:"studio", sel:{kind:"version", id:"v-ashjkt-3"}}, label:"Open Design Studio"}},
    {key:"capacity", by:"ops", subject:"Next week's alterations", title:"Alterations are over capacity", meta:"92 of 80 hours next week. Moving 12 Wexley hours fits it.",
     tone:"warn", raised:52, stat:{n:"12h", u:"over"},
     act:{label:"Rebalance", done:"12 hours moved"}, open:{page:"Production", extra:{tab:"capacity"}, label:"Open Capacity"}},
    {key:"margin", by:"commercial", subject:"Kilcarra proposal", title:"Kilcarra margin is below 38%", meta:"€38,400 at 31.2%. Parked before it goes to the client.",
     tone:"warn", raised:1000, due:{day:1, at:"12:00"}, dueLabel:"Proposal due",
     act:{label:"Approve", done:"Approved"}, approval:"a2", open:{page:"Approvals", label:"Open in Approvals"}}
  ],
  updates: [
    {id:"u-ruth", who:"Ruth Carroll", person:"ruth", text:"packed the Ashbourne fitting kit for Thursday", ago:41,
     open:{page:"Work", extra:{workSection:"tasks"}}},
    {id:"u-hannah", who:"Helios", text:"matched Hannah Byrne's crest to artwork v3 on the Merriwell order", ago:30,
     ask:"What does the Merriwell order need?"},
    {id:"u-brief", who:"Executive Intelligence", text:"posted your morning brief. Four things need you.", at:"07:00",
     open:{page:"Brief"}}
  ],
  arrival: {id:"u-ciara", who:"Ciara Doyle", person:"ciara", text:"Swan sizing for Loughmere House is in. 24 wearers matched.",
    delay:40, open:{page:"Work", extra:{workSection:"tasks"}}}
};

/* Top-bar presence: who is working today. who = a CAL_PEOPLE key (calendarData.js),
   seen = minutes since they were last active in Pulse, where = where they are today.
   Each person's next commitment comes from the calendar seed. */
const TEAM_TODAY = [
  {who:"laya", role:"Operations improvement lead", where:"Ballymount studio", seen:2},
  {who:"ciara", role:"Client Services", where:"Ballymount studio", seen:5},
  {who:"tomas", role:"Production Coordinator", where:"Guimarães call", seen:34},
  {who:"ruth", role:"Lead Fitter", where:"Ashbourne Manor", seen:61},
  {who:"oscar", role:"Sales", where:"On the road", seen:188}
];

/* Real places for the maps, as [lat, lng]. Re-skin per client.
   places: where each location sits (the names in LOCATIONS and the Operations legend).
   sites: this week's jobs per location, [name, lat, lng, van]; van = a van is on its way there now. */
const GEO = {
  places: {
    "Ballymount studio": [53.3215, -6.3720],
    "Ashbourne Manor": [53.5110, -6.3970],
    "Loughmere House": [53.0700, -6.2300]
  },
  sites: {
    "Ballymount studio": [
      ["Merriwell, Dublin 2", 53.3380, -6.2590, true],
      ["Wexley, Dublin 4", 53.3290, -6.2290],
      ["St Fiacre's, Dublin 9", 53.3790, -6.2560, true],
      ["Lisvane Retail, Dundrum", 53.2890, -6.2440],
      ["Brennock Hall, Kildare", 53.1580, -6.9110],
      ["Corrig Bay, Kerry", 52.0600, -9.9300, true]
    ],
    "Ashbourne Manor": [
      ["Ashbourne Manor, fitting kit", 53.5140, -6.4010, true],
      ["Kilcarra Golf Resort, Meath", 53.6520, -6.6810]
    ],
    "Loughmere House": [
      ["Loughmere House, starter kit", 53.0725, -6.2270, true],
      ["Loughmere House, stockroom count", 53.0690, -6.2330]
    ]
  }
};

/* Inbox items follow the real InboxItem shape: what happened, why it matters, what I can do. */
const ITEMS = {
  merriwell:{kind:"Order", importance:"high", icon:ICONS.inbox, age:"34m",
    title:"Merriwell order: 3 Larson jackets, €444",
    why:"Hannah Byrne emailed orders@ at 08:12. The Client Desk Agent matched it to AGR-MW-26 and drafted SO-5512.",
    detail:"Larson tailored jacket, navy, UK 10, with crest artwork v3, at €148 each (€139 plus €9 embroidery), €444 ex VAT. Nothing is written to Zedonk and no reply goes to Hannah until you say yes.",
    actionLabel:"Process order", secondaryLabel:"Edit draft", group:"Work",
    fields:[{k:"Client",v:"The Merriwell Hotel"},{k:"Agreement",v:"AGR-MW-26"},{k:"Variant",v:"LAR-JKT-NVY-W10"},{k:"Value",v:"€444"}],
    history:[{when:"Today 08:12",text:"Hannah Byrne emailed orders@"},{when:"Today 08:14",text:"Client Desk Agent drafted SO-5512 and parked it for a yes"}]},
  sample:{kind:"Risk", importance:"high", icon:ICONS.work, age:"1h",
    title:"Ashbourne jacket sample v2 is 6 days late",
    why:"The heather-blue piping is late from the mill, so DV-ASH-JKT v2 cannot be finished for Elaine Corcoran's review.",
    detail:"PB-118 at Ave Tailoring Atelier cannot start until the sample is signed off. Air-freighting the piping costs about €180 and wins back 4 of the 6 days. A substitute piping would change the design, and Deborah has ruled that out.",
    actionLabel:"Review sample", secondaryLabel:"Ask Tomás", group:"Alerts",
    fields:[{k:"Project",v:"PRJ-1041"},{k:"Sample",v:"DV-ASH-JKT v2"},{k:"Slip",v:"6 days"},{k:"Batch held",v:"PB-118"}],
    history:[{when:"Yesterday 16:05",text:"The mill confirmed the piping ships late"},{when:"Today 07:00",text:"Production Coordinator flagged the risk"}]},
  capacity:{kind:"Alert", importance:"normal", icon:ICONS.autos, age:"52m",
    title:"Next week's alterations: 92 of 80 hours",
    why:"Ashbourne pre-fit (58 hours), Merriwell sleeves (18) and Wexley banqueting (16) all landed in the same week.",
    detail:"Moving 12 of the 16 Wexley hours to the week after brings next week to 80. That week has 20 hours free and Wexley is still ready before 18 December. No client date moves without your yes.",
    actionLabel:"Rebalance", secondaryLabel:"Leave it", group:"Alerts",
    fields:[{k:"Booked",v:"92 hours"},{k:"Capacity",v:"80 hours"},{k:"Proposed move",v:"12 Wexley hours"},{k:"Wexley due",v:"18 Dec"}],
    history:[{when:"Today 07:40",text:"Operations Coordinator ran the capacity check"},{when:"Today 07:41",text:"A move of 12 hours proposed and parked"}]},
  margin:{kind:"Approval", importance:"normal", icon:ICONS.approvals, age:"17h",
    title:"Kilcarra proposal at 31.2% margin",
    why:"€38,400 sits below the 38% margin threshold, so the Commercial Assistant parked it for you before it goes to the client.",
    detail:"Knitwear went up 14% after the costing, and embroidery was costed at one logo position instead of three. At 38% the price would be about €42,600. Approving lets Oscar send it as it stands.",
    actionLabel:"Review margin", secondaryLabel:"Send back to Oscar", group:"Approvals",
    fields:[{k:"Client",v:"Kilcarra Golf Resort"},{k:"Value",v:"€38,400"},{k:"Margin",v:"31.2%"},{k:"Threshold",v:"38%"}],
    history:[{when:"Yesterday 16:20",text:"Commercial Assistant flagged the margin"},{when:"Yesterday 16:21",text:"Routed to Charlie Hanrahan, below threshold"}]}
};
const ORDER = ["merriwell","sample","capacity","margin"];

const ANSWERS = {
  order:{tool:"zedonk_order_draft", effect:"write", confirm:true,
    confirmSummary:"Create SO-5512 in Zedonk for The Merriwell Hotel: 3 Larson jackets, navy, UK 10, crest artwork v3, €444 ex VAT under AGR-MW-26.",
    text:"SO-5512 is drafted: three Larson jackets in navy, UK 10, with crest artwork v3 at the agreed €148 each, €444 ex VAT. Hannah didn't name the crest, so I used v3, the only approved version. Writing to Zedonk is a write tool, so nothing happens until you confirm.",
    cols:["Line","Qty","Price","Total"],
    rows:[["LAR-JKT-NVY-W10","3","€139","€417"],["Crest embroidery v3","3","€9","€27"]],
    actions:[["Confirm and create",1],["Open Client Desk",0]]},
  credit:{tool:"core_search", effect:"read",
    text:"€18,640 is overdue across four clients. St Fiacre's Clinic is the oldest at 63 days. Lisvane Retail's €2,180 is held on a delivery query in Sage, so no reminder goes to them while it is open.",
    cols:["Client","Balance","Oldest","Note"],
    rows:[["St Fiacre's Clinic","€5,210","63d","Reminder drafted"],["Corrig Bay Hotel","€6,940","48d","Delivery query answered"],["The Wexley Hotel","€4,310","37d","On terms"],["Lisvane Retail","€2,180","41d","Held on a query"]],
    actions:[["Draft the reminders",1],["Open Finance",0]]},
  jobs:{tool:"capacity_check", effect:"read",
    text:"Not as it stands. Next week has 92 hours of alterations booked against 80: Ashbourne pre-fit is 58, Merriwell sleeves 18 and Wexley banqueting 16. Move 12 of the Wexley hours to the week after, which has 20 free, and it all fits with Wexley still ready before 18 December.",
    cols:["Job","Hours","Due"],
    rows:[["Ashbourne pre-fit","58h","Next week"],["Merriwell sleeves","18h","Next week"],["Wexley banqueting","16h","18 Dec"]],
    actions:[["Move 12 Wexley hours",1],["Open Capacity",0]]},
  chase:{tool:"outlook_email_draft", effect:"write", confirm:true,
    confirmSummary:"Reply to hannah.byrne@merriwellhotel.ie confirming SO-5512: 3 Larson jackets, navy, UK 10, crest artwork v3, €444 ex VAT, with a line asking her to confirm v3.",
    text:"Drafted the reply to Hannah. This is a write tool, so I have not sent it. The proposal is stored with a hash of the exact arguments, and confirming replays those stored arguments rather than anything from your yes.",
    actions:[["Confirm and send",1],["Edit draft",0]]},
  sync:{tool:"core_operations_health", effect:"read",
    text:"Every connection in this demo is proposed and simulated. Zedonk, Sage, Swan, Outlook and the Excel import all read cleanly on their last run, and nothing has been written back to any of them. Slack is pending a decision.",
    actions:[["Open Integrations",1],["Show the read log",0]]},
  visits:{tool:"uniforms_entitlement", effect:"read",
    text:"Darragh Kenny starts at Loughmere House as a Front of House Associate. His role is entitled to 1 jacket, 2 shirts and 2 pairs of trousers, and Swan sized him at 40R, 15.5 and 32R. One 40R jacket in the property stockroom is reserved for him. The other four items are on PR-2093, waiting for the department manager to approve.",
    cols:["Item","Size","Source"],
    rows:[["Jacket × 1","40R","Stockroom, reserved"],["Shirts × 2","15.5","PR-2093"],["Trousers × 2","32R","PR-2093"]],
    actions:[["Send PR-2093 for approval",1],["Open the wearer",0]]},
  lease:{tool:"core_search", effect:"read",
    text:"The late piping holds three things. Elaine Corcoran's review of DV-ASH-JKT v2 slips 6 days, PB-118 in Guimarães waits behind the sign-off, and the Ashbourne fitting days move with it. Air-freighting the piping costs about €180 and wins back 4 of those days. Q-3318 still holds at 43.1%.",
    cols:["Milestone","Effect"],
    rows:[["Sample review","6 days later"],["PB-118, Guimarães","waits for sign-off"],["Air freight","about €180, wins back 4 days"]],
    actions:[["Draft the air-freight request",1],["Open Design Studio",0]]},
  margin:{tool:"core_search", effect:"read",
    text:"Kilcarra is quoted at €38,400, which is 31.2% against your 38% threshold. Two things moved it: knitwear went up 14% after the costing, and embroidery was costed at one logo position instead of three. At 38% the price is about €42,600.",
    cols:["Kilcarra","Figure"],
    rows:[["Quoted","€38,400"],["Margin","31.2%"],["Threshold","38%"],["Price at 38%","€42,600"]],
    actions:[["Open in Approvals",1],["Ask Oscar to re-cost",0]]},
  attention:{tool:"core_search", effect:"read",
    text:"Four things need you today. The Merriwell order is drafted and waiting for a yes. The Ashbourne jacket sample is 6 days late on piping. Next week's alterations are 12 hours over. And the Kilcarra proposal is parked at 31.2% margin.",
    cols:["Item","Raised by","Next step"],
    rows:[["Merriwell order, €444","Client Desk Agent","Process order"],["Ashbourne sample v2","Production Coordinator","Review sample"],["92 of 80 hours","Operations Coordinator","Rebalance"],["Kilcarra at 31.2%","Commercial Assistant","Review margin"]],
    actions:[["Process the Merriwell order",1],["Open Briefing",0]]},
  fallback:{tool:"core_search", effect:"read",
    text:"I can answer that from the records you have access to. Everything I reach goes through a registered tool with a declared permission, and a record you may not see comes back as not found rather than forbidden.",
    actions:[["Show me what you can do",0]]}
};

// Turns a plain-English filter name into a full dashboard area: the "primitive
// vibe-coding" bit: no real backend, just a seeded generator so the same phrase
// always produces the same numbers, with direction and vocabulary nudged by
// keywords in the text (expansion/growth trends up, risk/issue trends down, a
// region/cost/people/ops/customer word picks which metrics show).
function synthesizeCustomArea(name){
  const trimmed = (name || "").trim();
  if (!trimmed) return null;
  let seed = 0;
  for (let i = 0; i < trimmed.length; i++) seed = (seed * 31 + trimmed.charCodeAt(i)) >>> 0;
  const rnd = (n) => (((seed >>> (n % 24)) ^ (seed << ((n * 7) % 13))) >>> 0) % 997 / 997;
  const low = trimmed.toLowerCase();
  const has = (...words) => words.some(w => low.indexOf(w) > -1);
  const growth = has("expansion","growth","launch","scale","pilot","new site","open","opening","grow","rollout");
  const risk = has("risk","issue","delay","problem","complaint","fault","incident","churn","decline","late");
  const dir = risk ? -1 : (growth ? 1 : (rnd(2) > 0.45 ? 1 : -1));

  let vocab = "generic";
  if (has("ireland","region","dublin","meath","wicklow","kildare","kerry","galway","belfast","london","scotland","uk"))
    vocab = "region";
  else if (has("cost","spend","budget","saving","margin")) vocab = "cost";
  else if (has("staff","hiring","team","recruit","headcount")) vocab = "people";
  else if (has("supplier","stock","inventory","fabric","partner","mill","atelier","production")) vocab = "ops";
  else if (has("customer","client","retention","account","hotel")) vocab = "customer";

  const V = {
    region:   {labels:["New enquiries","Orders won","Revenue","Wearers dressed"], unit:"EUR, 30 DAYS"},
    cost:     {labels:["Spend","Cost per garment","Savings found","Budget used"], unit:"EUR, 30 DAYS"},
    people:   {labels:["Headcount","Open roles","Time to hire","Retention"], unit:"PEOPLE"},
    ops:      {labels:["Stock cover","Lead time","Late deliveries","Purchase requests"], unit:"DAYS"},
    customer: {labels:["Active accounts","Repeat rate","Accounts lost","Repeat orders"], unit:"ACCOUNTS"},
    generic:  {labels:["Volume","Rate","Cost","Coverage"], unit:"ACTIVITY, 30 DAYS"}
  }[vocab];

  const months = ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"];
  let v0 = 40 + Math.floor(rnd(1) * 220);
  const chart = months.map((m, i) => {
    v0 = Math.max(8, Math.round(v0 * (1 + dir * (0.03 + rnd(i + 3) * 0.07))));
    return [m, v0, String(v0)];
  });
  const metrics = V.labels.map((label, i) => {
    const val = 20 + Math.floor(rnd(i + 5) * 400);
    const pct = 2 + Math.round(rnd(i + 9) * 18);
    const up = dir > 0 ? rnd(i + 12) > 0.25 : rnd(i + 12) > 0.7;
    const bars = [0,1,2,3,4,5,6,7,8].map(k => 0.3 + rnd(i * 3 + k) * 0.7);
    return [label, i === 1 ? pct + "%" : String(val), (up ? "+" : "−") + pct + (i === 1 ? "pt" : "%"), up ? "up" : "down", "vs last month", bars];
  });
  const capName = trimmed.replace(/\b\w/g, c => c.toUpperCase());
  const split = [
    [capName + ", direct", String(Math.round(v0 * 0.5)), "48%", 1],
    ["Existing pipeline", String(Math.round(v0 * 0.3)), "31%", 0],
    ["Everything else", String(Math.round(v0 * 0.2)), "21%", 0]
  ];
  const table = [1,2,3].map(w => [capName + ", week " + w, String(20 + Math.floor(rnd(20 + w) * 200)),
    (dir > 0 ? "+" : "−") + (3 + Math.floor(rnd(23 + w) * 14)) + "%", "Auto-tagged from records mentioning “" + low + "”"]);
  table.push(["Everything else", String(20 + Math.floor(rnd(30) * 200)), "0%", "Baseline"]);
  return {
    id: trimmed, label: capName, color: "var(--accent)", owner: "CUSTOM DASHBOARD",
    description: "Built from “" + trimmed + "” in plain words, out of the records Pulse already reads. Rename it to tighten it up.",
    kind: "columns", chartTitle: capName + " over time", chartUnit: V.unit,
    chart, splitTitle: "Where “" + low + "” shows up", split,
    tableCols: ["Item","Value","Change","Note"], table,
    metrics, legend: [capName, "Pipeline", "Other"]
  };
}

function pickAnswer(q){
  const s = q.toLowerCase();
  if (/process|merriwell|so-5512|sales order/.test(s)) return ANSWERS.order;
  if (/outstanding|overdue|owe|debtor|unpaid|invoice/.test(s)) return ANSWERS.credit;
  if (/accommodate|capacity|june|hours|alteration/.test(s)) return ANSWERS.jobs;
  if (/risk|late|delay|sample|ashbourne|piping/.test(s)) return ANSWERS.lease;
  if (/kilcarra|margin|threshold/.test(s)) return ANSWERS.margin;
  if (/reply|email|draft|send/.test(s)) return ANSWERS.chase;
  if (/zedonk|sage|swan|integration|excel|outlook|sync/.test(s)) return ANSWERS.sync;
  if (/loughmere|darragh|stock|reserve|size|entitle|uniform/.test(s)) return ANSWERS.visits;
  if (/attention|today|need|brief|approv|waiting/.test(s)) return ANSWERS.attention;
  return ANSWERS.fallback;
}

const ORGS = [
  ["The Merriwell Hotel","Client","€3,960","12 days","active"],
  ["Ashbourne Manor Hotel","Client","€7,650","9 days","active"],
  ["Corrig Bay Hotel","Client","€6,940","48 days","watch"],
  ["St Fiacre's Clinic","Client","€5,210","63 days","watch"],
  ["The Wexley Hotel","Client","€4,310","37 days","active"],
  ["Lisvane Retail","Client","€2,180","41 days","watch"],
  ["Loughmere House","Client","€2,640","14 days","active"]
];
const TEAMS = [
  ["Studio","5 members","Sinéad Brennan","core:task:update"],
  ["Production","3 members","Tomás Kiely","core:approval:decide"],
  ["Client services","3 members","Ciara Doyle","core:person:view"],
  ["Accounts","2 members","Gráinne Moran","core:approval:decide"],
  ["Management","3 members","Charlie Hanrahan","all core permissions"]
];
const LOCATIONS = [
  ["Ballymount studio","Ballymount, Dublin 12","11 staff","active"],
  ["Ashbourne Manor","Ashbourne, Co. Meath","Fitting room","active"],
  ["Loughmere House","Co. Wicklow","Stockroom","active"]
];

const AGENT_DEFS = [
  {id:"rollout", name:"Ashbourne rollout", shape:"rim-capsule", tint:"#1b2430", state:"working", group:true,
   members:["ops","production","commercial"], role:"Operations, Production and Commercial working the same rollout",
   when:"09:12", preview:"production: the piping is the only thing holding the sample.",
   thread:[
     {kind:"stamp", text:"Today 09:04"},
     {kind:"routine", text:"Ran routine", routine:"Ashbourne rollout check"},
     {kind:"agent", from:"production", text:"the jacket sample is the only thing behind. the heather piping is late from the mill, so DV-ASH-JKT v2 can't be finished and Elaine's review slips 6 days."},
     {kind:"agent", from:"ops", text:"PB-119 in Łódź and the PB-120 shirts are on plan. PB-118 in Guimarães waits on the sample sign-off, so it moves with it."},
     {kind:"agent", from:"commercial", text:"Q-3318 still holds at 43.1%: €15,300 against €8,700 of direct cost. air freight at about €180 barely moves it."},
     {kind:"user", text:"air freight it"},
     {kind:"agent", from:"production", text:"drafted the request to the mill at about €180. it isn't raised in Zedonk yet: a purchase order waits for your yes."},
     {kind:"agent", from:"ops", text:"once it lands, the review is 2 days late instead of 6. i'll move the fitting days only when you confirm the new date with Elaine."}
   ]},
  {id:"briefing", name:"Executive Intelligence", shape:"crown-pebble", tint:"#191c1f", state:"complete", role:"Reads the whole business every morning and tells you what needs you",
   when:"08:14", preview:"four things need you. the merriwell order is first.",
   thread:[
     {kind:"stamp", text:"Today 07:00"},
     {kind:"routine", text:"Ran routine", routine:"Morning brief"},
     {kind:"agent", text:"morning brief:", lines:[
       {k:"Studio", v:"Ashbourne jacket sample 6 days late on piping"},
       {k:"Capacity", v:"92 of 80 alteration hours next week"},
       {k:"Approvals", v:"Kilcarra proposal parked at 31.2% margin"},
       {k:"Cash", v:"€231k received in November · €18,640 overdue"}]},
     {kind:"stamp", text:"Today 08:14"},
     {kind:"agent", text:"new since the brief: Hannah Byrne at The Merriwell sent an order at 08:12. the Client Desk Agent has it drafted against AGR-MW-26. it needs a yes."},
     {kind:"user", text:"where do the 92 hours come from"},
     {kind:"agent", text:"three jobs in the one week:", lines:[
       {k:"Ashbourne pre-fit", v:"58h"},
       {k:"Merriwell sleeves", v:"18h"},
       {k:"Wexley banqueting", v:"16h · due 18 Dec"}]},
     {kind:"agent", text:"the Operations Coordinator has a fix ready that keeps every client date. it's in your Today card."}
   ]},
  {id:"desk", name:"Client Desk Agent", shape:"executive-capsule", tint:"#10282a", state:"working", role:"Reads the shared inbox, files each email against its client and drafts the order or reply",
   when:"08:14", preview:"SO-5512 drafted for the merriwell. needs a yes.",
   thread:[
     {kind:"stamp", text:"Today 08:12"},
     {kind:"agent", text:"new email to orders@ from Hannah Byrne at The Merriwell Hotel. what i read from it:", lines:[
       {k:"Garment", v:"Larson tailored jacket, navy"},
       {k:"Size and quantity", v:"UK 10 × 3"},
       {k:"Branding", v:"hotel crest"},
       {k:"Agreement", v:"AGR-MW-26"}]},
     {kind:"agent", text:"she didn't say which crest. the agreement and every order since March 2025 use artwork v3; v2 only shows on the old 2024 sheet. i've used v3 and flagged it in the draft."},
     {kind:"agent", text:"SO-5512 is drafted: 3 × LAR-JKT-NVY-W10 at €139 plus €9 embroidery, €444 ex VAT. nothing is written to Zedonk and no reply goes to Hannah until you say yes."},
     {kind:"user", text:"ask her to confirm the crest in the reply"},
     {kind:"agent", text:"added a line asking Hannah to confirm v3. the reply is drafted and parked with the order."}
   ]},
  {id:"ops", name:"Operations Coordinator", shape:"shield", tint:"#241b2e", state:"waiting", role:"Keeps studio hours, fittings and deliveries inside capacity",
   when:"07:41", preview:"next week is 12 hours over. a fix is ready.",
   thread:[
     {kind:"stamp", text:"Today 07:40"},
     {kind:"routine", text:"Ran routine", routine:"Capacity check"},
     {kind:"agent", text:"next week has 92 alteration hours booked against 80. three jobs landed together: Ashbourne pre-fit 58h, Merriwell sleeves 18h, Wexley banqueting 16h."},
     {kind:"agent", text:"proposal: move 12 of the 16 Wexley hours to the week after, which has 20 free. Wexley is still ready before 18 December."},
     {kind:"agent", text:"i haven't moved anything. a client's work never moves on its own, so it's parked for your yes."}
   ]},
  {id:"commercial", name:"Commercial Assistant", shape:"precision-brow", tint:"#2a2118", state:"waiting", role:"Builds quotes from Zedonk costings and checks the margin before anything goes out",
   when:"Yesterday", preview:"kilcarra is at 31.2%. parked for you.",
   thread:[
     {kind:"stamp", text:"21 Oct 10:05"},
     {kind:"agent", text:"Q-3318 for Ashbourne Manor drafted from the Zedonk costings:", lines:[
       {k:"Jackets", v:"60 × €145"},
       {k:"Trousers", v:"60 × €65"},
       {k:"Shirts", v:"60 × €45"},
       {k:"Total", v:"€15,300 · 43.1% margin"}]},
     {kind:"stamp", text:"Yesterday 16:20"},
     {kind:"agent", text:"Oscar's Kilcarra proposal is €38,400 at 31.2%, under the 38% threshold. two reasons: knitwear went up 14% after the costing, and embroidery was costed at one logo position instead of three."},
     {kind:"agent", text:"at 38% the price is about €42,600. i've parked it for you rather than letting it go. a price commitment needs your yes."}
   ]},
  {id:"production", name:"Production Coordinator", shape:"control-cube", tint:"#16241f", state:"thinking", role:"Tracks samples, batches and the partners in Guimarães and Łódź",
   when:"Yesterday", preview:"the heather piping is late. two ways round it.",
   thread:[
     {kind:"stamp", text:"Yesterday 16:05"},
     {kind:"agent", text:"the mill confirmed the heather-blue piping ships late. DV-ASH-JKT v2 can't be finished, so Elaine Corcoran's review slips 6 days and PB-118 in Guimarães waits behind it."},
     {kind:"agent", text:"two options:", lines:[
       {k:"Air freight", v:"about €180 · wins back 4 days"},
       {k:"Substitute piping", v:"on time · changes the design"}]},
     {kind:"agent", text:"Deborah's note on the mood board says no substitutes, so i'd air-freight. the purchase request is drafted, not raised in Zedonk. that waits for a yes."}
   ]},
  {id:"uniforms", name:"Uniform Management Agent", shape:"low-dome", tint:"#2b1b1e", state:"working", role:"Matches wearers to entitlements, sizes and stock across client properties",
   when:"09:30", preview:"darragh kenny's kit: one jacket reserved, PR-2093 for the rest.",
   thread:[
     {kind:"stamp", text:"Today 09:30"},
     {kind:"agent", text:"new starter at Loughmere House: Darragh Kenny, Front of House Associate. Aisling Furlong added him this morning."},
     {kind:"agent", text:"his role's entitlement and his Swan sizes:", lines:[
       {k:"Jacket", v:"1 × 40R · in the stockroom"},
       {k:"Shirts", v:"2 × 15.5"},
       {k:"Trousers", v:"2 × 32R"}]},
     {kind:"agent", text:"reserved the one 40R jacket in the property stockroom for him. PR-2093 covers the other 4 items and waits for the department manager to approve."}
   ]}
];

const KPI_DEFS = {
  revenue:{label:"Confirmed orders", value:"€246,300", delta:"+3.5%", dir:"up", hint:"30 days", hero:true},
  cash:{label:"Cash received", value:"€231,400", delta:"+7.9%", dir:"up", hint:"30 days"},
  overdue:{label:"Overdue invoices", value:"€18,640", delta:"+€2,180", dir:"down", hint:"past terms"},
  margin:{label:"Gross margin", value:"41.6%", delta:"+0.8pt", dir:"up", hint:"vs last month"},
  jobs:{label:"Garments delivered", value:"1,184", delta:"+8.1%", dir:"up", hint:"vs last November"},
  nps:{label:"Repeat customers", value:"74%", delta:"+2pt", dir:"up", hint:"clients ordering again"},
  pipeline:{label:"Open pipeline", value:"€186,900", delta:"+9%", dir:"up", hint:"quoted, not won"},
  utilisation:{label:"Studio utilisation", value:"115%", delta:"+15pt", dir:"down", hint:"alteration hours booked"}
};

const ASPECT_DEFS = [
  {id:"sales", label:"Sales", color:"var(--accent)", owner:"OSCAR", description:"Managed accounts, new rollouts and portal orders, from quote to confirmed order.",
   kind:"columns", chartTitle:"Confirmed orders by month", chartUnit:"EUR",
   chart:[["Dec",168,"€0k"],["Jan",142,"€0k"],["Feb",176,"€0k"],["Mar",224,"€0k"],["Apr",248,"€0k"],["May",236,"€0k"],["Jun",198,"€0k"],["Jul",172,"€0k"],["Aug",164,"€0k"],["Sep",212,"€0k"],["Oct",238,"€0k"],["Nov",246,"€0k"]],
   splitTitle:"Where it came from",
   split:[["Managed uniform accounts","€118.4k","48%",1],["New rollouts","€86.2k","35%",0],["Replenishment and portal","€41.7k","17%",0]],
   tableCols:["Account","Value","Change","Owner"],
   table:[["The Merriwell Hotel","€21,480","+6.2%","Ciara Doyle"],["Ashbourne Manor Hotel","€15,300","+41.0%","Oscar"],["Loughmere House","€12,860","+9.8%","Ciara Doyle"],["The Wexley Hotel","€9,740","−3.1%","Oscar"]],
   metrics:[["Confirmed orders","€246,300","+3.5%","up","30 days",[.4,.55,.44,.62,.5,.7,.6,.78,1]],
     ["Orders","64","+6","up","30 days",[.5,.6,.44,.7,.55,.75,.62,.8,.9]],
     ["Average order","€3,848","+1.2%","up","vs last month",[.6,.58,.62,.6,.66,.64,.7,.68,.74]],
     ["Proposals won","38%","+2pt","up","conversion",[.5,.52,.48,.56,.54,.6,.58,.62,.66]]]},
  {id:"development", label:"Design studio", color:"#9fd6f0", owner:"DEBORAH VEALE", description:"Sample rounds, tech packs and artwork, from first sketch to a signed-off design.",
   kind:"rows", rows:[["sample rounds","38 items",38],["tech packs","27 items",27],["pattern grading","22 items",22],["embroidery artwork","16 items",16],["fabric approvals","11 items",11]], chartTitle:"Studio items by workstream", chartUnit:"ITEMS · 30 DAYS",
   chart:[["Dec",84,"84"],["Jan",92,"92"],["Feb",101,"101"],["Mar",118,"118"],["Apr",112,"112"],["May",96,"96"],["Jun",88,"88"],["Jul",79,"79"],["Aug",94,"94"],["Sep",108,"108"],["Oct",117,"117"],["Nov",114,"114"]],
   splitTitle:"By kind of garment",
   split:[["Bespoke","52","46%",1],["Customised","38","33%",0],["Ready-to-wear","24","21%",0]],
   tableCols:["Collection","Version","Scope","State"],
   table:[["Ashbourne Heritage","v2","3 garments · 60 wearers","in sampling"],["Merriwell refresh","v3","Crest artwork · 46 wearers","signed off"],["Loughmere front of house","v2","3 garments · 24 wearers","signed off"],["Wexley banqueting","v1","Jackets and a bar waistcoat","ready for sign-off"]],
   metrics:[["Studio items","114","−2.6%","up","30 days",[.5,.55,.6,.58,.66,.7,.72,.8,.78]],
     ["Collections live","4","+1","up","this quarter",[.2,.2,.4,.4,.4,.6,.6,.6,1]],
     ["Sample rounds on time","83%","−6pt","down","last 90 days",[.9,.88,.9,.86,.84,.86,.8,.78,.74]],
     ["Tech packs signed off","27","+5","up","30 days",[.4,.44,.5,.5,.6,.6,.7,.8,.9]]]},
  {id:"marketing", label:"Enquiries", color:"#e6c78a", owner:"LAYA", description:"Enquiries, consultations and proposals, and what turned into a client.",
   kind:"funnel", funnel:[["Enquiries","46","30 days",46],["Consultations","29","63% of enquiries",29],["Proposals","17","59% of consultations",17],["Won","8","47% of proposals",8]], chartTitle:"Enquiry to won", chartUnit:"CONVERSION",
   chart:[["Dec",28,"28"],["Jan",31,"31"],["Feb",36,"36"],["Mar",44,"44"],["Apr",41,"41"],["May",38,"38"],["Jun",30,"30"],["Jul",27,"27"],["Aug",33,"33"],["Sep",39,"39"],["Oct",43,"43"],["Nov",46,"46"]],
   splitTitle:"Where they came from",
   split:[["Referral","18","39%",1],["Existing clients","12","26%",0],["Website","10","22%",0],["Trade events","6","13%",0]],
   tableCols:["Channel","Enquiries","Change","Cost each"],
   table:[["Referral","18","+12.5%","€0.00"],["Existing clients","12","+20.0%","€0.00"],["Website","10","+11.1%","€38.50"],["Trade events","6","−14.3%","€212.00"]],
   metrics:[["Enquiries","46","+3","up","30 days",[.3,.4,.36,.5,.46,.6,.58,.7,.86]],
     ["New clients","3","+1","up","won",[.2,.3,.24,.4,.36,.5,.44,.6,.7]],
     ["Cost per enquiry","€36.00","−€4.20","up","blended",[.8,.76,.7,.66,.6,.56,.5,.46,.4]],
     ["Repeat rate","74%","+2pt","up","ordering again",[.5,.54,.58,.56,.62,.64,.66,.7,.74]]]},
  {id:"operations", label:"Production", color:"#dcded6", owner:"TOMÁS KIELY", description:"Garments made in Dublin, Guimarães and Łódź, alterations and the studio's hours.",
   kind:"stacked", legend:["Dublin studio","Guimarães","Łódź"], stacked:[["Dec",[290,268,262]],["Jan",[244,226,220]],["Feb",[322,298,290]],["Mar",[436,408,396]],["Apr",[484,452,444]],["May",[462,428,420]],["Jun",[366,342,332]],["Jul",[310,288,282]],["Aug",[302,282,276]],["Sep",[394,368,358]],["Oct",[442,414,404]],["Nov",[412,398,374]]], chartTitle:"Garments delivered by month", chartUnit:"GARMENTS",
   chart:[["Dec",820,"820"],["Jan",690,"690"],["Feb",910,"910"],["Mar",1240,"1240"],["Apr",1380,"1380"],["May",1310,"1310"],["Jun",1040,"1040"],["Jul",880,"880"],["Aug",860,"860"],["Sep",1120,"1120"],["Oct",1260,"1260"],["Nov",1184,"1184"]],
   splitTitle:"By maker",
   split:[["Dublin studio","412","35%",1],["Guimarães","398","34%",0],["Łódź","374","31%",0]],
   tableCols:["Person","Hours","On time","Base"],
   table:[["Sinéad Brennan","38h","96%","Ballymount studio"],["Marek Nowak","34h","94%","Ballymount studio"],["Ruth Carroll","31h","92%","Ashbourne Manor"],["Paul Whelan","29h","97%","Ballymount studio"],["Unassigned","12h","n/a","Ballymount studio"]],
   metrics:[["Garments delivered","1,184","+8.1%","up","vs last November",[.5,.6,.5,.66,.6,.7,.66,.76,.84]],
     ["Alteration load","115%","+15pt","down","92 of 80 hours",[.6,.64,.7,.72,.8,.84,.9,.96,1]],
     ["On-time batches","94%","−2pt","down","30 days",[.9,.92,.9,.94,.92,.9,.88,.9,.86]],
     ["Open batches","3","+1","up","PB-118 to PB-120",[.2,.2,.4,.4,.6,.6,.6,.8,.8]]]},
  {id:"finance", label:"Finance", color:"#7fd8a4", owner:"GRÁINNE MORAN", description:"Cash in, debt ageing and margin after cost, read from Sage.",
   kind:"area", chartTitle:"Cash received by month", chartUnit:"EUR",
   chart:[["Dec",182,"€0k"],["Jan",196,"€0k"],["Feb",154,"€0k"],["Mar",171,"€0k"],["Apr",208,"€0k"],["May",232,"€0k"],["Jun",226,"€0k"],["Jul",194,"€0k"],["Aug",168,"€0k"],["Sep",176,"€0k"],["Oct",214,"€0k"],["Nov",231,"€0k"]],
   splitTitle:"Debt by age",
   split:[["0 to 30 days","€46.2k","71%",1],["31 to 60 days","€13.4k","21%",0],["61 to 90 days","€5.2k","8%",0]],
   tableCols:["Client","Balance","Change","Oldest"],
   table:[["Corrig Bay Hotel","€6,940","+18.0%","48 days"],["St Fiacre's Clinic","€5,210","+4.2%","63 days"],["The Wexley Hotel","€4,310","−9.6%","37 days"],["Lisvane Retail","€2,180","0.0%","41 days"]],
   metrics:[["Cash received","€231,400","+7.9%","up","30 days",[.5,.56,.5,.62,.58,.68,.66,.74,.8]],
     ["Overdue invoices","€18,640","+€2,180","down","past terms",[.3,.34,.4,.38,.46,.5,.6,.7,.84]],
     ["Gross margin","41.6%","+0.8pt","up","vs last month",[.6,.62,.6,.64,.66,.64,.68,.7,.72]],
     ["Days to pay","31","−3","up","weighted",[.76,.7,.72,.66,.62,.6,.56,.52,.5]]]},
  {id:"support", label:"Fittings & aftercare", color:"#e2705c", owner:"RUTH CARROLL", description:"Fittings, alterations after delivery and what came back twice.",
   kind:"dots", target:12, targetLabel:"Target: 12 alterations a month or fewer", chartTitle:"Aftercare alterations by month", chartUnit:"COUNT",
   chart:[["Dec",19,"19"],["Jan",17,"17"],["Feb",22,"22"],["Mar",20,"20"],["Apr",24,"24"],["May",21,"21"],["Jun",16,"16"],["Jul",15,"15"],["Aug",13,"13"],["Sep",11,"11"],["Oct",9,"9"],["Nov",7,"7"]],
   splitTitle:"By cause",
   split:[["Sleeve length","3","43%",1],["Trouser hem","2","29%",0],["Fit across the back","2","28%",0]],
   tableCols:["Client","Alterations","Right first fit","Cost"],
   table:[["Merriwell, Dublin 2","2","92%","€310"],["Wexley, Dublin 4","2","90%","€280"],["Loughmere House","2","94%","€360"],["Corrig Bay, Kerry","1","88%","€190"]],
   metrics:[["Open alterations","7","−2","up","live",[.6,.58,.54,.5,.48,.44,.4,.38,.34]],
     ["Right first fit","91%","+3pt","up","of fittings",[.5,.54,.56,.6,.6,.66,.7,.74,.8]],
     ["Remake cost","€1,140","−€260","up","30 days",[.7,.66,.62,.6,.54,.5,.46,.44,.4]],
     ["Repeat returns","2","−1","up","same wearer",[.5,.5,.46,.4,.4,.36,.3,.3,.26]]]}
];

/* Metrics: what each area's day-by-day activity grid counts, and about how many a
   day, keyed by ASPECT_DEFS id. A new area without an entry counts "records". */
const ASPECT_ACTIVITY = {
  sales:{grid:"Orders confirmed", unit:"orders", week:"Orders by weekday", rate:2.1},
  development:{grid:"Studio items", unit:"items", week:"Items by weekday", rate:3.8},
  marketing:{grid:"Enquiries", unit:"enquiries", week:"Enquiries by weekday", rate:1.5},
  operations:{grid:"Garments delivered", unit:"garments", week:"Garments by weekday", rate:39},
  finance:{grid:"Payments received", unit:"payments", week:"Payments by weekday", rate:3},
  support:{grid:"Fittings done", unit:"fittings", week:"Fittings by weekday", rate:5}
};

/* Add dashboard: one-tap ideas, named the way the owner talks. Each becomes a live dashboard
   built by synthesizeCustomArea. Re-skin per client. */
const DASHBOARD_IDEAS = ["Ashbourne rollout", "Hotel accounts", "Bespoke tailoring", "Late fabric deliveries", "Cash this quarter"];

const FILTER_GROUPS = [
  {title:"AREA", items:["Sales","Design studio","Enquiries","Production","Finance","Fittings & aftercare"]},
  {title:"SPINE", items:["Location","Team","Person","Client","Module"]},
  {title:"TIME", items:["This week","This month","This quarter","Year to date"]}
];

const OPS_DEFS = [
  {id:"o1", name:"Weekly management report", kind:"report", owner:"Executive Intelligence", ownerKind:"agent", initials:"EI",
   trigger:"Mon, 08:00", triggerKind:"schedule", next:"5 days", last:"Sent to 3 people", status:"healthy", rate:98, on:true,
   what:"Pulls last week's orders, cash, studio hours and production from every area and sends one page to Charlie, Deborah and Laya before Monday's meeting.",
   why:"The meeting used to start with people reading numbers off their own screens.",
   saved:"6 hours a month",
   steps:[["Trigger","Every Monday at 08:00"],["Find","Last week's numbers across all six areas"],["Check","Flag anything moving more than 10%"],["Draft","Write the one-page commentary"],["Send","Email Charlie, Deborah and Laya"],["Update","File the report against the week"]],
   runs:[["Mon 08:00","1m 08s","ok","3 recipients","€0.04"],["Mon 23 Nov 08:00","1m 02s","ok","3 recipients","€0.04"],["Mon 16 Nov 08:00","57s","ok","3 recipients","€0.03"]]},
  {id:"o2", name:"Overdue invoice reminders", kind:"automation", owner:"Commercial Assistant", ownerKind:"agent", initials:"CA",
   trigger:"Daily, 09:00", triggerKind:"schedule", next:"Tomorrow", last:"2 drafts waiting", status:"approval", rate:96, on:true,
   what:"Finds Sage invoices past terms, leaves out anything under query, drafts a reminder in DV's tone and parks it for Gráinne.",
   why:"Chasing happened in bursts, so the oldest debt got the least attention.",
   saved:"8 hours a month",
   steps:[["Trigger","Every weekday at 09:00"],["Find","Sage invoices past their terms"],["Check","Leave out anything under query"],["Draft","Write each reminder in DV's tone"],["Approval","Gráinne reviews","gate"],["Send","Email the client"],["Update","Record the reminder in Pulse"]],
   runs:[["Today 09:00","38s","ok","2 drafted","€0.02"],["Yesterday 09:00","41s","ok","3 sent","€0.02"],["Mon 09:00","36s","ok","1 sent","€0.01"]]},
  {id:"o3", name:"Shared inbox triage", kind:"automation", owner:"Client Desk Agent", ownerKind:"agent", initials:"CD",
   trigger:"New email to orders@ or hello@", triggerKind:"event", next:"Event-based", last:"SO-5512 drafted", status:"approval", rate:99, on:true,
   what:"Reads each email to orders@ and hello@, files it against the client it mentions, reads the garments, sizes and branding, and drafts the order or the reply.",
   why:"Orders sat in the shared inbox until someone had a minute to copy them into a sheet.",
   saved:"20 hours a month",
   steps:[["Trigger","An email arrives at orders@ or hello@"],["Find","Match the sender to a client and agreement"],["Check","Read garments, sizes and branding"],["Draft","Draft the order or the reply"],["Approval","A person says yes before anything is written or sent","gate"],["Update","File it against the client"]],
   runs:[["Today 08:12","9s","ok","SO-5512 drafted","€0.01"],["Today 07:48","6s","ok","1 filed","€0.01"],["Yesterday 16:31","7s","ok","1 filed","€0.01"]]},
  {id:"o4", name:"Capacity check", kind:"routine", owner:"Operations Coordinator", ownerKind:"agent", initials:"OC",
   trigger:"Weekdays, 07:40", triggerKind:"schedule", next:"Tomorrow", last:"1 move proposed", status:"approval", rate:100, on:true,
   what:"Adds up the alteration and fitting hours booked for the next two weeks against the studio's 80 a week, and proposes moves that keep every client date.",
   why:"Overbooked weeks were found on the Monday they started.",
   saved:"5 hours a month",
   steps:[["Trigger","Every weekday at 07:40"],["Find","Hours booked for the next two weeks"],["Check","Against 80 hours and every client date"],["Draft","Propose the smallest move that fits"],["Approval","Charlie confirms any move","gate"]],
   runs:[["Today 07:40","14s","ok","1 move proposed","€0.01"],["Yesterday 07:40","12s","ok","within capacity","€0.01"],["Mon 07:40","13s","ok","within capacity","€0.01"]]},
  {id:"o5", name:"Morning brief", kind:"routine", owner:"Executive Intelligence", ownerKind:"agent", initials:"EI",
   trigger:"Weekdays, 07:00", triggerKind:"schedule", next:"Tomorrow", last:"Delivered 07:02", status:"healthy", rate:100, on:true,
   what:"Reads the whole business overnight and tells Charlie the few things that need him.",
   why:"The day used to start with six screens and the shared inbox.",
   saved:"9 hours a month",
   steps:[["Trigger","Every weekday at 07:00"],["Find","Overnight changes across orders, studio, cash and approvals"],["Check","Drop anything already handled"],["Draft","Write the brief"],["Send","Post to Home and email"]],
   runs:[["Today 07:00","22s","ok","1 brief","€0.02"],["Yesterday 07:00","19s","ok","1 brief","€0.02"],["Mon 07:00","24s","ok","1 brief","€0.02"]]},
  {id:"o6", name:"Sample and batch check", kind:"routine", owner:"Production Coordinator", ownerKind:"agent", initials:"PC",
   trigger:"Daily, 16:00", triggerKind:"schedule", next:"16:00", last:"1 sample late", status:"healthy", rate:97, on:true,
   what:"Checks every open sample round and production batch against its dates, with Ave Tailoring Atelier in Guimarães and Szwalnia Wisła in Łódź.",
   why:"A late trim used to be found when the sample didn't arrive.",
   saved:"6 hours a month",
   steps:[["Trigger","Every day at 16:00"],["Find","Open samples and batches"],["Check","Trims, fabric and partner dates"],["Draft","Options for anything late"],["Send","Flag it to Tomás"]],
   runs:[["Yesterday 16:05","22s","ok","1 late","€0.02"],["Mon 16:00","19s","ok","all on plan","€0.02"],["Fri 16:00","21s","ok","all on plan","€0.02"]]},
  {id:"o7", name:"Zedonk stock read", kind:"automation", owner:"Uniform Management Agent", ownerKind:"agent", initials:"UM",
   trigger:"Hourly", triggerKind:"schedule", next:"On the hour", last:"1,240 lines read", status:"healthy", rate:100, on:true,
   what:"Reads the catalogue, stock and reservations from Zedonk and matches them to wearers. Simulated until Zedonk goes live in January 2027.",
   why:"Stock lived in three places, so a jacket on the shelf still got reordered.",
   saved:"10 hours a month",
   steps:[["Trigger","Every hour"],["Find","Changes since the last read"],["Check","Match variants to wearer entitlements"],["Update","Refresh stock on each record"]],
   runs:[["Today 09:00","6s","ok","1,240 lines","€0.01"],["Today 08:00","5s","ok","1,238 lines","€0.01"],["Today 07:00","5s","ok","1,238 lines","€0.01"]]},
  {id:"o8", name:"Sage nightly read", kind:"automation", owner:"Commercial Assistant", ownerKind:"agent", initials:"CA",
   trigger:"Nightly, 02:00", triggerKind:"schedule", next:"Tonight", last:"42 lines read", status:"healthy", rate:100, on:true,
   what:"Reads invoices, payments and credit notes from Sage and matches them to clients and orders. Sage stays the source of truth.",
   why:"Margins and debt were worked out from a spreadsheet a week late.",
   saved:"12 hours a month",
   steps:[["Trigger","Every night at 02:00"],["Find","New invoices, payments and credit notes"],["Check","Match each to a client and order"],["Update","Refresh balances on each client"]],
   runs:[["Today 02:00","11s","ok","42 lines","€0.01"],["Yesterday 02:00","9s","ok","31 lines","€0.01"],["Mon 02:00","10s","ok","36 lines","€0.01"]]},
  {id:"o9", name:"Swan sizing import", kind:"automation", owner:"Uniform Management Agent", ownerKind:"agent", initials:"UM",
   trigger:"New Swan sizing batch", triggerKind:"event", next:"Event-based", last:"24 wearers matched", status:"healthy", rate:100, on:true,
   what:"Takes each Swan size recommendation, attaches it to the wearer, and checks it against their role's entitlement and the stock on hand.",
   why:"Sizes were typed in from emailed reports, one wearer at a time.",
   saved:"7 hours a month",
   steps:[["Trigger","A Swan sizing batch arrives"],["Find","The wearer each size belongs to"],["Check","Entitlement and stock on hand"],["Update","Attach the sizes to each wearer"]],
   runs:[["Today 09:18","12s","ok","24 wearers","€0.01"],["Thu 14:02","8s","ok","9 wearers","€0.01"]]},
  {id:"o10", name:"Legacy sheet import check", kind:"task", owner:"Ciara Doyle", ownerKind:"person", initials:"CD",
   trigger:"Tuesdays, 10:00", triggerKind:"schedule", next:"Tue 10:00", last:"412 rows, 14 set aside", status:"approval", rate:97, on:true,
   what:"Checks each legacy order sheet row by row before anything goes into Zedonk, and sets aside the rows that need a person.",
   why:"Seven years of orders live in Excel, written seven different ways.",
   saved:"4 hours a month",
   steps:[["Trigger","Every Tuesday at 10:00"],["Find","Rows not yet checked"],["Check","Sizes, codes and artwork versions"],["Approval","Ciara confirms the set-aside rows","gate"]],
   runs:[["Tue 10:00","48s","ok","412 rows","€0.02"],["Tue 24 Nov 10:00","31s","ok","268 rows","€0.01"]]},
  {id:"o11", name:"Month-end pack", kind:"report", owner:"Commercial Assistant", ownerKind:"agent", initials:"CA",
   trigger:"1st, 07:00", triggerKind:"schedule", next:"1 Jan 07:00", last:"Delivered 1 Dec", status:"healthy", rate:95, on:true,
   what:"Assembles the month-end pack from Sage: aged debt, margin by client, cash position and the commentary.",
   why:"Month-end took three days of copying between spreadsheets.",
   saved:"16 hours a month",
   steps:[["Trigger","First of the month at 07:00"],["Find","Last month's ledger and margin by client"],["Check","Reconcile against the bank"],["Draft","Write the commentary"],["Send","Email the pack to Gráinne and Charlie"]],
   runs:[["1 Dec 07:00","3m 18s","ok","1 pack","€0.08"],["1 Nov 07:00","3m 26s","ok","1 pack","€0.08"]]}
];

const OPS_FILTERS = [
  ["all","All"], ["routine","Agent routines"], ["automation","Automations"],
  ["report","Scheduled reports"], ["task","Recurring tasks"], ["approval","Needs approval"]
];

const WORK_SECTIONS = [
  {id:"tasks", label:"Tasks", blurb:"Everything assigned to you or your team, in one permission-filtered list.",
   views:["All tasks","Due tasks","Review","Done"], filters:["Due date","Any status","Anyone","Any due date"]},
  {id:"canvas", label:"Canvas", blurb:"Pages, sheets, trackers and files in one place, filed by client and team.",
   views:[], filters:[]},
  {id:"signatures", label:"Signatures", blurb:"Send a PDF, place the fields, and watch it come back signed.",
   views:[], filters:[]},
  {id:"schedules", label:"Calendar", blurb:"Meetings, agent routines and time blocked for tasks, beside the list of what is next.",
   views:[], filters:[]}
];

const WORK_TASKS = [
  {id:"w1", title:"Process the Merriwell order SO-5512", status:"In progress", priority:"High", who:"CH",
   due:"Due today", late:false, client:"The Merriwell Hotel", day:"Today", mins:"15 mins", view:"Due tasks"},
  {id:"w2", title:"Decide on air freight for the Ashbourne piping", status:"In progress", priority:"High", who:"TK",
   due:"Due today", late:false, client:"Ashbourne Manor Hotel", day:"Today", mins:"20 mins", view:"Due tasks"},
  {id:"w3", title:"Answer the Corrig Bay delivery query", status:"In progress", priority:"Medium", who:"CD",
   due:"1d overdue", late:true, client:"Corrig Bay Hotel", day:"Today", mins:"20 mins", view:"Due tasks"},
  {id:"w4", title:"Review the Kilcarra margin", status:"Review", priority:"Medium", who:"CH",
   due:"Due Thu 12:00", late:false, client:"Kilcarra Golf Resort", day:"Thu", mins:"30 mins", view:"Review"},
  {id:"w5", title:"Rebalance next week's alteration hours", status:"Not started", priority:"Medium", who:"SB",
   due:"Friday", late:false, client:"Ballymount studio", day:"Fri", mins:"45 mins", view:"All tasks"},
  {id:"w6", title:"Confirm 14 set-aside Merriwell sheet rows", status:"Not started", priority:"Medium", who:"CD",
   due:"No due date", late:false, client:"The Merriwell Hotel", day:"Any day", mins:"Mins", view:"All tasks"},
  {id:"w7", title:"Pack the Ashbourne fitting kit", status:"Done", priority:"Medium", who:"RC",
   due:"Packed today", late:false, client:"Ashbourne Manor Hotel", day:"Today", mins:"1 hour", view:"Done", done:true}
];

const WORKFLOWS = [
  {name:"Order email to draft order", state:"live", trigger:"event · outlook.email.received",
   actions:[["zedonk.order.draft","write"],["notify.inbox","write"]], lastRun:"Today 08:12",
   result:"ok", resultKind:"ok", runSummary:"14 ok",
   runs:["ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok"]},
  {name:"Margin check under 38%", state:"live", trigger:"event · quote.created",
   actions:[["approvals.route","read"],["notify.inbox","write"]], lastRun:"Yesterday 16:20",
   result:"ok", resultKind:"ok", runSummary:"9 ok",
   runs:["idle","ok","idle","ok","ok","idle","ok","ok","idle","ok","ok","idle","ok","ok"]},
  {name:"New starter allocation", state:"live", trigger:"event · swan.wearer.sized",
   actions:[["stock.reserve","write"],["purchase.request.draft","write"]], lastRun:"Today 09:30",
   result:"ok", resultKind:"ok", runSummary:"11 ok",
   runs:["idle","ok","ok","idle","ok","ok","idle","ok","ok","ok","idle","ok","ok","ok"]},
  {name:"Sage invoice read", state:"live", trigger:"schedule · nightly 02:00",
   actions:[["sage.read","read"]], lastRun:"Today 02:00",
   result:"ok", resultKind:"ok", runSummary:"14 ok",
   runs:["ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok","ok"]}
];

const SCHEDULES = [
  {id:"s1", name:"Morning brief", cadence:"Every weekday · 07:00", next:"Tomorrow 07:00", owner:"Executive Intelligence", on:true, day:1},
  {id:"s2", name:"Overdue invoice reminders", cadence:"Daily · 09:00", next:"Tomorrow 09:00", owner:"Commercial Assistant", on:true, day:1},
  {id:"s3", name:"Capacity check", cadence:"Every weekday · 07:40", next:"Tomorrow 07:40", owner:"Operations Coordinator", on:true, day:0},
  {id:"s4", name:"Sample and batch check", cadence:"Daily · 16:00", next:"Today 16:00", owner:"Production Coordinator", on:true, day:2},
  {id:"s5", name:"Ashbourne rollout check", cadence:"Wednesdays · 09:00", next:"Wed 9 Dec 09:00", owner:"Ashbourne rollout", on:true, day:2},
  {id:"s6", name:"Shared inbox triage", cadence:"As emails arrive", next:"Event-based", owner:"Client Desk Agent", on:true, day:0},
  {id:"s7", name:"Zedonk stock read", cadence:"Hourly", next:"On the hour", owner:"Uniform Management Agent", on:true, day:0}
];

const WIDGET_DEFS = [["brief","Morning brief"],["inbox","Agents"],["work","My work"],["activity","Activity"],["kpi","Today's numbers"],["visits","Operations today"]];
const WORK_WIDGETS = [
  {id:"queue", label:"My queue", value:"7", hint:"assigned to you", icon:"work", queue:"mine"},
  {id:"late", label:"Running late", value:"1", hint:"past its due date", icon:"health", queue:"overdue"},
  {id:"unassigned", label:"Unassigned", value:"1", hint:"nobody owns it yet", icon:"teams", queue:"unassigned"},
  {id:"week", label:"Next 7 days", value:"4", hint:"due this week", icon:"visits", queue:"upcoming"}
];
const PERSONALITIES = ["Straight-talking","Warm","Formal","Dry"];
const ANSWER_STYLES = ["Short answers","Show the working","Ask before acting"];
/* Every context source and every registered tool the agent could be granted:
   the builder shows the whole catalogue, grouped, rather than a sample. */
const CONTEXT_DEFS = [
  ["Organisations","records","Clients, properties, agreements and payment behaviour"],
  ["People","records","Wearers, client contacts and the studio team"],
  ["Files","records","Tech packs, mood boards and agreements"],
  ["Tasks","work","Queues, owners, due dates"],
  ["Fittings","work","Fitting days, sizes and alterations"],
  ["Approvals","work","What is waiting on a decision"],
  ["Invoices","money","Read from Sage: issued, paid, past terms"],
  ["Quotes","money","Costed in Zedonk, with their margin"],
  ["Payments","money","Receipts and allocations"],
  ["Activity log","system","Every event, agent and human"],
  ["Modules","system","What this business has installed"],
  ["Insights","system","Saved metrics and trends"]
];
const CONTEXT_SOURCES = CONTEXT_DEFS.map(c => c[0]);
const SKILL_DEFS = [
  ["Search records","read"],["Summarise activity","read"],["Read invoices","read"],
  ["Read fittings","read"],["Check permissions","read"],
  ["Draft email","write"],["Create task","write"],["Update record","write"],
  ["Book a fitting","write"],["Raise approval","write"],
  ["Send email","external"],["Write to Zedonk","external"],["Raise a purchase order","external"],["Post to Slack","external"]
];
/* The two questions the agent asks back once it knows the job. */
const TRAIN_PHASES = [
  ["Reading the whole ontology", "3,960 records"],
  ["Learning how this business words things", "organisation → client"],
  ["Researching the uniform trade", "12 sources"],
  ["Writing its own system prompt", "1,240 tokens"]
];
const BRIEF_QUESTIONS = [
  {title:"What should it cover?", sub:"Pick as many as you like. We can refine it later.",
   options:[["Calendar","Meetings, fittings and what is coming up"],["Email","Unread and actionable inbox items"],
            ["Records","Clients and wearers that moved since yesterday"],["Money","Cash, overdue and anything at risk"],
            ["Something else","Tell me in the next message"]]},
  {title:"When should it land?", sub:"One is enough to start.",
   options:[["Every morning 07:30","Before the studio opens"],["Weekdays 08:00","Monday to Friday only"],
            ["Only when something changes","Event-driven, no noise"],["On demand","When you ask for it"]]}
];
/* The words under a name, keyed to the same state the face lights with. */
const STATE_LABELS = {working:"working", thinking:"thinking", waiting:"waiting on you",
  complete:"up to date", attention:"needs you", idle:"idle"};

/* Every agent is a ball with two eyes (components/AgentFace.tsx); this picks its eyes.
   The ids are the ones agents already store, from when they named an outline. */
const FACE_SHAPES = [
  ["crown-pebble","Steady eyes"],["executive-capsule","Round eyes"],["shield","Keen eyes"],
  ["glass-visor","Visor"],["control-cube","Square eyes"],["low-dome","Smiling eyes"],
  ["offset-pebble","Soft eyes"],["rim-capsule","Narrow eyes"],["wide-eyed","Wide eyes"],
  ["precision-brow","Lidded eyes"],["tall-unit","Small eyes"],["soft-asymmetric","One eye"]
];
/* Agent colours. Each pair is [deep, name, shell]: the shell is the bright body
   every theme shows, the deep tone draws the eyes. The first value is the id an
   agent stores. The badge on the shoulder keeps the state, cut out from the body. */
const FACE_TINTS = [
  ["#191c1f","Lemon","#ffd35c"],["#1b2430","Sky","#5eaefc"],["#241b2e","Violet","#a98bff"],
  ["#2a2118","Tangerine","#ff9f5a"],["#16241f","Mint","#4fdaa0"],["#2b1b1e","Coral","#ff7b8f"],
  ["#10282a","Teal","#38cfd0"],["#1f2a10","Lime","#b5e655"]
];

/* ---- ontology graph: generation, Dijkstra traversal, canvas render ---- */
const CLUSTERS = [
  ["Clients",   "#c8f04b", 0.00, 0.62, 46],
  ["Wearers",   "#6ad0f0", 0.90, 0.70, 52],
  ["Garments",  "#b06cf0", 1.75, 0.66, 58],
  ["Projects",  "#f0c04b", 2.55, 0.72, 44],
  ["Invoices",  "#f0567f", 3.35, 0.60, 38],
  ["Orders",    "#5fe0a8", 4.15, 0.70, 40],
  ["Fittings",  "#f0803a", 4.95, 0.64, 30],
  ["Approvals", "#5f7cf0", 5.65, 0.72, 34]
];

function mulberry(seed){
  return function(){
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* Hub-and-spoke clusters around a dense phyllotaxis core, in unit space
   (-1..1 on both axes) so the layout is resolution independent. */
const _hexCache = {};
function hexRGB(hex){
  if (_hexCache[hex]) return _hexCache[hex];
  const h = hex.replace("#", "");
  const v = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  _hexCache[hex] = v;
  return v;
}


function buildGraph(){
  const rnd = mulberry(20260902);
  const nodes = [], edges = [], adj = [];
  const add = (x, y, z, r, cluster, kind) => {
    nodes.push({x, y, z, r, cluster, kind}); adj.push([]); return nodes.length - 1;
  };
  const link = (a, b) => {
    const dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y, dz = nodes[a].z - nodes[b].z;
    const w = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.004;
    const id = edges.length;
    edges.push({a, b, w});
    adj[a].push([b, w, id]); adj[b].push([a, w, id]);
  };

  // the core is a filled sphere on a Fibonacci lattice, not a disc
  const CORE = 880, coreIds = [];
  for (let i = 0; i < CORE; i++){
    const t = (i + 0.5) / CORE;
    const phi = Math.acos(1 - 2 * t);
    const theta = i * 2.39996;
    const shell = 0.16 + 0.28 * Math.pow(rnd(), 0.5);
    const grade = rnd();
    coreIds.push(add(
      Math.sin(phi) * Math.cos(theta) * shell * 1.04,
      Math.cos(phi) * shell * 0.96,
      Math.sin(phi) * Math.sin(theta) * shell,
      grade < 0.06 ? 3.4 + rnd() * 1.4 : grade < 0.3 ? 2.1 + rnd() * 0.7 : 1.0 + rnd() * 0.8, 0, "core"));
  }
  // lattice neighbours plus a mesh of chords, so the sphere reads as a volume
  for (let i = 1; i < coreIds.length; i++){
    link(coreIds[i], coreIds[i - 1]);
    if (i >= 13) link(coreIds[i], coreIds[i - 13]);
    if (i >= 21 && i % 2 === 0) link(coreIds[i], coreIds[i - 21]);
    if (i >= 34 && i % 3 === 0) link(coreIds[i], coreIds[i - 34]);
    if (i >= 55 && i % 4 === 0) link(coreIds[i], coreIds[i - 55]);
    if (i >= 89 && i % 5 === 0) link(coreIds[i], coreIds[i - 89]);
    if (i % 6 === 0) link(coreIds[i], coreIds[Math.floor(rnd() * coreIds.length)]);
  }

  // a mid shell between the nucleus and the lobes: the layer that makes it
  // read as a network rather than a ball with satellites
  const MID = 560, midIds = [];
  for (let i = 0; i < MID; i++){
    const t = (i + 0.5) / MID;
    const phi = Math.acos(1 - 2 * t), theta = i * 2.39996 + 0.7;
    const d = 0.52 + 0.16 * Math.pow(rnd(), 0.6);
    const g2 = rnd();
    midIds.push(add(
      Math.sin(phi) * Math.cos(theta) * d * 1.02,
      Math.cos(phi) * d * 0.96,
      Math.sin(phi) * Math.sin(theta) * d,
      g2 < 0.05 ? 2.6 + rnd() * 1.0 : g2 < 0.3 ? 1.6 + rnd() * 0.6 : 0.8 + rnd() * 0.7, 0, "core"));
  }
  for (let i = 0; i < midIds.length; i++){
    if (i >= 1) link(midIds[i], midIds[i - 1]);
    if (i >= 17) link(midIds[i], midIds[i - 17]);
    if (i >= 29 && i % 2 === 0) link(midIds[i], midIds[i - 29]);
    // radial spokes tying the shell to the nucleus
    if (i % 2 === 0) link(midIds[i], coreIds[Math.floor(rnd() * coreIds.length)]);
    if (i % 9 === 0) link(midIds[i], coreIds[Math.floor(rnd() * coreIds.length)]);
  }

  // clusters ride a sphere: each hub gets its own latitude as well as longitude
  const hubs = [], clusterLeaves = [];
  const onSphere = (lon, lat, d0) => { const d = d0 * 1.22;
    return [Math.cos(lat) * Math.cos(lon) * d * 1.02, Math.sin(lat) * d * 0.96, Math.cos(lat) * Math.sin(lon) * d]; };
  CLUSTERS.forEach((c, ci) => {
    const [, , ang, dist, leaves] = c;
    const lat = (ci % 2 ? 1 : -1) * (0.26 + rnd() * 0.5);
    const wob = 1.06 + rnd() * 0.16;
    const hp = onSphere(ang, lat, dist * wob);
    const hub = add(hp[0], hp[1], hp[2], 5.4, ci, "hub");
    hubs.push(hub);
    const mine = [];
    clusterLeaves.push(mine);
    for (let k = 0; k < 3; k++) link(hub, coreIds[Math.floor(rnd() * coreIds.length)]);
    for (let k = 0; k < 5; k++) link(hub, midIds[Math.floor(rnd() * midIds.length)]);

    const subs = 5 + Math.floor(rnd() * 4);
    const subIds = [];
    for (let s = 0; s < subs; s++){
      const sa = ang + (rnd() - 0.5) * 0.52, sl = lat + (rnd() - 0.5) * 0.3;
      const sd = dist + 0.08 + rnd() * 0.18;
      const sp = onSphere(sa, sl, sd);
      const sub = add(sp[0], sp[1], sp[2], 3.2, ci, "sub");
      subIds.push(sub);
      link(sub, hub);
      if (s > 0 && rnd() < 0.7) link(sub, subIds[s - 1]);
      const fan = Math.floor((leaves * 7.4) / subs);
      const spread = 0.17 + rnd() * 0.2;
      let prev = -1;
      for (let l = 0; l < fan; l++){
        const la = sa + (rnd() - 0.5) * spread * 2 + (rnd() - 0.5) * 0.06;
        const ll = sl + (rnd() - 0.5) * spread * 1.1;
        const ld = sd + 0.03 + Math.pow(rnd(), 0.8) * 0.17;
        const lp = onSphere(la, ll, ld);
        const lg = rnd();
        const leaf = add(lp[0], lp[1], lp[2],
          lg < 0.08 ? 2.8 + rnd() * 1.2 : lg < 0.34 ? 1.8 + rnd() * 0.6 : 1.0 + rnd() * 0.7, ci, "leaf");
        link(leaf, sub);
        mine.push(leaf);
        if (rnd() < 0.14) link(leaf, hub);
        if (prev >= 0 && rnd() < 0.34) link(leaf, prev);
        if (rnd() < 0.16) link(leaf, midIds[Math.floor(rnd() * midIds.length)]);
        prev = leaf;
      }
    }
  });
  // far satellites hanging off the outer leaves
  CLUSTERS.forEach((c, ci) => {
    const [, , ang, dist] = c;
    for (let s = 0; s < 7; s++){
      const sa = ang + (rnd() - 0.5) * 1.5, sl = (rnd() - 0.5) * 1.3;
      const sd = dist + 0.42 + rnd() * 0.22;
      const ap = onSphere(sa, sl, sd);
      const anchor = add(ap[0], ap[1], ap[2], 2.4, ci, "sub");
      link(anchor, hubs[ci]);
      const n = 14 + Math.floor(rnd() * 18);
      for (let l = 0; l < n; l++){
        const la = sa + (rnd() - 0.5) * 0.9, ll = sl + (rnd() - 0.5) * 0.7;
        const ld = sd + 0.02 + Math.pow(rnd(), 0.8) * 0.18;
        const p = onSphere(la, ll, ld);
        const leaf = add(p[0], p[1], p[2], 0.8 + rnd() * 0.9, ci, "leaf");
        link(leaf, anchor);
        clusterLeaves[ci].push(leaf);
      }
    }
  });

  // two hub rings and long chords across the sphere
  hubs.forEach((h, i) => {
    link(h, hubs[(i + 1) % hubs.length]);
    link(h, hubs[(i + 2) % hubs.length]);
    if (i % 3 === 0) link(h, hubs[(i + 4) % hubs.length]);
  });
  // neighbouring clusters share records, so their leaves cross-link
  for (let ci = 0; ci < clusterLeaves.length; ci++){
    const a = clusterLeaves[ci], b = clusterLeaves[(ci + 1) % clusterLeaves.length];
    const n = 26 + Math.floor(rnd() * 16);
    for (let k = 0; k < n; k++){
      link(a[Math.floor(rnd() * a.length)], b[Math.floor(rnd() * b.length)]);
    }
    // and a good number reach right across to the far side
    for (let k = 0; k < 12; k++){
      const far = clusterLeaves[(ci + 3) % clusterLeaves.length];
      link(a[Math.floor(rnd() * a.length)], far[Math.floor(rnd() * far.length)]);
    }
    for (let k = 0; k < 8; k++){
      const far = clusterLeaves[(ci + 4) % clusterLeaves.length];
      link(a[Math.floor(rnd() * a.length)], far[Math.floor(rnd() * far.length)]);
    }
  }

  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const n of nodes){
    if (n.x < minX) minX = n.x; if (n.x > maxX) maxX = n.x;
    if (n.y < minY) minY = n.y; if (n.y > maxY) maxY = n.y;
    if (n.z < minZ) minZ = n.z; if (n.z > maxZ) maxZ = n.z;
  }
  const bounds = {minX, maxX, minY, maxY, cx:(minX + maxX) / 2, cy:(minY + maxY) / 2,
    cz:(minZ + maxZ) / 2, w:maxX - minX, h:maxY - minY, d:maxZ - minZ,
    radius: Math.max(maxX - minX, maxY - minY, maxZ - minZ) / 2,
    reach: nodes.reduce((m, n) => Math.max(m, Math.sqrt(n.x * n.x + n.y * n.y + n.z * n.z)), 0)};
  return {nodes, edges, adj, hubs, coreIds, bounds};
}

export {
  INK,
  BODY,
  DIM,
  FAINT,
  LIME,
  GREEN,
  AMBER,
  RED,
  NEUTRAL,
  MONO,
  ICONS,
  REC_SECTIONS,
  CONTACTS,
  FILE_TREE,
  ONTO_NODES,
  ONTO_EDGES,
  REC_TEMPLATES,
  REC_TEMPLATE_CATS,
  PEOPLE,
  ROLE_LEVELS,
  PERM_KEYS,
  GRANT_DEFS,
  ROLE_SCOPES,
  DEFAULT_PERMS,
  INTEGRATIONS,
  BG_DEFS,
  THEMES,
  ADMIN_ICONS,
  ADMIN_CARDS,
  ADMIN_GROUPS,
  ADMIN_CHOICES,
  SRC_TINT,
  SRC_ABBR,
  DATA_EVENTS,
  PEOPLE_EVENTS,
  AI_EVENTS,
  STREAM_DEFS,
  NAV,
  OWNER,
  NOTIFY,
  TEAM_TODAY,
  GEO,
  ITEMS,
  ORDER,
  ANSWERS,
  synthesizeCustomArea,
  pickAnswer,
  ORGS,
  TEAMS,
  LOCATIONS,
  AGENT_DEFS,
  KPI_DEFS,
  ASPECT_DEFS,
  ASPECT_ACTIVITY,
  FILTER_GROUPS,
  DASHBOARD_IDEAS,
  OPS_DEFS,
  OPS_FILTERS,
  WORK_SECTIONS,
  WORK_TASKS,
  WORKFLOWS,
  SCHEDULES,
  WIDGET_DEFS,
  WORK_WIDGETS,
  PERSONALITIES,
  ANSWER_STYLES,
  CONTEXT_DEFS,
  CONTEXT_SOURCES,
  SKILL_DEFS,
  TRAIN_PHASES,
  BRIEF_QUESTIONS,
  STATE_LABELS,
  FACE_SHAPES,
  FACE_TINTS,
  CLUSTERS,
  mulberry,
  _hexCache,
  hexRGB,
  buildGraph
};
