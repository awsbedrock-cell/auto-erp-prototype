import type { EntitySpec } from "../app/lib/validation"

export interface ToolbillRecord {
  "tool_bill": string
  "customer": string
  "project": string
  "tool": string
  "billing_basis": string
  "billed": number
  "balance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "tool_bill": {
    "label": "Tool bill",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "project": {
    "label": "Project",
    "required": false
  },
  "tool": {
    "label": "Tool",
    "required": false
  },
  "billing_basis": {
    "label": "Billing basis",
    "required": false
  },
  "billed": {
    "label": "Billed ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "balance": {
    "label": "Balance ₹",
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
  key: "toolbill",
  validation,
  rows: [] as ToolbillRecord[],
  registration: ["SD","toolbill","Tool cost billing to OEM","SD07 - Other Sales","Tool bill*|id:TB-:120;Customer*|ref:cust;Project|ref:proj;Tool|ref:cot;Billing basis|pick:One-time on PPAP,Amortised per piece,Milestone 50/50;Billed ₹|money:200000:3500000;Balance ₹|money:0:2000000;Status|st:Billed,Pending,Partial",12,{}] as const
}
