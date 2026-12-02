/* Seed data for Work › Calendar. Re-skin per client like data.js.
   Days are relative, so the demo always opens on a full week:
   - series: repeat on ISO weekdays (1 = Monday ... 7 = Sunday)
   - events: day = days from this week's Monday (negative = earlier weeks)
   - tasks: due = days from today */

export const CAL_PEOPLE = {
  charlie: {name:"Charlie Hanrahan", initials:"CH", tint:"var(--accent)"},
  deborah: {name:"Deborah Veale", initials:"DV", tint:"#c8b4f0"},
  laya:    {name:"Laya", initials:"LA", tint:"#9fd6f0"},
  oscar:   {name:"Oscar", initials:"OS", tint:"#e6c78a"},
  sinead:  {name:"Sinéad Brennan", initials:"SB", tint:"#e2a08c"},
  tomas:   {name:"Tomás Kiely", initials:"TK", tint:"#a8e0c0"},
  ciara:   {name:"Ciara Doyle", initials:"CD", tint:"#f0c48a"},
  ruth:    {name:"Ruth Carroll", initials:"RC", tint:"#f0a8c8"},
  marek:   {name:"Marek Nowak", initials:"MN", tint:"#b4c8f0"},
  paul:    {name:"Paul Whelan", initials:"PW", tint:"#d6e09f"},
  grainne: {name:"Gráinne Moran", initials:"GM", tint:"#8fd6d0"}
};

/* kind: meeting | call | routine (an agent runs it) | focus (time blocked for work) */
export const CAL_SERIES = [
  {id:"s-inbox", title:"Shared inbox sort", kind:"routine", days:[1,2,3,4,5], start:"07:30", end:"08:00",
   agent:"Client Desk Agent", note:"Sorts overnight email to orders@ and hello@, pulls order lines out of requests and drafts replies for Ciara to check."},
  {id:"s-brief", title:"Morning briefing", kind:"routine", days:[1,2,3,4,5], start:"08:15", end:"08:30",
   agent:"Executive Intelligence", note:"Reads Outlook, Zedonk, Sage and Swan and posts the few things that need Charlie to Home and the brief."},
  {id:"s-margin", title:"Proposal margin check", kind:"routine", days:[1], start:"08:00", end:"08:15",
   agent:"Commercial Assistant", note:"Recalculates indicative margin on every open proposal from Zedonk costings and flags anything under 38%."},
  {id:"s-huddle", title:"Studio huddle", kind:"meeting", days:[1,2,3,4,5], start:"08:45", end:"09:00",
   who:["sinead","marek","ruth"], place:"Studio, Fashion City"},
  {id:"s-milestones", title:"Milestone check", kind:"routine", days:[1,2,3,4,5], start:"09:30", end:"10:00",
   agent:"Operations Coordinator", note:"Looks for late milestones and missing owners across live projects and opens a task for each one it finds."},
  {id:"s-partners", title:"Partner and mill dates", kind:"routine", days:[2,4], start:"10:00", end:"10:30",
   agent:"Production Coordinator", note:"Checks mill and partner dates against each batch's fitting day and flags anything that slips, with a recovery option."},
  {id:"s-capacity", title:"Weekly capacity stand-up", kind:"meeting", days:[4], start:"09:00", end:"09:45",
   who:["charlie","laya","sinead","tomas"], place:"Studio, Fashion City"},
  {id:"s-stock", title:"Stock and entitlement check", kind:"routine", days:[3], start:"11:00", end:"11:30",
   agent:"Uniform Management Agent", note:"Checks managed-uniform stock against wearer entitlements and drafts top-ups for review."},
  {id:"s-dispatch", title:"Courier collection", kind:"meeting", days:[1,2,3,4,5], start:"15:30", end:"16:00",
   who:["paul"], place:"Dispatch bay, Ballymount"},
  {id:"s-hours", title:"Studio hours reminder", kind:"routine", days:[5], start:"15:00", end:"15:15",
   agent:"Operations Coordinator", note:"Nudges anyone without studio hours logged for the week, so next week's capacity reads right."},
  {id:"s-wrap", title:"Weekly wrap", kind:"routine", days:[5], start:"16:30", end:"17:00",
   agent:"Executive Intelligence", note:"Sends Charlie and Deborah one page on the week: orders, samples, fittings and cash."}
];

