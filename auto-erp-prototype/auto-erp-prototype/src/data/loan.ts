import type { EntitySpec } from "../app/lib/validation"

export interface LoanRecord {
  "facility": string
  "bank": string
  "type": string
  "sanctioned": number
  "outstanding": number
  "rate": number
  "next_emi": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "facility": {
    "label": "Facility",
    "required": true
  },
  "bank": {
    "label": "Bank",
    "required": false
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "sanctioned": {
    "label": "Sanctioned ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "outstanding": {
    "label": "Outstanding ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "rate": {
    "label": "Rate %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "next_emi": {
    "label": "Next EMI",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "loan",
  validation,
  rows: [] as LoanRecord[],
  registration: ["FI","loan","Term loans and working capital","FI04 - General Ledger","Facility*|id:LN-:10;Bank|ref:bank;Type|pick:Term loan,Cash credit,PCFC,LC limit;Sanctioned ₹|money:20000000:150000000;Outstanding ₹|money:5000000:100000000;Rate %|num:8.5:10.5:2;Next EMI|date:1:30;Status|st:Active",5,{}] as const
}
