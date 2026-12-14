import type { EntitySpec } from "../app/lib/validation"

export interface PlnordRecord {
  "planned_order": string
  "material": string
  "qty": number
  "start": string
  "finish": string
  "type": string
  "exception": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "planned_order": {
    "label": "Planned order",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "start": {
    "label": "Start",
    "required": false,
    "type": "date"
  },
  "finish": {
    "label": "Finish",
    "required": false,
    "type": "date"
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "exception": {
    "label": "Exception",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "plnord",
  validation,
  rows: [] as PlnordRecord[],
  registration: ["PP","plnord","Planned orders","PP02 - Demand and Planning","Planned order*|id:PLO:120000;Material*|ref:mat;Qty|qty;Start|date;Finish|date;Type|pick:In-house,Purchase,Subcontract;Exception|pick:—,Start date in past,Reschedule in,Below safety stock;Status|st:Planned,Firmed",0,{}] as const
}
