import type { EntitySpec } from "../app/lib/validation"

export interface ApinvRecord {
  "doc_no": string
  "type": string
  "vendor": string
  "vendor_invoice_no": string
  "invoice_date": string
  "po": string
  "taxable": number
  "gst": number
  "tds": number
  "net_payable": number
  "due_date": string
  "msme": string
  "days_to_45": number
  "block": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "doc_no": {
    "label": "Doc no",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "vendor_invoice_no": {
    "label": "Vendor invoice no",
    "required": false
  },
  "invoice_date": {
    "label": "Invoice date",
    "required": false,
    "type": "date"
  },
  "po": {
    "label": "PO",
    "required": false
  },
  "taxable": {
    "label": "Taxable ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "gst": {
    "label": "GST ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "tds": {
    "label": "TDS ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "net_payable": {
    "label": "Net payable ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "due_date": {
    "label": "Due date",
    "required": false,
    "type": "date"
  },
  "msme": {
    "label": "MSME",
    "required": false
  },
  "days_to_45": {
    "label": "Days to 45",
    "required": false,
    "type": "number",
    "min": 0
  },
  "block": {
    "label": "Block",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "apinv",
  validation,
  rows: [] as ApinvRecord[],
  registration: ["FI","apinv","Vendor invoices (AP)","FI02 - Accounts Payable","Doc no*|id:5100:600000;Type|pick:PO invoice (3-way),Jobwork bill,Service bill,Import bill,Capex / tooling,Freight,Non-PO expense;Vendor*|ref:vend;Vendor invoice no|doc:VI;Invoice date|date;PO|txt;Taxable ₹|money;GST ₹|money;TDS ₹|money;Net payable ₹|money;Due date|date;MSME|pick:Micro,Small,Medium,Not MSME;Days to 45|qty;Block|pick:—,Price variance,Qty variance,Quality;Status|st:Posted,Blocked,Paid,Parked",0,{}] as const
}
