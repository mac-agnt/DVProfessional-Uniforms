/* Seed data for Work › Canvas (pages, sheets, trackers, pipelines and files).
   Re-skin per client like data.js: names, folders, people and contents.
   DVProfessional Uniforms. Every client, order and figure here is demonstration data. */

/* People who own or edit things. "me" is whoever is signed in. */
export const CANVAS_PEOPLE = {
  me:       {name:"Charlie Hanrahan", short:"Me", initials:"CH", tint:"var(--accent)"},
  deborah:  {name:"Deborah Veale", short:"Deborah Veale", initials:"DV", tint:"#c8b4f0"},
  laya:     {name:"Laya", short:"Laya", initials:"LA", tint:"#a8e0c0"},
  oscar:    {name:"Oscar", short:"Oscar", initials:"OS", tint:"#f0c48a"},
  sinead:   {name:"Sinéad Brennan", short:"Sinéad Brennan", initials:"SB", tint:"#9fd6f0"},
  tomas:    {name:"Tomás Kiely", short:"Tomás Kiely", initials:"TK", tint:"#e6c78a"},
  ciara:    {name:"Ciara Doyle", short:"Ciara Doyle", initials:"CD", tint:"#e2a08c"},
  ruth:     {name:"Ruth Carroll", short:"Ruth Carroll", initials:"RC", tint:"#9fb4ff"},
  marek:    {name:"Marek Nowak", short:"Marek Nowak", initials:"MN", tint:"#a8e0c0"},
  paul:     {name:"Paul Whelan", short:"Paul Whelan", initials:"PW", tint:"#9fd6f0"},
  grainne:  {name:"Gráinne Moran", short:"Gráinne Moran", initials:"GM", tint:"#f0c48a"},
  uploaded: {name:"Uploaded", short:"Uploaded", initials:"", tint:""},
  signed:   {name:"Signatures", short:"Signatures", initials:"", tint:""}
};

export const CANVAS_FOLDERS = [
  {id:"clients", name:"Clients", parent:null},
  {id:"ashbourne", name:"Ashbourne Manor Hotel", parent:"clients"},
  {id:"merriwell", name:"The Merriwell Hotel", parent:"clients"},
  {id:"loughmere", name:"Loughmere House", parent:"clients"},
  {id:"kilcarra", name:"Kilcarra Golf Resort", parent:"clients"},
  {id:"os", name:"Company OS", parent:null},
  {id:"sales", name:"Sales", parent:"os"},
  {id:"accounts", name:"Accounts and finance", parent:"os"},
  {id:"hr", name:"People and HR", parent:"os"},
  {id:"studio", name:"Studio", parent:null},
  {id:"samples", name:"Samples and patterns", parent:"studio"},
  {id:"alterations", name:"Dublin alterations", parent:"studio"},
  {id:"production", name:"Production", parent:null},
  {id:"proposals", name:"Proposals", parent:null},
  {id:"signed", name:"Signed documents", parent:null},
  {id:"templates", name:"Templates", parent:null}
];

/* kind: page | sheet | tracker | pipeline | pdf | image | file
   access: me (only me) | people (n people) | company | public (link) | records
   ago: minutes since the last activity. live: who has it open right now. */
