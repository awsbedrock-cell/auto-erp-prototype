import type { EntitySpec } from "../app/lib/validation"

export interface TraceRecord {
  "batch": string
  "material": string
  "used_in_order": string
  "produced_batch": string
  "delivered_to": string
  "invoice": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "batch": {
    "label": "Batch",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "used_in_order": {
    "label": "Used in order",
    "required": false
  },
  "produced_batch": {
    "label": "Produced batch",
    "required": false
  },
  "delivered_to": {
    "label": "Delivered to",
    "required": false
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "trace",
  validation,
  rows: [] as TraceRecord[],
  registration: ["PP","trace","Batch where-used","PP05 - Shop Floor Performance","Batch*|txt;Material|ref:mat;Used in order|doc:PRD;Produced batch|doc:B;Delivered to|ref:cust;Invoice|doc:INV;Status|st:Traced",20,{}] as const
}
