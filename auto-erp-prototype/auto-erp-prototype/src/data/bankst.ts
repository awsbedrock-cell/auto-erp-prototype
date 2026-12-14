import type { EntitySpec } from "../app/lib/validation"

export interface BankstRecord {
  "line": string
  "house_bank": string
  "value_date": string
  "narration": string
  "debit": number
  "credit": number
  "matched_doc": string
  "rule": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "line": {
    "label": "Line",
    "required": true
  },
  "house_bank": {
    "label": "House bank",
    "required": false
  },
  "value_date": {
    "label": "Value date",
    "required": false,
    "type": "date"
  },
  "narration": {
    "label": "Narration",
    "required": false
  },
  "debit": {
    "label": "Debit ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "credit": {
    "label": "Credit ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "matched_doc": {
    "label": "Matched doc",
    "required": false
  },
  "rule": {
    "label": "Rule",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "bankst",
  validation,
  rows: [] as BankstRecord[],
  registration: ["FI","bankst","Bank statement lines","FI05 - Cash and Bank","Line*|id:BS-:1;House bank|ref:bank;Value date|date:-15:0;Narration|pick:NEFT CR MARUTI SUZUKI,RTGS CR TATA MOTORS,NEFT DR SHREE GANESH,BANK CHARGES,INT ON CC,RTGS CR M&M,NEFT DR SAI ROAD;Debit ₹|money:0:900000;Credit ₹|money:0:20000000;Matched doc|doc:DOC;Rule|pick:Customer UTR match,Vendor payment ref,Bank charges rule,Manual;Status|st:Matched,Open",40,{}] as const
}
