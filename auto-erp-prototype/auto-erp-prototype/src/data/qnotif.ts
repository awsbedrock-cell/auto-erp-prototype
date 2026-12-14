import type { EntitySpec } from "../app/lib/validation"

export interface QnotifRecord {
  "notification": string
  "type": string
  "partner": string
  "material": string
  "defect": string
  "qty_affected": number
  "8d": string
  "priority": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "notification": {
    "label": "Notification",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "partner": {
    "label": "Partner",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "defect": {
    "label": "Defect",
    "required": false
  },
  "qty_affected": {
    "label": "Qty affected",
    "required": false,
    "type": "number",
    "min": 0
  },
  "8d": {
    "label": "8D",
    "required": false
  },
  "priority": {
    "label": "Priority",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "qnotif",
  validation,
  rows: [] as QnotifRecord[],
  registration: ["QM","qnotif","Quality notifications","QM06 - Customer Quality","Notification*|id:QN:200000;Type|pick:Q1 Customer complaint,Q2 Supplier complaint,Q3 Internal;Partner|txt;Material*|ref:mat;Defect|ref:defcode;Qty affected|qty:5:2000;8D|txt;Priority|pick:High,Medium,Low;Status|st:Open,In process,Closed",30,{}] as const
}
