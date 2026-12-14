import type { EntitySpec } from "../app/lib/validation"

export interface SopRecord {
  "month": string
  "work_centre": string
  "required_hrs": number
  "available_hrs": number
  "load": number
  "action": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "month": {
    "label": "Month",
    "required": true
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "required_hrs": {
    "label": "Required hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "available_hrs": {
    "label": "Available hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "load": {
    "label": "Load %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "action": {
    "label": "Action",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sop",
  validation,
  rows: [] as SopRecord[],
  registration: ["PP","sop","Monthly S&OP and capacity","PP02 - Demand and Planning","Month*|pick:Dec-26,Jan-27,Feb-27;Work centre|ref:wc;Required hrs|qty:200:520;Available hrs|qty:300:500;Load %|pct:60:118;Action|pick:—,Add Sunday shift,Shift to PR-150,Outsource to jobworker,Overtime;Status|st:Approved,Draft",24,{}] as const
}
