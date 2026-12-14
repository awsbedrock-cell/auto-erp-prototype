import type { EntitySpec } from "../app/lib/validation"

export interface DnRecord {
  "debit_note": string
  "vendor": string
  "reason": string
  "ref_doc": string
  "amount": number
  "gst": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "debit_note": {
    "label": "Debit note",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "ref_doc": {
    "label": "Ref doc",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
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
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "dn",
  validation,
  rows: [] as DnRecord[],
  registration: ["FI","dn","Debit notes to vendors","FI02 - Accounts Payable","Debit note*|id:DN:7000;Vendor*|ref:vend;Reason|pick:Incoming rejection,Short supply,OEM penalty pass-through,Rate difference,Warranty recovery;Ref doc|doc:GRN;Amount ₹|money:5000:400000;GST ₹|money:900:72000;Status|st:Posted,Draft",24,{}] as const
}
