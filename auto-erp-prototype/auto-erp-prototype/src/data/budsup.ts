import type { EntitySpec } from "../app/lib/validation"

export interface BudsupRecord {
  "request": string
  "project": string
  "amount": number
  "reason": string
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "request": {
    "label": "Request",
    "required": true
  },
  "project": {
    "label": "Project",
    "required": true
  },
  "amount": {
    "label": "Amount ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "approval": {
    "label": "Approval",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "budsup",
  validation,
  rows: [] as BudsupRecord[],
  registration: ["PS","budsup","Budget supplements","PS02 - Planning and Budget","Request*|id:BSR-:40;Project*|ref:proj;Amount ₹|money:100000:1500000;Reason|pick:Additional die station,ECN from OEM,Trial failure rework,Price escalation;Approval|st:Approved,Pending,Rejected;Status|st:Open,Closed",8,{}] as const
}
