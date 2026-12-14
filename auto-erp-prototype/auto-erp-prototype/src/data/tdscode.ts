import type { EntitySpec } from "../app/lib/validation"

export interface TdscodeRecord {
  "code": string
  "section": string
  "description": string
  "rate": number
  "threshold": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "code": {
    "label": "Code",
    "required": true
  },
  "section": {
    "label": "Section",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "rate": {
    "label": "Rate %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "threshold": {
    "label": "Threshold ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "tdscode",
  validation,
  rows: [] as TdscodeRecord[],
  registration: ["FI","tdscode","TDS / TCS codes","FI01 - Accounting Master Data","Code*|id:TD:0;Section*|txt;Description|txt;Rate %|num:0:10:2;Threshold ₹|money:0:5000000;Status|st:Active",7,{"rows":[["C1","194C","Contractor – company",2,30000],["C2","194C","Contractor – individual",1,30000],["J1","194J","Professional / technical",10,30000],["Q1","194Q","Purchase of goods",0.1,5000000],["I1","194I","Rent – plant & machinery",2,240000],["H1","194H","Commission",2,15000],["S1","206C(1)","TCS – scrap sale",1,0]]}] as const
}
