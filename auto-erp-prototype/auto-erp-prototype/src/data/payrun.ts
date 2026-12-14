import type { EntitySpec } from "../app/lib/validation"

export interface PayrunRecord {
  "run_id": string
  "run_date": string
  "vendors": number
  "invoices": number
  "amount": number
  "msme_items": number
  "house_bank": string
  "bank_file": string
  "maker": string
  "checker": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "run_id": {
    "label": "Run ID",
    "required": true
  },
  "run_date": {
    "label": "Run date",
    "required": false,
    "type": "date"
  },
  "vendors": {
    "label": "Vendors",
    "required": false,
    "type": "number",
    "min": 0
  },
  "invoices": {
    "label": "Invoices",
    "required": false,
    "type": "number",
    "min": 0
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "msme_items": {
    "label": "MSME items",
    "required": false,
    "type": "number",
    "min": 0
  },
  "house_bank": {
    "label": "House bank",
    "required": false
  },
  "bank_file": {
    "label": "Bank file",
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
  key: "payrun",
  validation,
  rows: [] as PayrunRecord[],
  registration: ["FI","payrun","Payment runs","FI02 - Accounts Payable","Run ID*|id:PR-:1200;Run date|date:-30:0;Vendors|qty:5:40;Invoices|qty:10:120;Amount ₹|money:500000:30000000;MSME items|qty:2:30;House bank|ref:bank;Bank file|pick:H2H sent,File downloaded,Pending;Maker|person;Checker|person;Status|st:Paid,Proposal,Approved",10,{}] as const
}
