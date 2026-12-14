import type { EntitySpec } from "../app/lib/validation"

export interface PiRecord {
  "pi_doc": string
  "storage_loc": string
  "material": string
  "book_qty": number
  "counted_qty": number
  "difference": number
  "diff_value": number
  "count_date": string
  "recount": string
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "pi_doc": {
    "label": "PI doc",
    "required": true
  },
  "storage_loc": {
    "label": "Storage loc",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "book_qty": {
    "label": "Book qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "counted_qty": {
    "label": "Counted qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "difference": {
    "label": "Difference",
    "required": false,
    "type": "number",
    "min": 0
  },
  "diff_value": {
    "label": "Diff. value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "count_date": {
    "label": "Count date",
    "required": false,
    "type": "date"
  },
  "recount": {
    "label": "Recount",
    "required": false
  },
  "approval": {
    "label": "Approval",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pi",
  validation,
  rows: [] as PiRecord[],
  registration: ["MM","pi","Physical inventory / cycle count","MM06 - Inventory Management","PI doc*|id:PID:1000;Storage loc|ref:sloc;Material*|ref:mat;Book qty|qty:100:9000;Counted qty|qty:100:9000;Difference|num:-300:300;Diff. value ₹|money:0:80000;Count date|date:-30:0;Recount|bool:.2;Approval|st:Approved,Pending;Status|st:Posted,Counted,Open",24,{}] as const
}
