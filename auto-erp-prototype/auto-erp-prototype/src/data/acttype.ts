import type { EntitySpec } from "../app/lib/validation"

export interface ActtypeRecord {
  "activity": string
  "cost_centre": string
  "planned_qty_hrs": number
  "planned_rate": number
  "fixed": number
  "variable": number
  "fiscal_year": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "activity": {
    "label": "Activity",
    "required": true
  },
  "cost_centre": {
    "label": "Cost centre",
    "required": true
  },
  "planned_qty_hrs": {
    "label": "Planned qty hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "planned_rate": {
    "label": "Planned rate ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "fixed": {
    "label": "Fixed ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "variable": {
    "label": "Variable ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "fiscal_year": {
    "label": "Fiscal year",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "acttype",
  validation,
  rows: [] as ActtypeRecord[],
  registration: ["CO","acttype","Activity types and planned rates","CO01 - Controlling Master Data","Activity*|pick:MCH-PR Press machine hr,MCH-WL Weld machine hr,MCH-CN CNC machine hr,LAB Labour hr,SET Setup hr;Cost centre*|ref:cc;Planned qty hrs|qty:2000:9000;Planned rate ₹|money:180:2200;Fixed ₹|money:500000:5000000;Variable ₹|money:300000:4000000;Fiscal year|pick:2026-27;Status|st:Active",15,{}] as const
}
