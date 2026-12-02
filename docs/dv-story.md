# DVProfessional Pulse: demo story bible

Single source of truth for every seed in this client copy. All client properties, people outside the four named DV staff, prices, orders and records are **fictional demonstration data**.

Positioning line: "From first design to final fitting. One connected operation."
Closing line: "Zedonk manages your ERP. Swan manages digital sizing. This platform connects the people, decisions and workflows around them, so the business can grow without everything having to go through Charlie."

## The company

- DVProfessional Uniforms (short: DVProfessional, or DV). Design-led luxury corporate uniform design, manufacture and management. Studio at Fashion City, Ballymount, Dublin 24.
- Corporate-wear division of designer Deborah Veale's label, owned by Deborah and Charlie Hanrahan.
- Three delivery models: **Ready-to-wear** (RTW: source and supply existing garments), **Customised** (alter RTW with trims, embroidery, branding), **Bespoke** (design and manufacture original garments).
- Manufacturing partners (fictional names): **Ave Tailoring Atelier, Guimarães (Portugal)** for jackets and coats; **Szwalnia Wisła, Łódź (Poland)** for trousers, skirts and waistcoats. Dublin studio does patterns, samples, alterations, embroidery finishing and fitting.
- Systems: **Zedonk** (new fashion ERP, operational from January 2027: catalogue, costings, purchasing, stock, production). **Sage** (accounting, invoices). **Swan** (digital sizing and fitting recommendations). **Email** (Outlook shared inbox `orders@` and `hello@`). **Excel** (legacy order sheets). **Slack** (under consideration, not deployed). All connections in the demo are proposed and simulated.
- Money in euro, ex VAT unless stated. Irish English spelling. No exclamation marks. No em dashes.

## People

Owner (signed in): **Charlie Hanrahan**, initials CH, role "Managing Director", org "DVProfessional", delegate "Laya".

Real DV people (first names only for Laya and Oscar, never invent their surnames):
- **Charlie Hanrahan**: commercial and management oversight. Approves pricing, margins, purchase commitments.
- **Deborah Veale**: Creative Director, design leadership. Owns collections and sample sign-off.
- **Laya**: Operations improvement lead. Owns workflows, capacity and ownership gaps.
- **Oscar**: Sales. Owns opportunities and proposals.

Fictional DV team (demo):
- **Sinéad Brennan**: Studio Manager, Dublin alterations and sampling.
- **Tomás Kiely**: Production Coordinator, Portugal and Poland partners.
- **Ciara Doyle**: Client Services, the shared inbox and customer accounts.
- **Marek Nowak**: Pattern and digitisation technician.
- **Ruth Carroll**: Lead Fitter, on-site fitting days.
- **Paul Whelan**: Logistics and dispatch.
- **Gráinne Moran**: Accounts (Sage).

## Agents (AGENT_DEFS ids)

| id | Name | Job |
|---|---|---|
| `briefing` | Executive Intelligence | Prepares Charlie's daily briefing, surfaces decisions, answers business questions from linked records |
| `desk` | Client Desk Agent | Classifies incoming email, recommends routing, extracts structured orders, drafts replies |
| `ops` | Operations Coordinator | Finds missing owners, late milestones, dependencies; creates reviewable tasks |
| `commercial` | Commercial Assistant | Drafts quotes from Zedonk costings, calculates indicative margin, flags exceptions |
| `production` | Production Coordinator | Material delays, partner risks, capacity conflicts; proposes recovery |
| `uniforms` | Uniform Management Agent | Entitlements, sizing status, stock; suggests replenishment, flags missing garments |
| `rollout` (group) | Ashbourne rollout | Group of `ops`, `production`, `commercial` working the Ashbourne Manor rollout |

Helios stays the orchestrator voice in the chat dock. Agents never send external email, raise purchase orders, commit prices or write back to Zedonk without a human yes.

## Customers (fictional)

