import type { EntitySpec } from "../app/lib/validation"

export interface GateRecord {
  "gate_entry": string
  "direction": string
  "vehicle_no": string
  "driver": string
  "vendor_customer": string
  "doc_ref": string
  "weighbridge_gross_kg": number
  "tare_kg": number
  "net_kg": number
  "in_time": string
  "out_time": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "gate_entry": {
    "label": "Gate entry",
    "required": true
  },
  "direction": {
    "label": "Direction",
    "required": false
  },
  "vehicle_no": {
    "label": "Vehicle no",
    "required": true
  },
  "driver": {
    "label": "Driver",
    "required": false
  },
  "vendor_customer": {
    "label": "Vendor / customer",
    "required": false
  },
  "doc_ref": {
    "label": "Doc ref",
    "required": false
  },
  "weighbridge_gross_kg": {
    "label": "Weighbridge gross kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "tare_kg": {
    "label": "Tare kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "net_kg": {
    "label": "Net kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "in_time": {
    "label": "In time",
    "required": false
  },
  "out_time": {
    "label": "Out time",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "gate",
  validation,
  rows: [] as GateRecord[],
  registration: ["MM","gate","Gate entries","MM06 - Inventory Management","Gate entry*|id:GE:910000;Direction|pick:Inward,Outward,Returnable out,Returnable in;Vehicle no*|pick:HR55AK4410,HR26DQ1182,MH14GH7781,HR38X9921,DL1LT4420,MH12KQ0099;Driver|person;Vendor / customer|txt;Doc ref|txt;Weighbridge gross kg|qty:9000:28000;Tare kg|qty:6000:9000;Net kg|qty:2000:19000;In time|time;Out time|time;Status|st:Open,Closed",40,{}] as const
}
