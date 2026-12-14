import type { EntitySpec } from "../app/lib/validation"

export interface PpapRecord {
  "ppap": string
  "customer": string
  "material": string
  "level": string
  "elements_done": number
  "elements_total": number
  "submitted_on": string
  "psw_status": string
  "supply_allowed": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "ppap": {
    "label": "PPAP",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "level": {
    "label": "Level",
    "required": false
  },
  "elements_done": {
    "label": "Elements done",
    "required": false,
    "type": "number",
    "min": 0
  },
  "elements_total": {
    "label": "Elements total",
    "required": false,
    "type": "number",
    "min": 0
  },
  "submitted_on": {
    "label": "Submitted on",
    "required": false,
    "type": "date"
  },
  "psw_status": {
    "label": "PSW status",
    "required": false
  },
  "supply_allowed": {
    "label": "Supply allowed",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "ppap",
  validation,
  rows: [] as PpapRecord[],
  registration: ["QM","ppap","PPAP submissions","QM03 - New Part Development (APQP / PPAP)","PPAP*|id:PPAP-:400;Customer*|ref:cust;Material*|ref:mat;Level|pick:Level 3;Elements done|qty;Elements total|qty;Submitted on|date;PSW status|st:Approved,Interim,Pending,Rejected;Supply allowed|bool;Status|st:Open,Closed",0,{}] as const
}
