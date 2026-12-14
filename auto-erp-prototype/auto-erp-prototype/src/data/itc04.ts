import type { EntitySpec } from "../app/lib/validation"

export interface Itc04Record {
  "quarter": string
  "jobworker": string
  "challans_sent": number
  "qty_sent": number
  "qty_received_back": number
  "pending_1_yr": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "quarter": {
    "label": "Quarter",
    "required": true
  },
  "jobworker": {
    "label": "Jobworker",
    "required": false
  },
  "challans_sent": {
    "label": "Challans sent",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_sent": {
    "label": "Qty sent",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_received_back": {
    "label": "Qty received back",
    "required": false,
    "type": "number",
    "min": 0
  },
  "pending_1_yr": {
    "label": "Pending > 1 yr",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "itc04",
  validation,
  rows: [] as Itc04Record[],
  registration: ["FI","itc04","ITC-04 jobwork return","FI07 - Taxation","Quarter*|pick:Q1 FY27,Q2 FY27,Q3 FY27;Jobworker|ref:vend;Challans sent|qty:3:40;Qty sent|qty:1000:60000;Qty received back|qty:800:60000;Pending > 1 yr|qty:0:2;Status|st:Filed,Draft",12,{}] as const
}
