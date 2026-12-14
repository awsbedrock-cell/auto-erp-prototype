import type { EntitySpec } from "../app/lib/validation"

export interface MvtRecord {
  "mat_doc": string
  "movement_type": string
  "material": string
  "qty": number
  "batch": string
  "from_sloc": string
  "to_sloc": string
  "posting_date": string
  "reference": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "mat_doc": {
    "label": "Mat. doc",
    "required": true
  },
  "movement_type": {
    "label": "Movement type",
    "required": false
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
  "batch": {
    "label": "Batch",
    "required": false
  },
  "from_sloc": {
    "label": "From SLoc",
    "required": false
  },
  "to_sloc": {
    "label": "To SLoc",
    "required": false
  },
  "posting_date": {
    "label": "Posting date",
    "required": false,
    "type": "date"
  },
  "reference": {
    "label": "Reference",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mvt",
  validation,
  rows: [] as MvtRecord[],
  registration: ["MM","mvt","Material documents (movements)","MM06 - Inventory Management","Mat. doc*|id:49000:0;Movement type|pick:101 GR,261 GI to order,311 Transfer,321 QI→Unrestricted,122 Return to vendor,541 To subcontractor,543 Consumed at jobworker,551 Scrap,601 GI delivery,701 Inventory diff.;Material*|ref:mat;Qty|qty:10:8000;Batch|doc:B;From SLoc|ref:sloc;To SLoc|ref:sloc;Posting date|date:-20:0;Reference|doc:REF;Status|st:Posted",80,{}] as const
}
