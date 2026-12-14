import type { EntitySpec } from "../app/lib/validation"

export interface PpmRecord {
  "month": string
  "partner": string
  "type": string
  "supplied_qty": number
  "rejected_qty": number
  "ppm": number
  "target_ppm": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "month": {
    "label": "Month",
    "required": true
  },
  "partner": {
    "label": "Partner",
    "required": false
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "supplied_qty": {
    "label": "Supplied qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rejected_qty": {
    "label": "Rejected qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "ppm": {
    "label": "PPM",
    "required": false,
    "type": "number",
    "min": 0
  },
  "target_ppm": {
    "label": "Target PPM",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "ppm",
  validation,
  rows: [] as PpmRecord[],
  registration: ["QM","ppm","Customer and supplier PPM","QM08 - Quality Reports","Month*|pick:Sep-26,Oct-26,Nov-26;Partner|pick:Maruti Suzuki,Tata Motors,M&M,Hyundai,Shree Ganesh Steel,Precision Fasteners,Ratan Electroplaters;Type|pick:Customer,Supplier;Supplied qty|qty:20000:600000;Rejected qty|qty:0:900;PPM|qty:0:1800;Target PPM|qty:50:1000;Status|st:OK,Above target",36,{}] as const
}
