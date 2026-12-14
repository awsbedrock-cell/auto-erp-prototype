import type { EntitySpec } from "../app/lib/validation"

export interface TredsRecord {
  "bill": string
  "customer": string
  "platform": string
  "invoice_value": number
  "discount_rate": number
  "funded": number
  "funded_on": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "bill": {
    "label": "Bill",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "platform": {
    "label": "Platform",
    "required": false
  },
  "invoice_value": {
    "label": "Invoice value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "discount_rate": {
    "label": "Discount rate %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "funded": {
    "label": "Funded ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "funded_on": {
    "label": "Funded on",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "treds",
  validation,
  rows: [] as TredsRecord[],
  registration: ["FI","treds","Bill discounting / TReDS","FI03 - Accounts Receivable","Bill*|id:TRD-:100;Customer*|ref:cust;Platform|pick:RXIL,M1xchange,Invoicemart,Bank BD;Invoice value ₹|money:500000:9000000;Discount rate %|num:7:10:2;Funded ₹|money:450000:8800000;Funded on|date:-60:0;Status|st:Funded,Pending",10,{}] as const
}
