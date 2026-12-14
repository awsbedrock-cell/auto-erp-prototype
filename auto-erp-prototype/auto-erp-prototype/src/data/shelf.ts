import type { EntitySpec } from "../app/lib/validation"

export interface ShelfRecord {
  "material": string
  "batch": string
  "expiry": string
  "days_left": number
  "qty": number
  "fifo_next": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material",
    "required": true
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "expiry": {
    "label": "Expiry",
    "required": false,
    "type": "date"
  },
  "days_left": {
    "label": "Days left",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "fifo_next": {
    "label": "FIFO next",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "shelf",
  validation,
  rows: [] as ShelfRecord[],
  registration: ["MM","shelf","Shelf life / FIFO","MM06 - Inventory Management","Material*|ref:mat;Batch|doc:B;Expiry|date:-10:200;Days left|num:-10:200;Qty|qty:10:800;FIFO next|bool:.3;Status|st:OK,Expiring,Expired",14,{}] as const
}
