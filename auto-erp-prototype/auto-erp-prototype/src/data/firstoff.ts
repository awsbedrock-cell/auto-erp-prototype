import type { EntitySpec } from "../app/lib/validation"

export interface FirstoffRecord {
  "entry": string
  "order": string
  "work_centre": string
  "type": string
  "date": string
  "shift": string
  "result": string
  "approved_by": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "entry": {
    "label": "Entry",
    "required": true
  },
  "order": {
    "label": "Order",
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
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "result": {
    "label": "Result",
    "required": false
  },
  "approved_by": {
    "label": "Approved by",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "firstoff",
  validation,
  rows: [] as FirstoffRecord[],
  registration: ["QM","firstoff","First-off / last-off approvals","QM04 - In-Process Quality","Entry*|id:FO-:7000;Order|ref:prd;Work centre|ref:wc;Type|pick:First-off,Last-off;Date|date:-10:0;Shift|pick:A,B,C;Result|pick:OK,NG;Approved by|person;Status|st:Approved,Pending,Rejected",40,{}] as const
}
