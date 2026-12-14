import type { EntitySpec } from "../app/lib/validation"

export interface EwbRecord {
  "ewb_no": string
  "invoice": string
  "from_pincode": string
  "to_pincode": string
  "distance_km": number
  "vehicle": string
  "mode": string
  "generated_on": string
  "valid_to": string
  "part_b_updated": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "ewb_no": {
    "label": "EWB no",
    "required": true
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "from_pincode": {
    "label": "From pincode",
    "required": false
  },
  "to_pincode": {
    "label": "To pincode",
    "required": false
  },
  "distance_km": {
    "label": "Distance km",
    "required": false,
    "type": "number",
    "min": 0
  },
  "vehicle": {
    "label": "Vehicle",
    "required": false
  },
  "mode": {
    "label": "Mode",
    "required": false
  },
  "generated_on": {
    "label": "Generated on",
    "required": false,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "part_b_updated": {
    "label": "Part-B updated",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "ewb",
  validation,
  rows: [] as EwbRecord[],
  registration: ["SD","ewb","E-way bills","SD05 - Billing","EWB no*|id:EWB:3412000000;Invoice|txt;From pincode|pick:122051,410501;To pincode|pick:122015,411018,382170,410501,602105,301707;Distance km|qty:10:1600;Vehicle|txt;Mode|pick:Road,Rail;Generated on|date:-15:0;Valid to|date:-2:8;Part-B updated|bool:.9;Status|st:Active,Expired,Cancelled",30,{}] as const
}
