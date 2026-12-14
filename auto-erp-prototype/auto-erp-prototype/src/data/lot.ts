import type { EntitySpec } from "../app/lib/validation"

export interface LotRecord {
  "lot_no": string
  "origin": string
  "material": string
  "vendor": string
  "batch": string
  "lot_qty": number
  "sample_size": number
  "defects": number
  "mill_tc": string
  "usage_decision": string
  "decided_by": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "lot_no": {
    "label": "Lot no",
    "required": true
  },
  "origin": {
    "label": "Origin",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "lot_qty": {
    "label": "Lot qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "sample_size": {
    "label": "Sample size",
    "required": false,
    "type": "number",
    "min": 0
  },
  "defects": {
    "label": "Defects",
    "required": false,
    "type": "number",
    "min": 0
  },
  "mill_tc": {
    "label": "Mill TC",
    "required": false
  },
  "usage_decision": {
    "label": "Usage decision",
    "required": false
  },
  "decided_by": {
    "label": "Decided by",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "lot",
  validation,
  rows: [] as LotRecord[],
  registration: ["QM","lot","Inspection lots","QM02 - Incoming Quality","Lot no*|id:IL:890000;Origin|pick:01 GR,04 Production,10 PDI,05 Jobwork;Material*|ref:mat;Vendor|ref:vend;Batch|txt;Lot qty|qty;Sample size|qty;Defects|qty;Mill TC|pick:Verified,Pending,Mismatch;Usage decision|st:Accepted,Rejected,Pending,Accepted with deviation;Decided by|person;Status|st:Open,Closed",0,{}] as const
}
