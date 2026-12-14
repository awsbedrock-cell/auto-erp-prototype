import type { EntitySpec } from "../app/lib/validation"

export interface DieRecord {
  "die_no": string
  "description": string
  "material": string
  "work_centre": string
  "type": string
  "ownership": string
  "stroke_life": number
  "strokes_since_pm": number
  "total_strokes": number
  "pm_interval_strokes": number
  "last_pm": string
  "location": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "die_no": {
    "label": "Die no",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "ownership": {
    "label": "Ownership",
    "required": false
  },
  "stroke_life": {
    "label": "Stroke life",
    "required": false,
    "type": "number",
    "min": 0
  },
  "strokes_since_pm": {
    "label": "Strokes since PM",
    "required": false,
    "type": "number",
    "min": 0
  },
  "total_strokes": {
    "label": "Total strokes",
    "required": false,
    "type": "number",
    "min": 0
  },
  "pm_interval_strokes": {
    "label": "PM interval strokes",
    "required": false,
    "type": "number",
    "min": 0
  },
  "last_pm": {
    "label": "Last PM",
    "required": false,
    "type": "date"
  },
  "location": {
    "label": "Location",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "die",
  validation,
  rows: [] as DieRecord[],
  registration: ["PP","die","Dies and fixtures","PP04 - Tooling on Shop Floor","Die no*|id:D:0;Description*|txt;Material|ref:mat;Work centre|ref:wc;Type|pick:Blanking,Progressive,Piercing,Forming,Bending,Weld fixture;Ownership|pick:Own,Customer-owned;Stroke life|qty;Strokes since PM|qty;Total strokes|qty;PM interval strokes|qty;Last PM|date;Location|txt;Status|st:In use,In maintenance,Idle",0,{}] as const
}
