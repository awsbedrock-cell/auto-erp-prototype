import type { EntitySpec } from "../app/lib/validation"

export interface SaRecord {
  "sa_no": string
  "customer": string
  "material": string
  "customer_part_no": string
  "plant": string
  "valid_from": string
  "valid_to": string
  "price": number
  "cum_qty_received_by_oem": number
  "cum_qty_dispatched": number
  "last_schedule": string
  "release_type": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "sa_no": {
    "label": "SA no",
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
  "customer_part_no": {
    "label": "Customer part no",
    "required": false
  },
  "plant": {
    "label": "Plant",
    "required": true
  },
  "valid_from": {
    "label": "Valid from",
    "required": true,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": true,
    "type": "date"
  },
  "price": {
    "label": "Price ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "cum_qty_received_by_oem": {
    "label": "Cum. qty received by OEM",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cum_qty_dispatched": {
    "label": "Cum. qty dispatched",
    "required": false,
    "type": "number",
    "min": 0
  },
  "last_schedule": {
    "label": "Last schedule",
    "required": false
  },
  "release_type": {
    "label": "Release type",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sa",
  validation,
  rows: [] as SaRecord[],
  registration: ["SD","sa","Scheduling agreements (OEM)","SD02 - OEM Sales (Scheduling Agreement)","SA no*|id:SA:5500;Customer*|ref:cust;Material*|ref:mat;Customer part no|txt;Plant*|plant;Valid from*|date;Valid to*|date;Price ₹|money;Cum. qty received by OEM|qty;Cum. qty dispatched|qty;Last schedule|txt;Release type|pick:Forecast (LAB),JIT (FAB);Status|st:Active",0,{}] as const
}
