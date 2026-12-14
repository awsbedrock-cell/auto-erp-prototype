import type { EntitySpec } from "../app/lib/validation"

export interface OpptyRecord {
  "opportunity": string
  "account": string
  "model": string
  "value_annual": number
  "probability": number
  "expected_sop": string
  "stage": string
  "loss_reason": string
  "owner": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "opportunity": {
    "label": "Opportunity",
    "required": true
  },
  "account": {
    "label": "Account",
    "required": true
  },
  "model": {
    "label": "Model",
    "required": false
  },
  "value_annual": {
    "label": "Value ₹ (annual)",
    "required": false,
    "type": "money",
    "min": 0
  },
  "probability": {
    "label": "Probability %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "expected_sop": {
    "label": "Expected SOP",
    "required": false,
    "type": "date"
  },
  "stage": {
    "label": "Stage",
    "required": false
  },
  "loss_reason": {
    "label": "Loss reason",
    "required": false
  },
  "owner": {
    "label": "Owner",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "oppty",
  validation,
  rows: [] as OpptyRecord[],
  registration: ["CRM","oppty","Opportunity pipeline","CR03 - Pipeline","Opportunity*|id:OPP-:100;Account*|ref:cust;Model|pick:EV SUV,Compact SUV,Sedan refresh,LCV;Value ₹ (annual)|money:2000000:90000000;Probability %|pct:10:90;Expected SOP|date:120:700;Stage|pick:Lead,RFQ,Quoted,Negotiation,Nominated,Lost;Loss reason|pick:—,Price,Capacity,Technical,Relationship;Owner|person;Status|st:Open,Won,Lost",20,{}] as const
}
