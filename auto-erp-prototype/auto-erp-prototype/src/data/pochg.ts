import type { EntitySpec } from "../app/lib/validation"

export interface PochgRecord {
  "amendment": string
  "po": string
  "vendor": string
  "change": string
  "old": number
  "new": number
  "effective_from": string
  "retro_value": number
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "amendment": {
    "label": "Amendment",
    "required": true
  },
  "po": {
    "label": "PO",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "change": {
    "label": "Change",
    "required": false
  },
  "old": {
    "label": "Old",
    "required": false,
    "type": "money",
    "min": 0
  },
  "new": {
    "label": "New",
    "required": false,
    "type": "money",
    "min": 0
  },
  "effective_from": {
    "label": "Effective from",
    "required": false,
    "type": "date"
  },
  "retro_value": {
    "label": "Retro value ₹",
    "required": false,
    "type": "money",
    "min": 0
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
  key: "pochg",
  validation,
  rows: [] as PochgRecord[],
  registration: ["MM","pochg","PO amendments and steel revision","MM02 - Direct Material Procurement","Amendment*|id:POA-:300;PO|ref:po;Vendor|ref:vend;Change|pick:Price (steel index),Delivery date,Qty,Payment terms;Old|money:50:80;New|money:50:82;Effective from|date:-90:0;Retro value ₹|money:0:600000;Approval|st:Approved,Pending;Status|st:Open,Closed",16,{}] as const
}
