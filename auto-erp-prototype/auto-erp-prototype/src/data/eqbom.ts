import type { EntitySpec } from "../app/lib/validation"

export interface EqbomRecord {
  "equipment": string
  "spare": string
  "qty": number
  "critical_spare": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "spare": {
    "label": "Spare",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "critical_spare": {
    "label": "Critical spare",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "eqbom",
  validation,
  rows: [] as EqbomRecord[],
  registration: ["PM","eqbom","Equipment BOM (spares)","PM01 - Maintenance Master Data","Equipment*|ref:eq;Spare*|ref:mat;Qty|qty:1:4;Critical spare|bool:.4;Status|st:Active",24,{}] as const
}