export const CANVAS_DOCS = [
  {id:"d-merriwell-plan", title:"The Merriwell account plan 2027", kind:"page", folder:"merriwell", owner:"ciara", access:"people", people:3, ago:52, shared:true, live:["ciara"]},
  {id:"d-ash-rollout", title:"Ashbourne Manor rollout", kind:"tracker", folder:"ashbourne", owner:"laya", access:"people", people:5, ago:130, shared:true, live:["laya","sinead"]},
  {id:"d-kilcarra-margin", title:"Kilcarra margin options", kind:"page", folder:"kilcarra", owner:"me", access:"me", ago:240},
  {id:"d-pipeline", title:"Merriwell replenishment", kind:"pipeline", folder:"merriwell", owner:"ciara", access:"company", ago:60 * 20, starred:true},
  {id:"d-monthend", title:"Month-end close checklist", kind:"tracker", folder:"accounts", owner:"grainne", access:"company", ago:60 * 26, shared:true, starred:true},
  {id:"d-prop-kilcarra", title:"Kilcarra Golf Resort uniform proposal", kind:"page", folder:"proposals", owner:"oscar", access:"people", people:2, ago:60 * 30, shared:true},
  {id:"d-quote", title:"Quote calculator", kind:"sheet", folder:"sales", owner:"me", access:"company", ago:60 * 72, starred:true, live:["oscar"]},
  {id:"d-capacity", title:"Dublin alterations capacity", kind:"sheet", folder:"alterations", owner:"sinead", access:"company", ago:60 * 24 * 2, shared:true},
  {id:"d-ash-samples", title:"Ashbourne jacket sample rounds", kind:"page", folder:"samples", owner:"deborah", access:"company", ago:60 * 24 * 3, shared:true},
  {id:"d-playbook", title:"Shared inbox playbook", kind:"page", folder:"sales", owner:"ciara", access:"company", ago:60 * 24 * 5, shared:true},
  {id:"d-partners", title:"Partner spend 2026", kind:"sheet", folder:"production", owner:"tomas", access:"people", people:2, ago:60 * 24 * 6, shared:true},
  {id:"f-swan-ash", title:"Swan sizing export, Ashbourne Manor.csv", kind:"file", folder:"ashbourne", owner:"uploaded", access:"records", ago:60 * 24 * 6, size:"38 KB", pages:1,
   body:["Exported from Swan for PRJ-1041. One row per wearer: name, role, department, garment, recommended size and fit notes.",
     "52 of the 60 staff across reception, concierge, restaurant and bar are measured, each with a jacket, trouser and shirt size from the Ashbourne Heritage size set. Ruth is sending the last 8 invites.",
     "Rows marked for a fitting are the ones Ruth will see in person on the two fitting days at the hotel, 30 fittings a day."]},
  {id:"f-wexley-waistcoat", title:"The Wexley bar waistcoat, design for approval.pdf", kind:"pdf", folder:"proposals", owner:"deborah", access:"public", ago:60 * 24 * 7, size:"2.1 MB", pages:4,
   body:["A new waistcoat for the 18 bar staff at The Wexley Hotel, Dublin 4, prepared for Rory Tierney, Director of Food and Beverage.",
     "Option B: bottle green moleskin with brass buttons, a straight hem and a satin back. Option A, with horn buttons and a notched hem, is set aside.",
     "Option B is with the hotel for approval. Once it is signed off, the 18 waistcoats are made in the Dublin studio."]},
  {id:"d-prices", title:"Catalogue prices 2026", kind:"sheet", folder:"sales", owner:"me", access:"public", ago:60 * 24 * 8},
  {id:"d-onboarding", title:"Studio onboarding", kind:"page", folder:"hr", owner:"sinead", access:"company", ago:60 * 24 * 13, shared:true},
  {id:"f-merriwell-agr", title:"Merriwell pricing agreement AGR-MW-26.pdf", kind:"pdf", folder:"merriwell", owner:"uploaded", access:"records", ago:60 * 24 * 21, size:"412 KB", pages:6,
   body:["The agreement sets the prices The Merriwell Hotel orders at for 2026: the navy Larson tailored jacket at €139, navy Haven trousers at €58, white Orla shirts at €36 and the burgundy Finn waistcoat for the restaurant team at €70.",
     "The crest is €9 a garment, from artwork v3, approved in March 2025. Orders come by email to Charlie from Hannah Byrne, HR and Uniform Coordinator, and deliveries go to the staff entrance in Dublin 2, attention Hannah Byrne.",
     "Prices hold to 31 December 2026. Either side can review them with sixty days' notice."]},
  {id:"f-ash-brief", title:"Ashbourne Heritage collection brief.pdf", kind:"pdf", folder:"ashbourne", owner:"uploaded", access:"records", ago:60 * 24 * 19, size:"3.4 MB", pages:8,
   body:["The brief for Ashbourne Manor Hotel, Co. Meath, a restored Georgian house reopening as a five-star hotel in early summer 2027. Elaine Corcoran, Director of Rooms, owns it on the hotel side.",
     "Navy wool barathea with heather-blue piping and horn buttons. A bespoke jacket made in Guimarães, a customised trouser from Łódź with a heather side tape, and a ready-to-wear shirt with the Ashbourne monogram on the collar.",
     "60 wearers across reception, concierge, restaurant and bar, fitted on site over two days before opening."]},
  {id:"f-loughmere-roles", title:"Loughmere House role entitlements.pdf", kind:"pdf", folder:"loughmere", owner:"uploaded", access:"records", ago:60 * 24 * 40, size:"220 KB", pages:3,
   body:["What each role at Loughmere House, Roundwood, is issued. Front of House: 1 forest green jacket with the gold crest, 2 white shirts with a green tipped collar and 2 pairs of charcoal trousers.",
     "New starters are requested on the portal by Aisling Furlong, HR Manager, and approved by their department manager before anything is ordered. For Front of House that is Declan Moore, Front Office Manager."]},
  {id:"f-signed-atelier", title:"Ave Tailoring Atelier production agreement 2027 (signed).pdf", kind:"pdf", folder:"signed", owner:"signed", access:"records", ago:60 * 24 * 13, size:"318 KB", pages:3,
   body:["Production agreement between Ave Tailoring Atelier, Guimarães, and DVProfessional for jackets and coats in 2027. Signed by Rui Antunes and Charlie Hanrahan.",
     "Cut, make and trim prices hold to 30 June 2027. Each batch ships to the Dublin studio for inspection before it goes to the client."]},
  {id:"f-signed-corrig", title:"Corrig Bay Hotel uniform agreement 2027 (signed).pdf", kind:"pdf", folder:"signed", owner:"signed", access:"records", ago:60 * 24 * 16, size:"204 KB", pages:2,
   body:["Managed uniform agreement for the 38 wearers at Corrig Bay Hotel, Waterville, Co. Kerry, with seasonal replenishment at agreed prices. Signed by Fiona Keogh and Charlie Hanrahan."]},
  {id:"f-signed-ruth", title:"Ruth Carroll role change (signed).pdf", kind:"pdf", folder:"signed", owner:"signed", access:"records", ago:60 * 24 * 22, size:"96 KB", pages:2,
   body:["Change to Ruth Carroll's contract making her Lead Fitter for on-site fitting days from 1 December 2026. Signed by Ruth Carroll and Charlie Hanrahan."]},
  {id:"f-signed-loughmere", title:"Loughmere House portal terms (signed).pdf", kind:"pdf", folder:"signed", owner:"signed", access:"records", ago:60 * 24 * 29, size:"151 KB", pages:2,
   body:["Portal access and approval terms for Loughmere House, Co. Wicklow. Signed by Aisling Furlong and Charlie Hanrahan."]},
  {id:"d-tpl-proposal", title:"Proposal template", kind:"page", folder:"templates", owner:"me", access:"company", ago:60 * 24 * 34},
  {id:"d-tpl-survey", title:"Fitting day form", kind:"page", folder:"templates", owner:"ruth", access:"company", ago:60 * 24 * 41, shared:true},
  {id:"d-tpl-costing", title:"Garment costing sheet", kind:"sheet", folder:"templates", owner:"me", access:"company", ago:60 * 24 * 48},
  {id:"b-prices-26", title:"Catalogue prices 2025", kind:"sheet", folder:"sales", owner:"me", access:"company", ago:60 * 24 * 9, binned:true},
  {id:"b-xmas", title:"Christmas studio hours, draft", kind:"page", folder:"", owner:"sinead", access:"company", ago:60 * 24 * 3, binned:true, shared:true}
];

