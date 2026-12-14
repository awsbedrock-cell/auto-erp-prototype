import type { EntitySpec } from "../app/lib/validation"

export interface ReworkRecord {
  "rework_order": string
  "material": string
  "qty": number
  "defect": string
  "source_order": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "rework_order": {
    "label": "Rework order",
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
  "defect": {
    "label": "Defect",
    "required": false
  },
  "source_order": {
    "label": "Source order",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "rework",
  validation,
  rows: [] as ReworkRecord[],
  registration: ["PP","rework","Rework orders","PP03 - Production Execution","Rework order*|id:RWK:8000;Material*|ref:mat;Qty|qty:20:600;Defect|pick:Burr,Dimension NG,Weld spatter,Plating defect;Source order|ref:prd;Status|st:Open,Completed",12,{}] as const
}
