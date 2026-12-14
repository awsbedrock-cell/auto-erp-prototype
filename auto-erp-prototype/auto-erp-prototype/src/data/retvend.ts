import type { EntitySpec } from "../app/lib/validation"

export interface RetvendRecord {
  "return": string
  "vendor": string
  "material": string
  "qty": number
  "reason": string
  "debit_note": string
  "gate_pass": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "return": {
    "label": "Return",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "debit_note": {
    "label": "Debit note",
    "required": false
  },
  "gate_pass": {
    "label": "Gate pass",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "retvend",
  validation,
  rows: [] as RetvendRecord[],
  registration: ["MM","retvend","Returns to vendor","MM06 - Inventory Management","Return*|id:RTV-:200;Vendor*|ref:vend;Material*|ref:mat;Qty|qty:50:2000;Reason|pick:Incoming rejection,Excess supply,Wrong material;Debit note|doc:DN;Gate pass|doc:GP;Status|st:Open,Returned,Debited",16,{}] as const
}
