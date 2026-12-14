import type { EntitySpec } from "../app/lib/validation"

export interface InvRecord {
  "invoice_no": string
  "type": string
  "customer": string
  "delivery": string
  "material": string
  "qty": number
  "taxable_value": number
  "gst": number
  "total": number
  "invoice_date": string
  "irn": string
  "ack_no": string
  "e_way_bill": string
  "ewb_valid_to": string
  "accounting_doc": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "invoice_no": {
    "label": "Invoice no",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "delivery": {
    "label": "Delivery",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "taxable_value": {
    "label": "Taxable value",
    "required": false,
    "type": "money",
    "min": 0
  },
  "gst": {
    "label": "GST",
    "required": false,
    "type": "money",
    "min": 0
  },
  "total": {
    "label": "Total",
    "required": false,
    "type": "money",
    "min": 0
  },
  "invoice_date": {
    "label": "Invoice date",
    "required": false,
    "type": "date"
  },
  "irn": {
    "label": "IRN",
    "required": false
  },
  "ack_no": {
    "label": "Ack no",
    "required": false
  },
  "e_way_bill": {
    "label": "E-way bill",
    "required": false
  },
  "ewb_valid_to": {
    "label": "EWB valid to",
    "required": false,
    "type": "date"
  },
  "accounting_doc": {
    "label": "Accounting doc",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "inv",
  validation,
  rows: [] as InvRecord[],
  registration: ["SD","inv","Billing documents","SD05 - Billing","Invoice no*|id:INV:2600000;Type|pick:Tax invoice,Supplementary invoice,Export invoice,Debit memo,Credit memo,Scrap invoice,Tool invoice;Customer*|ref:cust;Delivery|txt;Material|ref:mat;Qty|qty;Taxable value|money;GST|money;Total|money;Invoice date|date;IRN|txt;Ack no|txt;E-way bill|txt;EWB valid to|date;Accounting doc|txt;Status|st:Posted,Cancelled",0,{}] as const
}