/* Page contents. Each block: [type, text, checked]. Types: h1 h2 h3 p bullet number todo quote callout divider */
export const CANVAS_PAGES = {
  "d-merriwell-plan": [
    ["callout","Agreement AGR-MW-26 holds the navy Larson tailored jacket at €139, Haven trousers at €58, Orla shirts at €36 and the crest at €9 a garment. Every reorder starts from it."],
    ["h2","Where the account stands"],
    ["p","The Merriwell is our steadiest managed-uniform account: 46 wearers on the register, a reorder every few weeks and nothing overdue. Most of it is Larson jackets and Haven trousers with the crest."],
    ["h2","Goals for 2027"],
    ["todo","Confirm SO-5512 with Hannah: three navy Larson jackets, UK 10, with crest artwork v3", false],
    ["todo","Set replenishment levels for each role", true],
    ["todo","Agree the 2027 prices before AGR-MW-26 runs out on 31 December", false],
    ["h2","Contacts"],
    ["bullet","Hannah Byrne, HR and Uniform Coordinator. Orders by email to Charlie and likes a confirmation the same day."],
    ["bullet","Deliveries go to the staff entrance, attention Hannah Byrne, not to reception."],
    ["quote","Keep the crest exactly as the last batch and we will keep ordering through you. Hannah, at the October review."]
  ],
  "d-kilcarra-margin": [
    ["callout","Kilcarra Golf Resort, Q-3324: €38,400 at 31.2% against a 38% threshold. It needs Charlie's decision before Oscar sends the revised proposal."],
    ["h2","Where the margin goes"],
    ["p","The customised Larson jackets carry most of the cost, at €148 each against €210. The 50 Finn waistcoats are customised too, at €90 a garment, and the resort crest adds an embroidery run in Dublin."],
    ["h2","Options"],
    ["todo","Hold the price and move the waistcoats to the Finn ready-to-wear base, which takes the margin to 38.6%", false],
    ["todo","Check the jacket costing in Zedonk against the last Larson run", true],
    ["todo","Agree the revised proposal with Oscar before it goes to Mark Delaney", false],
    ["p","If none of these closes the gap, it is a call on whether to send at this price. Oscar has Mark's email and the notes from the first meeting."]
  ],
  "d-prop-kilcarra": [
    ["h2","Scope"],
    ["p","The Kilcarra Links collection for Kilcarra Golf Resort, Co. Wexford: 80 wearers across the clubhouse, pro shop and restaurant. Prepared for Mark Delaney, Resort Operations Manager."],
    ["bullet","80 Larson jackets, customised in links green with the resort crest"],
    ["bullet","80 Haven trousers and 160 Orla stretch shirts, ready-to-wear"],
    ["bullet","50 Finn waistcoats for the restaurant team"],
    ["h2","Price"],
    ["p","€38,400 ex VAT, in two payments: 40% on sign-off and 60% on delivery."],
    ["h2","Timeline"],
    ["p","Ready-to-wear bases come from stock and the crest is embroidered in Dublin, so delivery is six weeks from sign-off."]
  ],
  "d-ash-samples": [
    ["callout","DV-ASH-JKT for Ashbourne Manor Hotel: navy wool barathea, 280 g, with heather-blue piping and horn buttons. Approving the jacket marks the Ashbourne Heritage design ready."],
    ["h2","v1"],
    ["p","First toile from Deborah's sketch, with a structured shoulder and a plain lapel. Elaine Corcoran asked for a softer shoulder and the heather accent on the lapel."],
    ["h2","v2, delayed"],
    ["p","Softer shoulder, with heather-blue piping on the lapel and cuffs. The mill has moved the silk-blend cord by 9 days, so v2 can't be finished and the client review slipped six days."],
    ["todo","Tomás to chase Ave Tailoring Atelier for the piping date", false],
    ["todo","Charlie to decide on PO-6121: air freight for €1,240 wins back 6 of the 9 days", false],
    ["todo","Tell Elaine the new review date", true],
    ["h2","v3"],
    ["p","The v2 shape, finished with heather cord from Ave Tailoring's own stock: the same colour, 2.5 mm against 3 mm. Elaine's GM wants to see it before the board meets on the 16th."],
    ["todo","Review v3 in the studio", false],
    ["todo","Send v3 photos to Elaine Corcoran", false]
  ],
  "d-playbook": [
    ["p","How orders@, hello@ and client emails to Charlie are handled. The Client Desk Agent sorts and drafts; a person sends."],
    ["h2","The order of things"],
    ["number","Every email is sorted by client and intent within minutes."],
    ["number","Orders become draft sales orders, matched to the catalogue and the client's agreement."],
    ["number","Ciara checks the draft. Nothing is written to Zedonk until the order is approved."],
    ["number","The reply goes out from Ciara the same day."],
    ["h2","What waits for Charlie"],
    ["p","Prices outside an agreement, margins under the floor and any purchase commitment."],
    ["divider"],
    ["p","Last reviewed by Ciara Doyle, November 2026."]
  ],
  "d-onboarding": [
    ["p","What a new studio team member needs in their first week, in the order they need it."],
    ["h2","Day one"],
    ["todo","Studio keys, the alarm code and a locker at Fashion City", false],
    ["todo","Logins for Zedonk and the shared calendar", false],
    ["todo","Shadow Sinéad on two alteration jobs", false],
    ["h2","By Friday"],
    ["todo","First alteration on your own, checked by Sinéad", false],
    ["todo","Sit in on a fitting day with Ruth", false]
  ],
  "d-tpl-proposal": [
    ["h2","Collection"],
    ["p","The look, the fabrics and who wears what."],
    ["h2","Delivery model"],
    ["p","Ready-to-wear, customised or bespoke, line by line."],
    ["h2","Price"],
    ["p","The price per garment, the order total ex VAT and the payment stages."],
    ["h2","Timeline"],
    ["p","Samples, production, fitting days and delivery."],
    ["h2","Terms"],
    ["p","Valid for 30 days. Prices hold once the sample is signed off."]
  ],
  "d-tpl-survey": [
    ["p","Fill this in at each fitting. Photos go in the client's folder."],
    ["h2","Wearer"],
    ["bullet","Name, role and department"],
    ["bullet","Swan recommendation for each garment"],
    ["h2","Fit"],
    ["bullet","Size tried and size confirmed"],
    ["bullet","Alterations needed, with measurements"],
    ["h2","Next step"],
    ["p","Issue now, alter in Dublin or reorder in another size."]
  ],
  "b-xmas": [
    ["p","The studio closes at 1pm on 23 Dec and reopens on 5 Jan. Urgent alterations go to Sinéad by 19 Dec."]
  ],
  "t-meeting": [
    ["p","Date, time and who was there."],
    ["h2","Decisions"],
    ["bullet",""],
    ["h2","Actions"],
    ["todo","", false]
  ]
};

