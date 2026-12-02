/* Seed data for Home › Brief, the owner's morning brief. Re-skin per client like data.js.
   The shape is fixed (CLAUDE.md, "Brief"): change the words, never the sections.

   Text tokens keep the demo reading as this morning, whatever day it is opened:
     {today}   this weekday, e.g. "Tuesday"
     {in:N}    the weekday N days from today, e.g. {in:2} on a Tuesday is "Thursday"
     {owner}   the owner's first name (the Home greeting name)
   Sources are keys of BRIEF_SOURCES. Every line names one. */

/* Every tool the brief read this morning and when it last synced. A source may carry `failed`,
   the reason it did not come through; the demo has none, so the rail reads "Every tool came through". */
export const BRIEF_SOURCES = {
  outlook:  {name:"Outlook", abbr:"OL", tint:"#6ab0f0", synced:"08:19"},
  phone:    {name:"Phone line", abbr:"PH", tint:"#e6c78a", synced:"08:10"},
  zedonk:   {name:"Zedonk", abbr:"ZD", tint:"#c8b4f0", synced:"08:16"},
  sage:     {name:"Sage", abbr:"SG", tint:"#5fe0a8", synced:"08:14"},
  swan:     {name:"Swan", abbr:"SW", tint:"#f0a8c8", synced:"08:12"},
  excel:    {name:"Excel order sheets", abbr:"XL", tint:"#a8e0c0", synced:"07:45"},
  calendar: {name:"Outlook calendar", abbr:"CA", tint:"#9fb4ff", synced:"08:15"},
  pulse:    {name:"Pulse", abbr:"PL", tint:"var(--accent)", synced:"08:20"}
};

