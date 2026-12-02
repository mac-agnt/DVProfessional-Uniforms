/* Signatures (Work › Signatures): seed data for the e-sign tab.
   Re-skin per client like data.js: people, documents and wording all live here.
   Times are minutes before the page loads, so the demo always reads as recent. */

const D = 1440, H = 60;

/* Who is signed in. Envelopes with this email show "Your turn to sign". */
export const SIGN_ME = { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie" };

/* One colour per signer, in the order they are added. Muted enough to read on dark and light. */
export const SIGN_COLORS = ["#5b8def", "#d98a3a", "#a07ad6", "#2fa39a"];

/* Shown in the audit trail next to each signer's IP. */
export const SIGN_WHERE = "Dublin, IE";

/* Closing clauses every seeded document shares. */
export const SIGN_COMMON_CLAUSES = [
  ["Notices", "Notices under this agreement are given in writing to the addresses above, or by email to the named contacts, and take effect on the next working day."],
  ["Entire agreement", "This document is the whole agreement between the parties on its subject. It replaces any earlier understanding, written or spoken."],
  ["Governing law", "This agreement is governed by the laws of Ireland. The parties submit to the jurisdiction of the Irish courts."]
];

/* Documents render as real pages. `sides` label the two signature columns; `org`/`addr` set the letterhead.
   Our own side always names DVProfessional, so new signers with a dvprofessional.ie address land in our column. */
export const SIGN_DOCS = {
  "supply": {
    title: "Uniform Supply Agreement, Ashbourne Heritage", ref: "DV-SA-PRJ-1041",
    intro: "This agreement is made between DVProfessional Uniforms of Fashion City, Ballymount, Dublin 24 (“DVProfessional”) and Ashbourne Manor Hotel, Co. Meath (“the Client”). It covers the design, manufacture and fitting of the Ashbourne Heritage collection under proposal Q-3318.",
    sides: ["For DVProfessional Uniforms", "For Ashbourne Manor Hotel"],
    clauses: [
      ["Collection", "The Ashbourne Heritage collection in navy wool barathea with heather-blue piping: 60 bespoke jackets, 60 customised trousers and 60 ready-to-wear shirts with an embroidered collar."],
      ["Price", "€15,300 plus VAT: jackets at €145, trousers at €65 and shirts at €45 each. Prices hold for the quantities above."],
      ["Samples and approval", "DVProfessional provides a jacket sample for the Client's approval. Production starts once the sample, the confirmed quantities and this agreement are all signed off."],
      ["Fitting", "Two fitting days at the hotel for up to 60 wearers, with sizes taken in Swan before the first day. Alterations found at fitting are included."],
      ["Delivery", "Garments are delivered to the hotel, bagged and labelled by wearer, ahead of the hotel's opening in early summer 2027."]
    ]
  },
  "renewal": {
    title: "Uniform Management Agreement 2027", ref: "AGR-MW-27",
    intro: "This agreement renews the uniform management service between DVProfessional Uniforms (“DVProfessional”) and The Merriwell Hotel, Dublin 2 (“the Hotel”) for 2027. It replaces agreement AGR-MW-26 from 1 January 2027.",
    sides: ["For DVProfessional Uniforms", "For The Merriwell Hotel"],
    clauses: [
      ["Service", "DVProfessional manages uniforms for the Hotel's wearers: sizing, issue, replacement and alterations, with a live register of every wearer and their garments."],
      ["Pricing", "The Larson tailored jacket in navy is €139 and approved crest embroidery is €9 a garment. Other catalogue prices are set out in Schedule 1 and hold for 2027."],
      ["Ordering", "Requests come through the Merriwell portal or by email to orders@. Stock items ship within five working days and embroidered items within ten."],
      ["Entitlements", "Each role's entitlement is set out in Schedule 2. Requests above entitlement need approval from the Hotel's HR and Uniform Coordinator."],
      ["Invoicing", "Orders are invoiced monthly and fall due thirty days from the invoice date."]
    ]
  },
  "production": {
    title: "Production Terms 2027", ref: "ATA-PT-2027-08", org: "AVE TAILORING ATELIER", addr: "Guimarães, Portugal",
    intro: "These terms are agreed between Ave Tailoring Atelier of Guimarães, Portugal (“the Atelier”) and DVProfessional Uniforms of Fashion City, Ballymount, Dublin 24 (“DVProfessional”) for jackets and coats made to DVProfessional's patterns.",
    sides: ["For Ave Tailoring Atelier", "For DVProfessional Uniforms"],
    clauses: [
      ["Scope", "Tailored jackets and coats cut and made to DVProfessional's graded patterns and specifications, in cloth and trims supplied or approved by DVProfessional."],
      ["Production slots", "The Atelier holds production slots against each batch. A batch is confirmed when DVProfessional sends the approved sample and signed-off quantities."],
      ["Lead times", "Six weeks from a confirmed batch to dispatch, or four weeks where the cloth and trims are already at the Atelier."],
      ["Quality", "Every garment is checked against the approved sample. Faults reported within thirty days of delivery are remade at the Atelier's cost."],
      ["Shipping", "Finished garments ship to Fashion City, Ballymount, bagged and labelled by batch, wearer and size."]
    ]
  },
  "wisla": {
    title: "Production Terms 2027", ref: "SW-PT-2027-03", org: "SZWALNIA WISŁA", addr: "Łódź, Poland",
    intro: "These terms are agreed between Szwalnia Wisła of Łódź, Poland (“the Workshop”) and DVProfessional Uniforms of Fashion City, Ballymount, Dublin 24 (“DVProfessional”) for trousers, skirts and waistcoats made to DVProfessional's patterns.",
    sides: ["For Szwalnia Wisła", "For DVProfessional Uniforms"],
    clauses: [
      ["Scope", "Trousers, skirts and waistcoats cut and made to DVProfessional's graded patterns, including customised versions of catalogue styles."],
      ["Production slots", "The Workshop holds production slots against each batch and confirms the dispatch date within two working days of a confirmed order."],
      ["Lead times", "Five weeks from a confirmed batch to dispatch. Samples are made within ten working days."],
      ["Quality", "Every garment is checked against the approved sample. Faults reported within thirty days of delivery are remade at the Workshop's cost."],
      ["Shipping", "Finished garments ship to Fashion City, Ballymount, bagged and labelled by batch and size."]
    ]
  },
  "dpa": {
    title: "Data Processing Addendum, Uniform Portal", ref: "DV-DPA-2026-LGH",
    intro: "This addendum is made between Loughmere House, Co. Wicklow (“the Controller”) and DVProfessional Uniforms (“the Processor”). It covers the staff data the Controller adds to the DVProfessional uniform portal.",
    sides: ["For DVProfessional Uniforms", "For Loughmere House"],
    clauses: [
      ["Data", "Staff names, roles, start dates, sizes and garment allocations. No other personal data is collected."],
      ["Purpose", "The Processor uses the data only to size, issue and replace uniforms for the Controller's staff, and only on the Controller's instructions."],
      ["Sizing", "Size recommendations come from Swan. Measurements are kept only while the wearer is on the register."],
      ["Security", "Data is held in the EU and encrypted at rest and in transit. Access is limited to staff who need it for the service."],
      ["Leavers", "When a wearer leaves, their record is closed and their personal data is deleted within ninety days."]
    ]
  },
  "proposal": {
    title: "Proposal Acceptance, Kilcarra Golf Resort", ref: "DV-KGR-01",
    intro: "Proposal from DVProfessional Uniforms to Kilcarra Golf Resort for clubhouse, pro shop and course team uniforms. Signing below accepts the proposal.",
    sides: ["For DVProfessional Uniforms", "Accepted for Kilcarra Golf Resort"],
    clauses: [
      ["Scope", "Customised clubhouse and pro shop uniforms from the DVProfessional range, with branded outerwear for the course team."],
      ["Price", "€38,400 plus VAT, held for thirty days from the date of the proposal."],
      ["Payment", "30% on acceptance. The balance is due thirty days after the final delivery."]
    ]
  },
  "replenish": {
    title: "Replenishment Terms, Corrig Bay Hotel", ref: "DV-RT-CBH-2026",
    intro: "These terms are agreed between DVProfessional Uniforms and Corrig Bay Hotel, Co. Kerry (“the Hotel”) for keeping the Hotel's uniform stock topped up.",
    sides: ["For DVProfessional Uniforms", "For Corrig Bay Hotel"],
    clauses: [
      ["Wearers", "The service covers the 38 wearers on the Hotel's register, and new starters as they are added."],
      ["Replenishment", "DVProfessional reviews stock against entitlements each quarter and proposes top-ups. Nothing ships until the Hotel confirms."],
      ["Delivery", "Confirmed top-ups are delivered by courier to the Hotel within five working days."],
      ["Invoicing", "Top-ups are invoiced on dispatch and fall due thirty days from the invoice date."]
    ]
  },
  "nda": {
    title: "Mutual Non-Disclosure Agreement", ref: "DV-NDA-2026-031",
    intro: "This agreement is made between DVProfessional Uniforms and Brennock Hall, Co. Kildare, ahead of design work on a uniform refresh for 120 wearers.",
    sides: ["For DVProfessional Uniforms", "For Brennock Hall"],
    clauses: [
      ["Confidential information", "Design concepts, sketches, pricing, floor plans and anything marked confidential that either party shares during the consultation."],
      ["Use", "Confidential information is used only to prepare the uniform proposal, and shared only with staff who need it for that purpose."],
      ["Duration", "These obligations last for two years from signing, whether or not the work goes ahead."]
    ]
  },
  "design": {
    title: "Design Approval, Bar Waistcoat", ref: "DV-DA-WEX-02",
    intro: "This approval confirms the design of the new bar waistcoat for The Wexley Hotel, Dublin 4, built on the Finn waistcoat (FIN-WST). Signing below approves the design for sampling.",
    sides: ["For DVProfessional Uniforms", "Approved for The Wexley Hotel"],
    clauses: [
      ["Design", "The Finn waistcoat cut with the changes shown on the attached drawing: lining, buttons and back adjuster as agreed with the bar team."],
      ["Sample", "One sample in two sizes, made by Szwalnia Wisła and fitted on two of the bar team before production."],
      ["Changes", "Changes asked for after this approval are re-quoted before they are made."]
    ]
  },
  "fitting": {
    title: "Fitting Day Booking, Ashbourne Manor", ref: "DV-FD-PRJ-1041",
    intro: "This booking confirms two fitting days at Ashbourne Manor Hotel, Co. Meath, for the Ashbourne Heritage collection.",
    sides: ["For DVProfessional Uniforms", "For Ashbourne Manor Hotel"],
    clauses: [
      ["Dates", "Two consecutive days agreed with the Client, about ten weeks ahead of delivery."],
      ["Room", "A private room near the staff quarters with a long mirror, a rail and a table, from 08:00 on each day."],
      ["Wearers", "Up to 60 wearers in 20-minute slots, on a rota the Client's HR team shares a week before."],
      ["Alterations", "Alterations are marked on the day and made in the Dublin studio before delivery."]
    ]
  }
};

/* What "From Canvas" offers. `doc` points at SIGN_DOCS. */
export const SIGN_CANVAS_PICKS = [
  { name: "Brennock Hall NDA.pdf", where: "Clients / Brennock Hall", meta: "2 pages", doc: "nda" },
  { name: "Wexley bar waistcoat design approval.pdf", where: "Clients / The Wexley Hotel", meta: "2 pages", doc: "design" },
  { name: "Ashbourne fitting day booking.pdf", where: "Projects / Ashbourne Manor", meta: "2 pages", doc: "fitting" },
  { name: "Corrig Bay replenishment terms.pdf", where: "Clients / Corrig Bay Hotel", meta: "2 pages", doc: "replenish" }
];

/* Envelopes in the Sent list, newest work first. `party` is the signature column (0 left, 1 right).
   env-merriwell is the hero: it signs itself about 20 seconds after you first open it (signatures/model.ts). */
export const SIGN_ENVELOPES = [
  { id: "env-merriwell", title: "Merriwell 2027 uniform management renewal", doc: "renewal", status: "waiting", sentAgo: 3 * D + 2 * H,
    message: "Hi Hannah, here is the 2027 renewal we went through last week. Prices hold and the crest stays at €9. Sign where marked and it runs from 1 January. Charlie",
    signers: [
      { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie", party: 0, me: true, state: "signed", signedAgo: 3 * D + 2 * H - 4 },
      { name: "Hannah Byrne", email: "hannah.byrne@merriwellhotel.ie", party: 1, state: "viewed", viewedAgo: D + 3 * H }
    ] },
  { id: "env-ashbourne", title: "Ashbourne Manor supply agreement", doc: "supply", status: "waiting", sentAgo: D + 5 * H,
    message: "Elaine, the Ashbourne Heritage supply agreement in line with proposal Q-3318. Once you sign, I'll countersign. Charlie",
    signers: [
      { name: "Elaine Corcoran", email: "elaine.corcoran@ashbournemanor.ie", party: 1, state: "signed", viewedAgo: D + 2 * H, signedAgo: 20 * H },
      { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie", party: 0, me: true, state: "waiting" }
    ] },
  { id: "env-kilcarra", title: "Kilcarra Golf Resort proposal acceptance", doc: "proposal", status: "draft", editedAgo: 2 * D + 4 * H, signers: [] },
  { id: "env-ave", title: "Ave Tailoring Atelier production terms 2027", doc: "production", status: "draft", editedAgo: 4 * D + 2 * H,
    message: "Rui, the 2027 production terms with the slot clause as we discussed. Tomás has the batch schedule. Charlie",
    signers: [
      { name: "Rui Andrade", email: "rui@avetailoring.pt", party: 0, state: "waiting" },
      { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie", party: 1, me: true, state: "waiting" }
    ] },
  { id: "env-loughmere", title: "Loughmere House portal data processing addendum", doc: "dpa", status: "signed", sentAgo: 12 * D,
    message: "Aisling, the data processing addendum for the uniform portal, so your managers can start adding new starters. Charlie",
    signers: [
      { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie", party: 0, me: true, state: "signed", signedAgo: 12 * D - 10 },
      { name: "Aisling Furlong", email: "aisling.furlong@loughmerehouse.ie", party: 1, state: "signed", viewedAgo: 11 * D + 6 * H, signedAgo: 11 * D }
    ] },
  { id: "env-wisla", title: "Szwalnia Wisła production terms 2027", doc: "wisla", status: "signed", sentAgo: 18 * D,
    message: "Agnieszka, the 2027 terms with the sample lead time we agreed. Tomás countersigns for us. Charlie",
    signers: [
      { name: "Agnieszka Zielińska", email: "agnieszka@szwalniawisla.pl", party: 0, state: "signed", viewedAgo: 17 * D + 4 * H, signedAgo: 16 * D + 2 * H },
      { name: "Tomás Kiely", email: "tomas@dvprofessional.ie", party: 1, state: "signed", signedAgo: 16 * D }
    ] },
  { id: "env-corrig", title: "Corrig Bay replenishment terms", doc: "replenish", status: "signed", sentAgo: 30 * D,
    message: "Fiona, the replenishment terms for your 38 wearers, as we went through on the phone. Charlie",
    signers: [
      { name: "Fiona Keogh", email: "fiona.keogh@corrigbay.ie", party: 1, state: "signed", viewedAgo: 30 * D - 40, signedAgo: 29 * D + H },
      { name: "Charlie Hanrahan", email: "charlie@dvprofessional.ie", party: 0, me: true, state: "signed", signedAgo: 29 * D }
    ] }
];
