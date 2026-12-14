import type { EntitySpec } from "../app/lib/validation"

export interface SuppcompRecord {
  "complaint": string
  "vendor": string
  "material": string
  "defect": string
  "qty": number
  "debit": number
  "supplier_8d": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "complaint": {
    "label": "Complaint",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "defect": {
    "label": "Defect",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "debit": {
    "label": "Debit ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "supplier_8d": {
    "label": "Supplier 8D",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "suppcomp",
  validation,
  rows: [] as SuppcompRecord[],
  registration: ["QM","suppcomp","Supplier complaints and 8D","QM02 - Incoming Quality","Complaint*|id:SC-:800;Vendor*|ref:vend;Material|ref:mat;Defect|ref:defcode;Qty|qty:10:3000;Debit ₹|money:0:200000;Supplier 8D|pick:Received,Pending,Overdue;Status|st:Open,Closed",16,{}] as const
}