### A. Ashbourne Manor Hotel (new luxury rollout) – project `PRJ-1041`
- Contact: **Elaine Corcoran**, Director of Rooms. Co. Meath. Opens to guests in early summer 2027.
- Opportunity `OPP-2207` won from proposal `Q-3318`. Collection **"Ashbourne Heritage"**: navy wool barathea with heather-blue piping.
- Lines: 60 jackets at €145 = €8,700 (bespoke, Ave Tailoring Atelier). 60 trousers at €65 = €3,900 (customised, Szwalnia Wisła). 60 shirts at €45 = €2,700 (ready-to-wear, embroidered collar).
- Total **€15,300** ex VAT. Illustrative direct cost **€8,700**. Gross profit **€6,600**. Margin **43.1%**.
- Status: jacket sample round 2 (`DV-ASH-JKT v2`) is **delayed**: heather piping fabric late from the mill, client review slipped 6 days, threatens the first fitting day. Needs Charlie's attention. Sample `v3` arrives for review. Approving the jacket sample marks design ready; production batch `PB-118` is unlocked only when commercial sign-off and confirmed quantities are both in.
- Production batches: `PB-118` jackets (Guimarães), `PB-119` trousers (Łódź), `PB-120` shirts (RTW supplier, embroidered in Dublin).
- Fitting days at the hotel: two days, about 10 weeks out. 60 wearers.

### B. The Merriwell Hotel (existing managed-uniform customer) – Dublin 2
- Contact: **Hannah Byrne**, HR and Uniform Coordinator, `hannah.byrne@merriwellhotel.ie`.
- Pricing agreement `AGR-MW-26`: Larson tailored jacket navy €139, approved crest embroidery €9 per garment.
- Hero email (today 08:12): "Hi Charlie, could we get three additional navy Larson jackets in size 10, with our usual embroidered crest?"
- Becomes sales order `SO-5512`: 3 × Larson jacket, navy, UK 10, Merriwell crest (artwork v3). €148 each, €444 total. Delivery to the hotel's staff entrance. Matching catalogue item `LAR-JKT-NVY-W10`.
- 46 wearers on the register. Existing order history. Order shows in the Merriwell portal once created.

### C. Loughmere House (portal onboarding) – Co. Wicklow country-house hotel
- Portal manager: **Aisling Furlong**, HR Manager. Department managers approve requests.
- New starter: **Darragh Kenny**, Front of House Associate, starts next Monday.
- Role entitlement (Front of House): 1 jacket, 2 shirts, 2 pairs of trousers.
- Swan recommendation: jacket 40R, shirt 15.5, trousers 32R.
- Property stockroom holds **one eligible jacket** (Loughmere FOH jacket, forest green, 40R). Reserve it, request the other four items. On manager approval: available jacket stock 1 → 0, reserved 0 → 1, purchase request `PR-2093` with 4 items, internal fulfilment tasks, onboarding status updates. On issue: physical and reserved stock each fall by one and Darragh's garment allocation is created.

### Other accounts (supporting detail)
- **Corrig Bay Hotel** (Kerry): replenishment customer, 38 wearers, a delivery query this week.
- **The Wexley Hotel** (Dublin 4): alteration request for 4 banqueting jackets; a design approval pending on a new bar waistcoat.
- **Brennock Hall** (Kildare): new enquiry for a 120-wearer refresh, consultation booked. Oscar owns it.
- **Kilcarra Golf Resort**: opportunity at proposal stage, €38,400, margin below threshold.
- **Lisvane Retail** (retail brand, 14 stores): invoice query on INV-7781 (€2,180) in Sage.
- **St Fiacre's Clinic** (institutional): ready-to-wear tunics, replenishment.

## Catalogue (ids)

`LAR-JKT` Larson tailored jacket (RTW, customisable), `HAV-TRS` Haven tailored trouser, `ORL-SHT` Orla stretch shirt, `FIN-WST` Finn waistcoat, `MAE-DRS` Maeve shift dress, `ASH-JKT` Ashbourne Heritage jacket (bespoke), `LGH-JKT` Loughmere FOH jacket (customised), `LGH-SHT` Loughmere shirt, `LGH-TRS` Loughmere trouser, `CRS-EMB` crest embroidery.

## Capacity example

Dublin alterations team next week: **80 available hours, 92 committed**, 12 hours over. Affected: Ashbourne pre-fit alterations (Sinéad), Wexley banqueting jacket alterations, Merriwell sleeve adjustments. Planning action moves 12 hours of Wexley work to the following week's free capacity. Committed client dates never move automatically.

## Integrations (all simulated, proposed)

Zedonk (catalogue, costings, stock, purchase orders, production), Sage (financial visibility, invoices), Swan (size recommendations, fitting status), Email (request ingestion), Excel (legacy import and validation), Slack (optional future notifications, pending adoption).