/* Sheets. rows: first row first; strings starting with = are formulas.
   fmt: per-column number format (eur | pct). bold: 1-based rows drawn bold. */
export const CANVAS_SHEETS = {
  "d-quote": [
    {name:"Quote", widths:{A:230, E:200}, fmt:{C:"eur", D:"eur"}, bold:[1, 8],
     rows:[
       ["Item","Qty","Unit","Total","Notes"],
       ["Ashbourne Heritage jacket","60","145","=B2*C2","Bespoke, Ave Tailoring Atelier"],
       ["Ashbourne trouser","60","65","=B3*C3","Customised Haven, Szwalnia Wisła"],
       ["Ashbourne collar shirt","60","45","=B4*C4","Ready-to-wear Orla, monogram in Dublin"],
       [],
       ["Subtotal","","","=SUM(D2:D4)","Q-3318, ex VAT"],
       ["VAT 23%","","","=D6*0.23",""],
       ["Total","","","=D6+D7",""]
     ]},
    {name:"Margins", widths:{A:230}, fmt:{B:"eur", C:"eur", D:"pct"}, bold:[1, 6],
     rows:[
       ["Item","Cost","Sell","Margin"],
       ["Ashbourne Heritage jacket","84","145","=1-B2/C2"],
       ["Ashbourne trouser","36","65","=1-B3/C3"],
       ["Ashbourne collar shirt","25","45","=1-B4/C4"],
       [],
       ["Per wearer, all three","=SUM(B2:B4)","=SUM(C2:C4)","=1-B6/C6"]
     ]}
  ],
  "d-partners": [
    {name:"2026", widths:{A:190}, fmt:{C:"eur", D:"eur", E:"eur"}, bold:[1, 6],
     rows:[
       ["Partner","Garments","Making","Freight","Total"],
       ["Ave Tailoring Atelier","1240","96720","6180","=C2+D2"],
       ["Szwalnia Wisła","1860","59520","4310","=C3+D3"],
       ["Ready-to-wear shirts","2400","40800","2150","=C4+D4"],
       [],
       ["All partners","=SUM(B2:B4)","=SUM(C2:C4)","=SUM(D2:D4)","=SUM(E2:E4)"]
     ]}
  ],
  "d-capacity": [
    {name:"Next week", widths:{A:240, B:180, D:200}, bold:[1, 11], fmt:{},
     rows:[
       ["Work","Client","Hours","Date"],
       ["Ashbourne jacket v3 finishing","Ashbourne Manor Hotel","8","Fixed"],
       ["Ashbourne pre-fit alterations","Ashbourne Manor Hotel","34","Fixed"],
       ["Merriwell sleeve adjustments","The Merriwell Hotel","14","Fixed"],
       ["Wexley banqueting jackets","The Wexley Hotel","12","Can move, due in 3 weeks"],
       ["Corrig Bay hems","Corrig Bay Hotel","10","Fixed"],
       ["Wexley waistcoat make","The Wexley Hotel","14","Can move"],
       [],
       ["Committed","","=SUM(C2:C7)",""],
       ["Available","","80","Dublin alterations team"],
       ["Over by","","=C9-C10","Move the Wexley banqueting jackets"]
     ]},
    {name:"Partners", widths:{A:200, B:120, C:220}, bold:[1], fmt:{},
     rows:[
       ["Partner","City","Makes","Booked, 4 weeks","Capacity","Free"],
       ["Ave Tailoring Atelier","Guimarães","Jackets and coats","240","300","=E2-D2"],
       ["Szwalnia Wisła","Łódź","Trousers, skirts and waistcoats","310","400","=E3-D3"]
     ]}
  ],
  "d-prices": [
    {name:"2026", widths:{A:240}, fmt:{B:"eur", C:"eur", D:"pct"}, bold:[1],
     rows:[
       ["Item","Cost","List","Margin"],
       ["Larson tailored jacket","71","139","=1-B2/C2"],
       ["Haven tailored trouser","29","62","=1-B3/C3"],
       ["Orla stretch shirt","16","39","=1-B4/C4"],
       ["Finn waistcoat","33","74","=1-B5/C5"],
       ["Maeve shift dress","44","96","=1-B6/C6"],
       ["Kenmare doorman coat","230","420","=1-B7/C7"],
       ["Crest embroidery, per garment","3.2","9","=1-B8/C8"]
     ]}
  ],
  "d-tpl-costing": [
    {name:"Costing", widths:{A:210}, fmt:{B:"eur", D:"eur"}, bold:[1, 8],
     rows:[
       ["Line","Unit cost","Qty","Total"],
       ["Fabric","0","1","=B2*C2"],
       ["Trims and piping","0","1","=B3*C3"],
       ["Cut, make and trim","0","1","=B4*C4"],
       ["Embroidery","0","1","=B5*C5"],
       ["Freight","0","1","=B6*C6"],
       [],
       ["Garment total","","","=SUM(D2:D6)"]
     ]}
  ],
  "b-prices-26": [
    {name:"2025", widths:{A:220}, fmt:{B:"eur"}, bold:[1],
     rows:[["Item","List"],["Larson tailored jacket","134"],["Haven tailored trouser","60"]]}
  ]
};

