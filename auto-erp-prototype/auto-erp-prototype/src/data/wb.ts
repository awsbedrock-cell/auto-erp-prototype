import type { EntitySpec } from "../app/lib/validation"

export interface WbRecord {
  "slip": string
  "gate_entry": string
  "gross_kg": number
  "tare_kg": number
  "net_kg": number
  "challan_kg": number
  "variance": number
  "tolerance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "slip": {
    "label": "Slip",
    "required": true
  },
  "gate_entry": {
    "label": "Gate entry",
    "required": false
  },
  "gross_kg": {
    "label": "Gross kg",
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
  "challan_kg": {
    "label": "Challan kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "variance": {
    "label": "Variance %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "tolerance": {
    "label": "Tolerance %",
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
  key: "wb",
  validation,
  rows: [] as WbRecord[],
  registration: ["MM","wb","Weighbridge slips","MM06 - Inventory Management","Slip*|id:WB:44000;Gate entry|ref:gate;Gross kg|qty:9000:28000;Tare kg|qty:6000:9000;Net kg|qty:2000:19000;Challan kg|qty:2000:19000;Variance %|num:-1.5:1.5:2;Tolerance %|num:0.5:0.5:1;Status|st:Within tolerance,Out of tolerance",30,{}] as const
}
