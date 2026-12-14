import type { EntitySpec } from "../app/lib/validation"

export interface GrnRecord {
  "grn_no": string
  "gate_entry": string
  "po": string
  "vendor": string
  "material": string
  "qty_received": number
  "challan_qty": number
  "batch": string
  "stock_type": string
  "inspection_lot": string
  "posting_date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "grn_no": {
    "label": "GRN no",
    "required": true
  },
  "gate_entry": {
    "label": "Gate entry",
    "required": false
  },
  "po": {
    "label": "PO",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty_received": {
    "label": "Qty received",
    "required": false,
    "type": "number",
    "min": 0
  },
  "challan_qty": {
    "label": "Challan qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "stock_type": {
    "label": "Stock type",
    "required": false
  },
  "inspection_lot": {
    "label": "Inspection lot",
    "required": false
  },
  "posting_date": {
    "label": "Posting date",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "grn",
  validation,
  rows: [] as GrnRecord[],
  registration: ["MM","grn","Goods receipts (GRN)","MM06 - Inventory Management","GRN no*|id:GRN:5000900000;Gate entry|ref:gate;PO|ref:po;Vendor*|ref:vend;Material*|ref:mat;Qty received|qty:100:15000;Challan qty|qty:100:15000;Batch|txt;Stock type|pick:Quality,Unrestricted;Inspection lot|txt;Posting date|date:-30:0;Status|st:Posted,Reversed",40,{}] as const
}