/* Trackers and pipelines. who: a key of CANVAS_PEOPLE. value: euro, pipelines only. */
export const CANVAS_BOARDS = {
  "d-ash-rollout": {view:"board",
    columns:[{id:"todo", name:"Not started"},{id:"doing", name:"In progress"},{id:"done", name:"Done"}],
    cards:[
      {id:"c1", title:"Jacket sample v3 to Elaine before the board on the 16th", col:"doing", who:"deborah", due:"14 Dec", tag:"High"},
      {id:"c2", title:"Chase the heather piping with Ave Tailoring Atelier", col:"doing", who:"tomas", due:"Today", tag:"High"},
      {id:"c3", title:"Sign off Q-3318: €15,300 at 43.1%", col:"todo", who:"me", due:"Fri", tag:"High"},
      {id:"c4", title:"Size run in Swan: 52 of 60 measured", col:"doing", who:"ruth", due:"7 Dec", tag:"Medium"},
      {id:"c5", title:"Pattern digitisation and grading", col:"doing", who:"marek", due:"10 Dec", tag:"Medium"},
      {id:"c6", title:"Shirts and collar monograms, PB-120", col:"todo", who:"sinead", due:"Waiting on sizes", tag:"Low"},
      {id:"c7", title:"Trouser side tape sample approved", col:"done", who:"sinead", due:"Done", tag:"Medium"},
      {id:"c8", title:"Mood boards approved by the GM", col:"done", who:"deborah", due:"Done", tag:"Low"}
    ]},
  "d-monthend": {view:"table",
    columns:[{id:"todo", name:"Not started"},{id:"doing", name:"In progress"},{id:"done", name:"Done"}],
    cards:[
      {id:"m1", title:"Bank reconciliation, all accounts", col:"done", who:"grainne", due:"28 Nov", tag:"High"},
      {id:"m2", title:"Accruals for November", col:"doing", who:"grainne", due:"28 Nov", tag:"Medium"},
      {id:"m3", title:"Partner invoices matched to purchase orders", col:"doing", who:"tomas", due:"29 Nov", tag:"Medium"},
      {id:"m4", title:"Sage invoices matched to Zedonk orders", col:"todo", who:"grainne", due:"29 Nov", tag:"High"},
      {id:"m5", title:"Management pack to Charlie", col:"todo", who:"grainne", due:"2 Dec", tag:"Medium"}
    ]},
  "d-pipeline": {view:"board",
    columns:[{id:"new", name:"Suggested"},{id:"quoted", name:"Quoted"},{id:"talks", name:"Confirming"},{id:"won", name:"Ordered"}],
    cards:[
      {id:"p1", title:"Haven trousers, spring top-up, 30", col:"new", who:"ciara", due:"Suggested Mon", value:1740},
      {id:"p2", title:"Larson jackets for the concierge team, 4", col:"new", who:"ciara", due:"Waiting on sizes", value:592},
      {id:"p3", title:"Orla shirts with the crest, 24", col:"quoted", who:"ciara", due:"Quote sent 25 Nov", value:1080},
      {id:"p4", title:"Burgundy Finn waistcoats for the restaurant, 8", col:"quoted", who:"ciara", due:"Quote sent 27 Nov", value:560},
      {id:"p5", title:"SO-5512: navy Larson jackets, UK 10, 3", col:"talks", who:"me", due:"Waiting on your yes", value:444},
      {id:"p6", title:"October reorder, 6 jackets and 8 shirts", col:"won", who:"ciara", due:"Delivered 6 Nov", value:1248}
    ]}
};

