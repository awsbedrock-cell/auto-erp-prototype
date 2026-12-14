import type { EntitySpec } from "../app/lib/validation"

export interface ReceiptRecord {
  "receipt": string
  "customer": string
  "value_date": string
  "bank": string
  "utr": string
  "amount": number
  "invoices_cleared": number
  "auto_matched": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "receipt": {
    "label": "Receipt",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "value_date": {
    "label": "Value date",
    "required": false,
    "type": "date"
  },
  "bank": {
    "label": "Bank",
    "required": false
  },
  "utr": {
    "label": "UTR",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "invoices_cleared": {
    "label": "Invoices cleared",
    "required": false,
    "type": "number",
    "min": 0
  },
  "auto_matched": {
    "label": "Auto-matched",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "receipt",
  validation,
  rows: [] as ReceiptRecord[],
  registration: ["FI","receipt","Customer receipts","FI03 - Accounts Receivable","Receipt*|id:RCPT-:4000;Customer*|ref:cust;Value date|date:-30:0;Bank|ref:bank;UTR|doc:UTR;Amount ₹|money:500000:25000000;Invoices cleared|qty:2:40;Auto-matched|bool:.8;Status|st:Cleared,Partial,On account",30,{}] as const
}