export const CAL_EVENTS = [
  {day:-5, title:"Merriwell account review", kind:"meeting", start:"11:00", end:"12:00", who:["charlie","ciara"], place:"The Merriwell, Dublin 2"},
  {day:-3, title:"Ashbourne Heritage pattern grading", kind:"focus", start:"14:00", end:"16:00", who:["deborah","marek"], place:"Studio, Fashion City"},
  {day:-2, title:"Lisvane Retail invoice query, INV-7781", kind:"call", start:"10:00", end:"10:30", who:["charlie","grainne"], meet:true},
  {day:0, title:"Kilcarra Golf Resort proposal review", kind:"meeting", start:"10:30", end:"11:30", who:["charlie","oscar"], place:"Studio, Fashion City"},
  {day:1, title:"Ave Tailoring Atelier, PB-118 jackets", kind:"call", start:"10:45", end:"11:30", who:["charlie","tomas"], meet:true},
  {day:1, title:"Wexley bar waistcoat design review", kind:"meeting", start:"14:30", end:"15:30", who:["charlie","deborah","oscar"], place:"The Wexley Hotel, Dublin 4"},
  {day:2, title:"Brennock Hall creative consultation", kind:"meeting", start:"10:00", end:"11:30", who:["oscar","deborah"], place:"Brennock Hall, Co. Kildare"},
  {day:2, title:"Corrig Bay delivery query", kind:"call", start:"14:00", end:"14:20", who:["ciara","paul"]},
  {day:3, title:"Ashbourne jacket sample review (v3), Elaine Corcoran", kind:"meeting", start:"11:00", end:"12:15", who:["charlie","deborah","sinead"], place:"Studio, Fashion City"},
  {day:3, title:"Szwalnia Wisła, PB-119 trousers", kind:"call", start:"14:00", end:"14:45", who:["tomas"], meet:true},
  {day:4, title:"Ashbourne fitting day prep", kind:"meeting", start:"10:00", end:"11:30", who:["charlie","ruth","sinead"], place:"Studio, Fashion City"},
  {day:4, title:"Merriwell order dispatch, SO-5512", kind:"meeting", start:"14:00", end:"14:30", who:["paul","ciara"], place:"Dispatch bay, Ballymount"},
  {day:4, title:"Sage month-end with Gráinne", kind:"call", start:"15:30", end:"17:00", who:["charlie","grainne"], meet:true},
  {day:7, title:"Darragh Kenny starts, Loughmere House", kind:"call", start:"09:30", end:"09:45", who:["ciara"]},
  {day:7, title:"Q1 pricing review", kind:"meeting", start:"10:00", end:"11:30", who:["charlie","oscar","grainne"], place:"Studio, Fashion City"},
  {day:8, title:"Ashbourne pre-fit alterations", kind:"focus", start:"09:00", end:"13:00", who:["sinead","marek"], place:"Studio, Fashion City"},
  {day:9, title:"Kilcarra Golf Resort proposal meeting", kind:"meeting", start:"14:00", end:"15:00", who:["charlie","oscar"]},
  {day:11, title:"Corrig Bay replenishment review", kind:"call", start:"11:00", end:"11:30", who:["charlie","ciara"], meet:true}
];

/* All-day checklists on the given weekdays. The first one is already ticked on past days. */
export const CAL_CHECKLISTS = [
  {title:"Studio opening checklist", days:[1,3,5]},
  {title:"Dispatch label check", days:[1,3,5]},
  {title:"Shared inbox sweep", days:[1,3,5]}
];

/* Up next. leverage: 1 to 5, how much finishing it moves the business. mins: how long it takes. */
export const CAL_TASKS = [
  {title:"Chase the mill on heather piping for Ashbourne", due:-1, leverage:5, priority:"High", mins:15},
  {title:"Approve Ashbourne Manor sign-off, €15,300", due:0, leverage:5, priority:"High", mins:20},
  {title:"Check and create Merriwell order SO-5512", due:0, leverage:4, priority:"High", mins:15},
  {title:"Decide the Kilcarra margin exception", due:1, leverage:5, priority:"High", mins:30},
  {title:"Move 12 hours of Wexley alterations a week", due:1, leverage:4, priority:"High", mins:15},
  {title:"Reply to Corrig Bay about their delivery", due:0, leverage:3, priority:"Medium", mins:15},
  {title:"Confirm Ashbourne fitting days with Elaine", due:2, leverage:4, priority:"Medium", mins:15},
  {title:"Read the Brennock Hall brief", due:1, leverage:3, priority:"Medium", mins:30},
  {title:"Reply to Lisvane Retail on INV-7781", due:-2, leverage:3, priority:"Medium", mins:15},
  {title:"Sign off the Wexley bar waistcoat design", due:2, leverage:3, priority:"Medium", mins:20},
  {title:"Review the Excel order sheet import", due:5, leverage:3, priority:"Medium", mins:45},
  {title:"Book couriers for the holiday cut-off", due:6, leverage:2, priority:"Low", mins:30},
  {title:"Update the fitting day checklist", due:9, leverage:2, priority:"Low", mins:45}
];
