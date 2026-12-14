import type { EntitySpec } from "../app/lib/validation"

export interface ArinvRecord {
  "doc_no": string
  "customer": string
  "invoice": string
  "invoice_date": string
  "amount": number
  "received": number
  "deduction": number
  "balance": number
  "due_date": string
  "days_overdue": number
  "bucket": string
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
  "customer": {
    "label": "Customer",
    "required": true
  },
  "invoice": {
    "label": "Invoice",
    "required": false
  },
  "invoice_date": {
    "label": "Invoice date",
    "required": false,
    "type": "date"
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "received": {
    "label": "Received ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "deduction": {
    "label": "Deduction ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "balance": {
    "label": "Balance ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "due_date": {
    "label": "Due date",
    "required": false,
    "type": "date"
  },
  "days_overdue": {
    "label": "Days overdue",
    "required": false,
    "type": "number",
    "min": 0
  },
  "bucket": {
    "label": "Bucket",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "arinv",
  validation,
  rows: [] as ArinvRecord[],
  registration: ["FI","arinv","Customer open items (AR)","FI03 - Accounts Receivable","Doc no*|id:9000:100000;Customer*|ref:cust;Invoice|txt;Invoice date|date;Amount ₹|money;Received ₹|money;Deduction ₹|money;Balance ₹|money;Due date|date;Days overdue|qty;Bucket|pick:Not due,0-30,31-60,61-90,>90;Status|st:Open,Cleared,Partial",0,{}] as const
}
