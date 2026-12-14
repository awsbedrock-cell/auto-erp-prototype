import type { EntitySpec } from "../app/lib/validation"

export interface ProjpoRecord {
  "po": string
  "project": string
  "wbs": string
  "toolmaker": string
  "die": string
  "value": number
  "advance_paid": number
  "delivered": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "po": {
    "label": "PO",
    "required": true
  },
  "project": {
    "label": "Project",
    "required": false
  },
  "wbs": {
    "label": "WBS",
    "required": false
  },
  "toolmaker": {
    "label": "Toolmaker",
    "required": false
  },
  "die": {
    "label": "Die",
    "required": false
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "advance_paid": {
    "label": "Advance paid ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "delivered": {
    "label": "Delivered",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "projpo",
  validation,
  rows: [] as ProjpoRecord[],
  registration: ["PS","projpo","Project POs to toolmakers","PS03 - Project Execution","PO*|id:PO:4500090000;Project|ref:proj;WBS|txt;Toolmaker|ref:vend;Die|pick:Blanking die,Progressive die,Weld fixture,Checking fixture;Value ₹|money:300000:4000000;Advance paid ₹|money:0:1200000;Delivered|bool:.4;Status|st:Open,Delivered",16,{}] as const
}
