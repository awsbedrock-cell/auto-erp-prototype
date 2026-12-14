import type { EntitySpec } from "../app/lib/validation"

export interface ResvRecord {
  "reservation": string
  "production_order": string
  "material": string
  "required_qty": number
  "picked_qty": number
  "storage_loc": string
  "required_date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "reservation": {
    "label": "Reservation",
    "required": true
  },
  "production_order": {
    "label": "Production order",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "required_qty": {
    "label": "Required qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "picked_qty": {
    "label": "Picked qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "storage_loc": {
    "label": "Storage loc",
    "required": false
  },
  "required_date": {
    "label": "Required date",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "resv",
  validation,
  rows: [] as ResvRecord[],
  registration: ["MM","resv","Reservations and pick lists","MM06 - Inventory Management","Reservation*|id:RS:77000;Production order|doc:PRD;Material*|ref:mat;Required qty|qty:100:9000;Picked qty|qty:0:9000;Storage loc|ref:sloc;Required date|date:-3:10;Status|st:Open,Partial,Closed",30,{}] as const
}
