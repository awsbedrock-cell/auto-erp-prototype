import type { EntitySpec } from "../app/lib/validation"

export interface MicRecord {
  "char": string
  "description": string
  "type": string
  "lsl": number
  "target": number
  "usl": number
  "unit": string
  "gauge": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "char": {
    "label": "Char.",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "lsl": {
    "label": "LSL",
    "required": false,
    "type": "number",
    "min": 0
  },
  "target": {
    "label": "Target",
    "required": false,
    "type": "number",
    "min": 0
  },
  "usl": {
    "label": "USL",
    "required": false,
    "type": "number",
    "min": 0
  },
  "unit": {
    "label": "Unit",
    "required": false
  },
  "gauge": {
    "label": "Gauge",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mic",
  validation,
  rows: [] as MicRecord[],
  registration: ["QM","mic","Inspection characteristics","QM01 - Quality Master Data","Char.*|id:MIC-:100;Description*|pick:Hole diameter,Overall length,Flatness,Bend angle,Coating thickness,Hardness HRC,Weld nugget dia,Salt spray hrs,Burr height,Thread go/no-go;Type|pick:Quantitative,Qualitative;LSL|num:0:10:2;Target|num:5:50:2;USL|num:10:60:2;Unit|pick:mm,µm,HRC,°,hrs;Gauge|ref:gauge;Status|st:Active",30,{}] as const
}