export const BRIEF = {
  compiledAt: "08:20",
  readMins: 6,
  /* calm | watch | act: the chip beside the date */
  status: "watch",
  headline: "The Ashbourne jacket sample is six days late, and your sign-off on the €15,300 order is what lets Guimarães win the time back.",

  /* Needs you: at most three, the decisions only the owner can make.
     kind: decision | deadline | overdue | risk.
     Actions: done = mark handled with that label, ask = put the question to Helios on Home,
     open = an Approvals id whose work viewer opens.
     sync ties an item to the rest of Pulse: inbox = an ITEMS key, approval = an Approvals id.
     joined: one fact per tool about the same record. Make one item do this: it is the line that sells. */
  needs: [
    {id:"sample", kind:"risk", title:"Ashbourne jacket sample v2 is six days late",
     why:"The heather piping is late from the mill, so Elaine's review slipped six days and now threatens the first fitting day. Ave Tailoring Atelier can make v3 within three days of the piping landing.",
     sources:["zedonk","outlook","pulse"],
     primary:{label:"See recovery plan", ask:"How do we protect the first Ashbourne fitting day?"}, secondary:{label:"Not today", done:"Moved to {in:1}"},
     sync:{inbox:"sample"}},
    {id:"merriwell", kind:"decision", title:"Merriwell order ready: three Larson jackets, €444",
     joined:[["outlook","Hannah Byrne asked at 08:12 for three navy Larson jackets in size 10, with the crest"],
             ["zedonk","Matched to LAR-JKT-NVY-W10, crest artwork v3 on file"],
             ["pulse","Priced on agreement AGR-MW-26: €139 a jacket plus €9 for the crest"],
             ["sage","Account paid up to date after last night's payment"]],
     primary:{label:"Create SO-5512", done:"SO-5512 created"}, secondary:{label:"Ask", ask:"What does the Merriwell order look like?"},
     sync:{inbox:"merriwell"}},
    {id:"signoff", kind:"decision", title:"Sign off Ashbourne Manor, €15,300",
     why:"Margin is 43.1%, well above your 38% line. Your yes and the confirmed quantities unlock PB-118, and Guimarães can then bring the jackets forward a week.",
     sources:["pulse","zedonk","sage"],
     primary:{label:"Approve", done:"Approved"}, secondary:{label:"View order", open:"a1"},
     sync:{approval:"a1"}}
  ],

  /* Everything else that happened, one area each, always in this order:
     inbox | messages | money | customers | operations. Reword titles and summaries; keep the ids.
     summary: the gist in one or two sentences. numbers: optional, what moved off its normal
     (tone up = good, down = bad; spark = recent shape, oldest first, 0 to 1).
     items: what happened, explained. Each has who (a person, company or system), at (when),
     tag [label, tone], title, text (what happened), note (why it matters, or what Pulse did),
     source, and at most one action. person = a key in calendarData.js CAL_PEOPLE for the avatar,
     otherwise initials + tint, otherwise the source's own badge.
     tone: ok | warn | bad | accent | neutral */
  areas: [
    {id:"inbox", title:"Inbox", tab:"Inbox", sources:["outlook"],
     summary:"48 emails to orders@ and hello@ since 6pm. Six are worth your time and two need a reply today. The Client Desk Agent filed the rest.",
     footer:"42 others filed: 19 mill and supplier updates, 14 newsletters and 9 internal threads.",
     items:[
       {id:"e-merriwell", who:"Hannah Byrne", org:"The Merriwell Hotel", initials:"HB", tint:"#9fd6f0", at:"08:12", tag:["Order","accent"],
        title:"Three more navy Larson jackets, size 10",
        text:"Asks for three additional navy Larson jackets in size 10, with the usual embroidered crest.",
        note:"The Client Desk Agent turned it into SO-5512 at agreement prices. It is waiting at the top of this brief.",
        sync:{inbox:"merriwell"}, source:"outlook"},
       {id:"e-elaine", who:"Elaine Corcoran", org:"Ashbourne Manor Hotel", initials:"EC", tint:"#c8b4f0", at:"21:04", tag:["Needs reply","warn"],
        title:"Does the jacket review still hold?",
        text:"Heard the sample is running late and wants to know whether the review still happens this week. Her general manager is asking about the fitting days.",
        note:"Pulse drafted a reply that keeps the review and gives the v3 date once the mill confirms the piping.",
        action:{label:"Draft reply", done:"Reply drafted"}, source:"outlook"},
       {id:"e-corrig", who:"Corrig Bay Hotel", org:"Co. Kerry", initials:"CB", tint:"#a8e0c0", at:"19:22", tag:["Needs reply","warn"],
        title:"When does the top-up arrive?",
        text:"Housekeeping asks when this week's replenishment lands. They have two starters next week among their 38 wearers.",
        note:"Paul has the courier booked to leave Ballymount {in:1}. A reply with the tracking is drafted.",
        action:{label:"Send reply", done:"Reply sent"}, source:"outlook"},
       {id:"e-wexley", who:"The Wexley Hotel", org:"Dublin 4", initials:"WX", tint:"#e6c78a", at:"18:40", tag:["FYI","neutral"],
        title:"Four banqueting jackets in for alteration",
        text:"Sent four banqueting jackets for alteration and asks for them back within three weeks.",
        note:"That work sits in next week's studio overrun. Moving it a week still gets them back in time.",
        source:"outlook"},
       {id:"e-brennock", who:"Brennock Hall", org:"Co. Kildare", initials:"BH", tint:"#f0c48a", at:"18:05", tag:["FYI","neutral"],
        title:"Consultation confirmed, 120 wearers",
        text:"Confirmed this week's creative consultation for a full uniform refresh and sent floor plans of front of house.",
        note:"Oscar owns it. Deborah joins him on site.", source:"outlook"},
       {id:"e-mill", who:"Tomás Kiely", org:"Production", person:"tomas", at:"17:48", tag:["FYI","neutral"],
        title:"Heather piping now ships {in:1}",
        text:"The mill confirmed the heather-blue piping leaves {in:1}, six days later than booked.",
        note:"That is why the Ashbourne review slipped. The recovery plan is under Needs you.", source:"outlook"}
     ]},

    {id:"messages", title:"Messages and calls", tab:"Messages", sources:["phone","pulse"],
     summary:"A voicemail and three team notes since you left. Ruth needs an answer on the Ashbourne fitting days.",
     items:[
       {id:"c-kilcarra", who:"Kilcarra Golf Resort", org:"General manager", initials:"KG", tint:"#e2a08c", at:"18:36", tag:["Voicemail","accent"],
        title:"Voicemail, 41 seconds",
        text:"“Charlie, we like the proposal. If you can sharpen the price on the outerwear, we can sign this month.”",
        note:"Any cut on the outerwear takes the margin further under your 38% line. The proposal is under Customers.",
        action:{label:"Call back", done:"Called back"}, source:"phone"},
       {id:"c-tomas", who:"Tomás Kiely", org:"Production", person:"tomas", at:"19:48", tag:["FYI","neutral"],
        title:"Guimarães can bring PB-118 forward",
        text:"Ave Tailoring Atelier can move the Ashbourne jackets up a week if the order is confirmed by {in:1}.",
        note:"That wins back most of the six days. It needs your sign-off first.", source:"pulse"},
       {id:"c-ruth", who:"Ruth Carroll", org:"Fitting", person:"ruth", at:"21:15", tag:["Needs reply","warn"],
        title:"Hold the Ashbourne fitting days?",
        text:"Asks whether to keep both fitting days at the hotel or wait until the jacket sample is approved.",
        note:"The recovery plan keeps both days if the sign-off goes through today.",
        action:{label:"Reply", done:"Replied"}, source:"pulse"},
       {id:"c-sinead", who:"Sinéad Brennan", org:"Studio", person:"sinead", at:"07:52", tag:["FYI","neutral"],
        title:"Wexley jackets are in",
        text:"The four Wexley banqueting jackets came in yesterday. She has them pencilled in for next week.",
        source:"pulse"}
     ]},

    {id:"money", title:"Money", tab:"Money", sources:["sage"],
     summary:"€5,225 came in overnight from two customers. Lisvane Retail is querying one invoice, and Gráinne is on it.",
     numbers:[
       {label:"Owed to us", value:"€84.2k", delta:"−€5.2k", tone:"up", note:"after last night's payments", source:"sage",
        spark:[.7,.74,.68,.72,.66,.7,.62,.6,.52]},
       {label:"Invoiced this month", value:"€71.4k", delta:"+8%", tone:"up", note:"on a normal month", source:"sage",
        spark:[.4,.46,.42,.5,.56,.52,.6,.66,.74]}
     ],
     items:[
       {id:"m-merriwell", who:"The Merriwell Hotel", at:"23:10", tag:["Paid","ok"],
        title:"Paid €3,960 against INV-7764",
        text:"Matched to last month's uniform management invoice and cleared in Sage.", source:"sage"},
       {id:"m-fiacre", who:"St Fiacre's Clinic", at:"06:30", tag:["Paid","ok"],
        title:"Paid €1,265 for tunic replenishment",
        text:"On time. Their account is clear again.", source:"sage"},
       {id:"m-lisvane", who:"Lisvane Retail", at:"Yesterday", tag:["Query","warn"],
        title:"Querying INV-7781, €2,180",
        text:"Their accounts team queried the delivery charges on it. Gráinne is checking them against Paul's dispatch notes.",
        note:"Nothing else on their 14-store account is open.",
        action:{label:"Ask", ask:"What is the Lisvane Retail query on INV-7781?"}, source:"sage"},
       {id:"m-bank", who:"Sage bank feed", at:"07:40", tag:["Matched","ok"],
        title:"Every overnight payment matched",
        text:"Both payments that landed overnight are matched to their invoices. Nothing is left unallocated.",
        source:"sage"}
     ]},

    {id:"customers", title:"Customers and sales", tab:"Customers", sources:["zedonk","swan","excel","pulse"],
     summary:"Ashbourne is the big one in flight. Brennock Hall's consultation is booked, and Kilcarra's proposal needs a margin call from you.",
     numbers:[
       {label:"Orders this week", value:"14", delta:"+3", tone:"up", note:"mostly managed-uniform top-ups", source:"zedonk",
        spark:[.4,.5,.44,.56,.5,.6,.58,.66,.78]},
       {label:"Open requests", value:"23", delta:"+5", tone:"down", note:"Wexley and Corrig Bay are the oldest", source:"pulse",
        spark:[.4,.38,.44,.42,.5,.48,.56,.62,.7]}
     ],
     items:[
       {id:"s-kilcarra", who:"Kilcarra Golf Resort", at:"Proposal", tag:["Decide","warn"],
        title:"€38,400 proposal at 31.2% margin",
        text:"The Commercial Assistant costed it from Zedonk. It lands at 31.2%, below your 38% line, mostly on the outerwear.",
        note:"Approve the exception or re-price the outerwear. Their voicemail is under Messages.",
        action:{label:"View proposal", open:"a2"}, sync:{inbox:"margin", approval:"a2"}, source:"zedonk"},
       {id:"s-loughmere", who:"Loughmere House", at:"21:30", tag:["New starter","accent"],
        title:"Darragh Kenny starts next Monday",
        text:"Aisling Furlong added Darragh Kenny, Front of House Associate. Swan recommends a 40R jacket, a 15.5 shirt and 32R trousers.",
        note:"One jacket is in their stockroom. Once the department manager approves, the Uniform Management Agent reserves it and requests the other four items.",
        source:"swan"},
       {id:"s-brennock", who:"Brennock Hall", at:"This week", tag:["Booked","ok"],
        title:"Creative consultation, 120 wearers",
        text:"Oscar and Deborah meet them on site about a full front-of-house refresh. Oscar has the brief and the floor plans.",
        source:"pulse"},
       {id:"s-wexley", who:"The Wexley Hotel", at:"This week", tag:["Design","neutral"],
        title:"Bar waistcoat design review",
        text:"Deborah presents the new bar waistcoat, built on the Finn waistcoat. Once it is approved, Szwalnia Wisła can sample it.",
        source:"pulse"},
       {id:"s-fiacre", who:"St Fiacre's Clinic", at:"06:55", tag:["Imported","ok"],
        title:"Tunic order read from their Excel sheet",
        text:"Their replenishment for ready-to-wear tunics came in on the old Excel template. Pulse read and checked it: 18 tunics in four sizes, nothing missing.",
        source:"excel"}
     ]},

    {id:"operations", title:"Studio and production", tab:"Studio", sources:["pulse","swan","calendar"],
     summary:"The Dublin studio is 12 hours over next week. Partners are on schedule, apart from the Ashbourne jackets waiting on the piping.",
     numbers:[
       {label:"Studio hours next week", value:"92 of 80", delta:"12 over", tone:"down", note:"Dublin alterations", source:"pulse",
        spark:[.4,.46,.5,.48,.56,.6,.7,.78,.9]},
       {label:"Swan sizes in", value:"52 of 60", delta:"+9", tone:"up", note:"Ashbourne wearers sized", source:"swan",
        spark:[.1,.18,.24,.3,.38,.46,.52,.6,.68]}
     ],
     items:[
       {id:"o-capacity", who:"Studio capacity", at:"Next week", tag:["Over","warn"],
        title:"92 hours booked against 80",
        text:"Ashbourne pre-fit alterations, the Wexley banqueting jackets and the Merriwell sleeve adjustments all land in the same week.",
        note:"The Operations Coordinator suggests moving 12 hours of Wexley work to the following week. No client date moves.",
        action:{label:"Move Wexley hours", done:"12 hours moved"}, sync:{inbox:"capacity"}, source:"pulse"},
       {id:"o-pb118", who:"PB-118, Ashbourne jackets", at:"Guimarães", tag:["Waiting","warn"],
        title:"Opens on sign-off and quantities",
        text:"Ave Tailoring Atelier is holding slots. The batch opens once your sign-off and the confirmed quantities are both in.",
        action:{label:"View order", open:"a1"}, source:"pulse"},
       {id:"o-batches", who:"PB-119 and PB-120", at:"07:30", tag:["On track","ok"],
        title:"Trousers and shirts on schedule",
        text:"Szwalnia Wisła has the trouser cloth booked in Łódź, and the shirts are on order for embroidery in Dublin.",
        source:"pulse"},
       {id:"o-fitting", who:"Fitting days", at:"In 10 weeks", tag:["Held","ok"],
        title:"Two Ashbourne fitting days held",
        text:"Ruth has two days at the hotel for 60 wearers. 41 have their Swan sizes in.",
        note:"The recovery plan keeps both days.", source:"calendar"}
     ]}
  ],

  /* who = a person key in calendarData.js (CAL_PEOPLE). state: in | free | out | stretched */
  team: {
    summary: "10 of 11 in. Studio hours logged: 6 of 7.",
    people: [
      {who:"sinead", state:"stretched", note:"Studio is 12 hours over next week."},
      {who:"tomas", state:"in", note:"On with Guimarães about PB-118."},
      {who:"ruth", state:"free", note:"Free to plan the Ashbourne fitting days."},
      {who:"deborah", state:"in", note:"Preparing the Wexley waistcoat review."}
    ]
  },

  /* Agents overnight: id = an agent in AGENT_DEFS (data.js), mins = work it saved */
  agents: [
    {id:"desk", did:"Sorted 48 emails and turned Hannah Byrne's request into SO-5512 at agreement prices.", mins:45},
    {id:"production", did:"Caught the six-day piping delay and drafted a recovery plan with Guimarães.", mins:35},
    {id:"commercial", did:"Costed Kilcarra from Zedonk and flagged the margin at 31.2%.", mins:30},
    {id:"ops", did:"Found next week's studio 12 hours over and proposed moving Wexley work a week.", mins:20},
    {id:"uniforms", did:"Matched Darragh Kenny's Swan sizes to Loughmere stock and drafted the request.", mins:15},
    {id:"briefing", did:"Read Outlook, Zedonk, Sage and Swan and wrote this brief.", mins:20}
  ],

  clear: ["backups", "payroll", "VAT", "managed-uniform stock", "every connection"],

  /* The voice note. Written for the ear: numbers the way people say them.
     target = a needs id, an area id, or headline | coming | agents | clear.
     {coming} is spoken from the calendar. Lines for needs already handled are skipped. */
  voice: {
    lang: ["en-IE", "en-GB", "en-AU", "en-US"],
    rate: 1,
    script: [
      {target:"headline", text:"Good morning {owner}. Here's your brief for {today}. The Ashbourne jacket sample is six days late, and your sign-off on the order is what lets Guimarães win the time back."},
      {target:"sample", text:"First, Ashbourne Manor. The heather piping is late from the mill, so the jacket review slipped six days, and that puts the first fitting day at risk. The atelier in Guimarães can turn version three around within three days of the piping landing."},
      {target:"merriwell", text:"Second, the Merriwell. Hannah Byrne asked for three more navy Larson jackets in a size ten, with the crest. Pulse matched them in the catalogue and priced them on the agreement: four hundred and forty-four euro. It just needs your yes."},
      {target:"signoff", text:"Third, the Ashbourne sign-off. Fifteen thousand, three hundred euro at forty-three percent margin, well over your line. Sign it and Tomás can bring the jackets forward a week."},
      {target:"inbox", text:"Your inbox. Forty-eight emails came in to orders and hello, and six are worth your time. Elaine Corcoran wants to know if the jacket review still holds this week. Corrig Bay are asking after their delivery, and a reply is drafted. The rest is filed."},
      {target:"messages", text:"On messages. Kilcarra left a voicemail asking for a sharper price on the outerwear. Tomás says Guimarães can bring the jackets forward. And Ruth wants to know whether to hold the Ashbourne fitting days."},
      {target:"money", text:"On money. Five thousand two hundred came in overnight, most of it from the Merriwell. Lisvane Retail are querying one invoice for two thousand one hundred and eighty, and Gráinne is checking it."},
      {target:"customers", text:"On customers. Kilcarra's proposal is thirty-eight thousand four hundred, but the margin is thirty-one percent, under your thirty-eight. Brennock Hall's consultation is booked with Oscar and Deborah. And Loughmere House have a new starter, Darragh Kenny, already sized by Swan."},
      {target:"operations", text:"On the studio. Next week is twelve hours over: ninety-two booked against eighty. The plan moves twelve hours of Wexley work a week, and no client date moves. Forty-one of the sixty Ashbourne wearers have their sizes in."},
      {target:"coming", text:"{coming}"},
      {target:"agents", text:"Overnight and this morning, the agents put in close to three hours of work. Forty-eight emails sorted, the piping delay caught with a recovery plan, Kilcarra costed, next week's studio hours checked, and Darragh's uniform request drafted."},
      {target:"clear", text:"Everything else checked out: backups, payroll, VAT, managed-uniform stock and every connection. That's you sorted, {owner}."}
    ]
  }
};
