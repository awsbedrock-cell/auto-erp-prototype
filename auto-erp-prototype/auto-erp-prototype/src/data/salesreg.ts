import type { EntitySpec } from "../app/lib/validation"

export interface SalesregRecord {
  "month": string
  "customer": string
  "invoices": number
  "qty": number
  "taxable": number
  "gst": number
  "returns": number
  "net": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "month": {
    "label": "Month",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "invoices": {
    "label": "Invoices",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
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
  "returns": {
    "label": "Returns ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "net": {
    "label": "Net ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "salesreg",
  validation,
  rows: [] as SalesregRecord[],
  registration: ["SD","salesreg","Sales register (OEM-wise)","SD08 - Sales Reports","Month*|pick:Sep-26,Oct-26,Nov-26;Customer*|ref:cust;Invoices|qty:10:300;Qty|qty:2000:90000;Taxable ₹|money:500000:40000000;GST ₹|money:90000:7200000;Returns ₹|money:0:400000;Net ₹|money:500000:40000000;Status|st:Final",36,{}] as const
}
