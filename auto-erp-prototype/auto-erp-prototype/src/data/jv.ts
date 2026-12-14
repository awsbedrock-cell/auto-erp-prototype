import type { EntitySpec } from "../app/lib/validation"

export interface JvRecord {
  "jv_no": string
  "type": string
  "posting_date": string
  "debit_gl": string
  "credit_gl": string
  "amount": number
  "narration": string
  "maker": string
  "checker": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "jv_no": {
    "label": "JV no",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "posting_date": {
    "label": "Posting date",
    "required": false,
    "type": "date"
  },
  "debit_gl": {
    "label": "Debit GL",
    "required": false
  },
  "credit_gl": {
    "label": "Credit GL",
    "required": false
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "narration": {
    "label": "Narration",
    "required": false
  },
  "maker": {
    "label": "Maker",
    "required": false
  },
  "checker": {
    "label": "Checker",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "jv",
  validation,
  rows: [] as JvRecord[],
  registration: ["FI","jv","Journal vouchers","FI04 - General Ledger","JV no*|id:1900:10000;Type|pick:Provision,Reclass,Accrual,Payroll,Depreciation,Loan interest;Posting date|date:-30:0;Debit GL|ref:gl;Credit GL|ref:gl;Amount ₹|money:10000:4000000;Narration|pick:Power provision Nov,Salary Nov-26,Interest on term loan,Reclass tooling advance,Contract labour Nov;Maker|person;Checker|person;Status|st:Posted,Parked,Rejected",30,{}] as const
}
