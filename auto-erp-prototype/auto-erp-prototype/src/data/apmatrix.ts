import type { EntitySpec } from "../app/lib/validation"

export interface ApmatrixRecord {
  "document": string
  "level": string
  "from": number
  "to": number
  "approver_role": string
  "plant": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "document": {
    "label": "Document",
    "required": true
  },
  "level": {
    "label": "Level",
    "required": false
  },
  "from": {
    "label": "From ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "to": {
    "label": "To ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "approver_role": {
    "label": "Approver role",
    "required": false
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "apmatrix",
  validation,
  rows: [] as ApmatrixRecord[],
  registration: ["ADM","apmatrix","Approval matrix","ADM02 - Configuration","Document*|pick:Purchase order,Price change,Credit note,Usage decision,Payment run,Capex PO,Budget supplement,Journal voucher,Scrap sale,Sample order;Level|pick:L1,L2,L3;From ₹|money:0:500000;To ₹|money:500000:10000000;Approver role|pick:Plant Head,CFO,Finance,Quality Head,Purchase Head,MD;Plant|plant;Status|st:Active",24,{}] as const
}
