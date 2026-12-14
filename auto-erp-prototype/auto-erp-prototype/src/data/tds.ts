import type { EntitySpec } from "../app/lib/validation"

export interface TdsRecord {
  "entry": string
  "vendor": string
  "section": string
  "base": number
  "tds": number
  "challan": string
  "quarter": string
  "certificate_16a": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "entry": {
    "label": "Entry",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "section": {
    "label": "Section",
    "required": false
  },
  "base": {
    "label": "Base ₹",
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
  "challan": {
    "label": "Challan",
    "required": false
  },
  "quarter": {
    "label": "Quarter",
    "required": false
  },
  "certificate_16a": {
    "label": "Certificate (16A)",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "tds",
  validation,
  rows: [] as TdsRecord[],
  registration: ["FI","tds","TDS deducted","FI07 - Taxation","Entry*|id:TDS-:5000;Vendor*|ref:vend;Section|pick:194C,194J,194Q,194I;Base ₹|money:30000:6000000;TDS ₹|money:300:120000;Challan|doc:CHL;Quarter|pick:Q3 FY27;Certificate (16A)|pick:Issued,Pending;Status|st:Deposited,Pending",30,{}] as const
}