/* The template gallery. from: a seeded doc whose contents the template copies. */
export const CANVAS_TEMPLATES = [
  {id:"t-page", kind:"page", title:"Blank page", sub:"Write anything. Type / for blocks", blank:true},
  {id:"t-sheet", kind:"sheet", title:"Blank sheet", sub:"Formulas, totals, tabs", blank:true},
  {id:"t-tracker", kind:"tracker", title:"Blank tracker", sub:"Table and board views", blank:true},
  {id:"t-pipeline", kind:"pipeline", title:"Blank pipeline", sub:"Stages you drag cards through", blank:true},
  {id:"t-meeting", kind:"page", title:"Meeting notes", sub:"Who was there, decisions, actions", from:"t-meeting"},
  {id:"t-proposal", kind:"page", title:"Client proposal", sub:"Collection, delivery model, price, timeline", from:"d-tpl-proposal"},
  {id:"t-survey", kind:"page", title:"Fitting day form", sub:"Wearer, fit and next step", from:"d-tpl-survey"},
  {id:"t-costing", kind:"sheet", title:"Garment costing", sub:"Fabric, making and a garment total", from:"d-tpl-costing"},
  {id:"t-stock", kind:"sheet", title:"Capacity plan", sub:"Hours committed against hours available", from:"d-capacity"},
  {id:"t-checklist", kind:"tracker", title:"Month-end checklist", sub:"Owners, due dates, status", from:"d-monthend"},
  {id:"t-sales", kind:"pipeline", title:"Replenishment pipeline", sub:"Suggested to ordered, with values", from:"d-pipeline"},
  {id:"t-onboard", kind:"page", title:"Staff onboarding", sub:"The first week, step by step", from:"d-onboarding"}
];
