import type { EntitySpec } from "../app/lib/validation"

export interface NumrangeRecord {
  "object": string
  "prefix": string
  "from": number
  "to": number
  "current": number
  "fiscal_year": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "object": {
    "label": "Object",
    "required": true
  },
  "prefix": {
    "label": "Prefix",
    "required": false
  },
  "from": {
    "label": "From",
    "required": false,
    "type": "number",
    "min": 0
  },
  "to": {
    "label": "To",
    "required": false,
    "type": "number",
    "min": 0
  },
  "current": {
    "label": "Current",
    "required": false,
    "type": "number",
    "min": 0
  },
  "fiscal_year": {
    "label": "Fiscal year",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "numrange",
  validation,
  rows: [] as NumrangeRecord[],
  registration: ["ADM","numrange","Number ranges","ADM02 - Configuration","Object*|pick:Sales invoice,Delivery,Scheduling agreement,Purchase order,GRN,Jobwork challan,Production order,Inspection lot,Journal voucher,Debit note,Credit note,Maintenance order,8D report;Prefix|pick:INV,DLV,SA,PO,GRN,JWC,PRD,IL,JV,DN,CN,MO,8D;From|qty:100000:100000;To|qty:999999:999999;Current|qty:100100:180000;Fiscal year|pick:2026-27;Status|st:Active",13,{}] as const
}
