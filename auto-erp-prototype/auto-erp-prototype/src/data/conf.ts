import type { EntitySpec } from "../app/lib/validation"

export interface ConfRecord {
  "confirmation": string
  "order": string
  "op": number
  "work_centre": string
  "shift": string
  "good_qty": number
  "rework": number
  "scrap": number
  "scrap_reason": string
  "machine_hrs": number
  "labour_hrs": number
  "strokes": number
  "operator": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "confirmation": {
    "label": "Confirmation",
    "required": true
  },
  "order": {
    "label": "Order",
    "required": false
  },
  "op": {
    "label": "Op",
    "required": false,
    "type": "number",
    "min": 0
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "good_qty": {
    "label": "Good qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rework": {
    "label": "Rework",
    "required": false,
    "type": "number",
    "min": 0
  },
  "scrap": {
    "label": "Scrap",
    "required": false,
    "type": "number",
    "min": 0
  },
  "scrap_reason": {
    "label": "Scrap reason",
    "required": false
  },
  "machine_hrs": {
    "label": "Machine hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "labour_hrs": {
    "label": "Labour hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "strokes": {
    "label": "Strokes",
    "required": false,
    "type": "number",
    "min": 0
  },
  "operator": {
    "label": "Operator",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "conf",
  validation,
  rows: [] as ConfRecord[],
  registration: ["PP","conf","Operation confirmations","PP03 - Production Execution","Confirmation*|id:CNF:900000;Order|ref:prd;Op|qty:10:40;Work centre|ref:wc;Shift|pick:A,B,C;Good qty|qty:200:4000;Rework|qty:0:60;Scrap|qty:0:80;Scrap reason|pick:—,Burr,Split,Dimension NG,Weld spatter,Setup piece;Machine hrs|num:1:8:1;Labour hrs|num:1:8:1;Strokes|qty:200:4200;Operator|person;Status|st:Posted,Reversed",60,{}] as const
}
