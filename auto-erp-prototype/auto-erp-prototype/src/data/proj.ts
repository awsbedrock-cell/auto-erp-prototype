import type { EntitySpec } from "../app/lib/validation"

export interface ProjRecord {
  "project": string
  "description": string
  "type": string
  "customer": string
  "budget": number
  "committed": number
  "actual": number
  "advance": number
  "sop_date": string
  "pm": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "project": {
    "label": "Project",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "budget": {
    "label": "Budget ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "committed": {
    "label": "Committed ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual": {
    "label": "Actual ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "advance": {
    "label": "Advance ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "sop_date": {
    "label": "SOP date",
    "required": false,
    "type": "date"
  },
  "pm": {
    "label": "PM",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "proj",
  validation,
  rows: [] as ProjRecord[],
  registration: ["PS","proj","Projects (tooling / capex)","PS01 - Project Setup","Project*|id:PRJ-:0;Description*|txt;Type|pick:New part development,Capex;Customer|ref:cust;Budget ₹|money;Committed ₹|money;Actual ₹|money;Advance ₹|money;SOP date|date;PM|person;Status|st:Released,Created,Closed",0,{}] as const
}
