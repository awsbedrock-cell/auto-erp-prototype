import type { EntitySpec } from "../app/lib/validation"

export interface ProdplanRecord {
  "date": string
  "shift": string
  "work_centre": string
  "material": string
  "plan_qty": number
  "die": string
  "operator": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "date": {
    "label": "Date",
    "required": true,
    "type": "date"
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "work_centre": {
    "label": "Work centre",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "plan_qty": {
    "label": "Plan qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "die": {
    "label": "Die",
    "required": false
  },
  "operator": {
    "label": "Operator",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "prodplan",
  validation,
  rows: [] as ProdplanRecord[],
  registration: ["PP","prodplan","Daily production plan","PP02 - Demand and Planning","Date*|date:0:6;Shift|pick:A,B,C;Work centre*|ref:wc;Material*|ref:mat;Plan qty|qty:500:6000;Die|txt;Operator|person;Status|st:Planned,In process,Completed",36,{}] as const
}
