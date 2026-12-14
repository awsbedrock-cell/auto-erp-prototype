import type { EntitySpec } from "../app/lib/validation"

export interface VsaRecord {
  "vendor_sa": string
  "vendor": string
  "material": string
  "target_qty": number
  "released_qty": number
  "received_qty": number
  "price": number
  "valid_to": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "vendor_sa": {
    "label": "Vendor SA",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "target_qty": {
    "label": "Target qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "released_qty": {
    "label": "Released qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "received_qty": {
    "label": "Received qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "price": {
    "label": "Price ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "vsa",
  validation,
  rows: [] as VsaRecord[],
  registration: ["MM","vsa","Vendor scheduling agreements","MM02 - Direct Material Procurement","Vendor SA*|id:VSA:5500000;Vendor*|ref:vend;Material*|ref:mat;Target qty|qty:50000:500000;Released qty|qty:5000:300000;Received qty|qty:4000:280000;Price ₹|money:1:90;Valid to|date:60:300;Status|st:Active",18,{}] as const
}
