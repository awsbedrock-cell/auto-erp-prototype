import type { EntitySpec } from "../app/lib/validation"

export interface JwcRecord {
  "challan_no": string
  "jobworker": string
  "subcon_po": string
  "material": string
  "batch": string
  "qty_sent": number
  "qty_received": number
  "scrap_at_jobworker": number
  "balance": number
  "sent_on": string
  "due_back_1_yr": string
  "days_out": number
  "value": number
  "itc_04_quarter": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "challan_no": {
    "label": "Challan no",
    "required": true
  },
  "jobworker": {
    "label": "Jobworker",
    "required": true
  },
  "subcon_po": {
    "label": "Subcon PO",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "qty_sent": {
    "label": "Qty sent",
    "required": true,
    "type": "number",
    "min": 0
  },
  "qty_received": {
    "label": "Qty received",
    "required": false,
    "type": "number",
    "min": 0
  },
  "scrap_at_jobworker": {
    "label": "Scrap at jobworker",
    "required": false,
    "type": "number",
    "min": 0
  },
  "balance": {
    "label": "Balance",
    "required": false,
    "type": "number",
    "min": 0
  },
  "sent_on": {
    "label": "Sent on",
    "required": true,
    "type": "date"
  },
  "due_back_1_yr": {
    "label": "Due back (1 yr)",
    "required": false,
    "type": "date"
  },
  "days_out": {
    "label": "Days out",
    "required": false,
    "type": "number",
    "min": 0
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "itc_04_quarter": {
    "label": "ITC-04 quarter",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "jwc",
  validation,
  rows: [] as JwcRecord[],
  registration: ["MM","jwc","Jobwork challans (ITC-04)","MM04 - Subcontracting / Jobwork","Challan no*|id:JWC:26000;Jobworker*|ref:vend;Subcon PO|txt;Material*|ref:mat;Batch|txt;Qty sent*|qty;Qty received|qty;Scrap at jobworker|qty;Balance|qty;Sent on*|date;Due back (1 yr)|date;Days out|qty;Value ₹|money;ITC-04 quarter|txt;Status|st:Open,Partial,Closed,Overdue",0,{}] as const
}
