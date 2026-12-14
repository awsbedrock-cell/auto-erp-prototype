import type { EntitySpec } from "../app/lib/validation"

export interface RetordRecord {
  "return_no": string
  "customer": string
  "material": string
  "ref_invoice": string
  "qty_returned": number
  "reason": string
  "decision": string
  "credit_note": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "return_no": {
    "label": "Return no",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "ref_invoice": {
    "label": "Ref invoice",
    "required": false
  },
  "qty_returned": {
    "label": "Qty returned",
    "required": false,
    "type": "number",
    "min": 0
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "decision": {
    "label": "Decision",
    "required": false
  },
  "credit_note": {
    "label": "Credit note",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "retord",
  validation,
  rows: [] as RetordRecord[],
  registration: ["SD","retord","Return orders (OEM rejections)","SD06 - Returns and Rejections","Return no*|id:RET:60000;Customer*|ref:cust;Material*|ref:mat;Ref invoice|doc:INV;Qty returned|qty:10:600;Reason|pick:Dimension NG,Burr,Weld crack,Plating peel-off,Wrong part,Transit damage;Decision|pick:Rework,Scrap,Return to stock,Debit vendor;Credit note|doc:CN;Status|st:Open,Inspected,Closed",20,{}] as const
}
