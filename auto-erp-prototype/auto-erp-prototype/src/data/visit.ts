import type { EntitySpec } from "../app/lib/validation"

export interface VisitRecord {
  "visit": string
  "account": string
  "date": string
  "purpose": string
  "attendees": number
  "minutes": string
  "owner": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "visit": {
    "label": "Visit",
    "required": true
  },
  "account": {
    "label": "Account",
    "required": true
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "purpose": {
    "label": "Purpose",
    "required": false
  },
  "attendees": {
    "label": "Attendees",
    "required": false,
    "type": "number",
    "min": 0
  },
  "minutes": {
    "label": "Minutes",
    "required": false
  },
  "owner": {
    "label": "Owner",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "visit",
  validation,
  rows: [] as VisitRecord[],
  registration: ["CRM","visit","Visits and meetings","CR01 - Account Management","Visit*|id:VIS-:900;Account*|ref:cust;Date|date:-60:20;Purpose|pick:Monthly review,Price negotiation,Quality escalation,New RFQ discussion,Plant audit;Attendees|qty:2:6;Minutes|pick:Agreed revised schedule,OEM to share drawing rev D,PPM target 50,Raise PCR for steel;Owner|person;Status|st:Done,Planned",30,{}] as const
}
