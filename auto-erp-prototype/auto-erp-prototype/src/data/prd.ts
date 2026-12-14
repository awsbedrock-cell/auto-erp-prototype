import type { EntitySpec } from "../app/lib/validation"

export interface PrdRecord {
  "order_no": string
  "material": string
  "plant": string
  "work_centre": string
  "order_qty": number
  "confirmed_good": number
  "rework": number
  "scrap": number
  "basic_start": string
  "basic_finish": string
  "die": string
  "first_off": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "order_no": {
    "label": "Order no",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "order_qty": {
    "label": "Order qty",
    "required": true,
    "type": "number",
    "min": 0
  },
  "confirmed_good": {
    "label": "Confirmed good",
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
  "basic_start": {
    "label": "Basic start",
    "required": false,
    "type": "date"
  },
  "basic_finish": {
    "label": "Basic finish",
    "required": false,
    "type": "date"
  },
  "die": {
    "label": "Die",
    "required": false
  },
  "first_off": {
    "label": "First-off",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "prd",
  validation,
  rows: [] as PrdRecord[],
  registration: ["PP","prd","Production orders","PP03 - Production Execution","Order no*|id:PRD:1000000;Material*|ref:mat;Plant|plant;Work centre|ref:wc;Order qty*|qty;Confirmed good|qty;Rework|qty;Scrap|qty;Basic start|date;Basic finish|date;Die|txt;First-off|st:Approved,Pending;Status|st:Released,Confirmed,Created,Technically complete",0,{}] as const
}
