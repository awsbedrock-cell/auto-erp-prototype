import type { EntitySpec } from "../app/lib/validation"

export interface JwincomeRecord {
  "jw_order": string
  "principal": string
  "operation": string
  "material_received": number
  "processed": number
  "rate": number
  "invoice": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "jw_order": {
    "label": "JW order",
    "required": true
  },
  "principal": {
    "label": "Principal",
    "required": false
  },
  "operation": {
    "label": "Operation",
    "required": false
  },
  "material_received": {
    "label": "Material received",
    "required": false,
    "type": "number",
    "min": 0
  },
  "processed": {
    "label": "Processed",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rate": {
    "label": "Rate ₹",
    "required": false,
    "type": "number",
    "min": 0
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
  key: "jwincome",
  validation,
  rows: [] as JwincomeRecord[],
  registration: ["SD","jwincome","Jobwork income (processing for others)","SD07 - Other Sales","JW order*|id:JWI-:300;Principal|ref:cust;Operation|pick:Laser cutting,Bending,Powder coat,CNC turning;Material received|qty:100:5000;Processed|qty:50:5000;Rate ₹|num:2:40:2;Invoice|doc:INV;Status|st:Open,Closed",12,{}] as const
}
