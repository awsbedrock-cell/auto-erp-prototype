import type { EntitySpec } from "../app/lib/validation"

export interface DistleadRecord {
  "lead": string
  "firm": string
  "city": string
  "potential_month": number
  "kyc": string
  "stage": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "lead": {
    "label": "Lead",
    "required": true
  },
  "firm": {
    "label": "Firm",
    "required": false
  },
  "city": {
    "label": "City",
    "required": false
  },
  "potential_month": {
    "label": "Potential ₹/month",
    "required": false,
    "type": "money",
    "min": 0
  },
  "kyc": {
    "label": "KYC",
    "required": false
  },
  "stage": {
    "label": "Stage",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "distlead",
  validation,
  rows: [] as DistleadRecord[],
  registration: ["CRM","distlead","Distributor leads and onboarding","CR05 - Aftermarket (if applicable)","Lead*|id:DL-:100;Firm|pick:Shakti Auto,New India Spares,Balaji Motors,Royal Parts,Ganpati Auto;City|pick:Jaipur,Lucknow,Indore,Patna,Nagpur;Potential ₹/month|money:100000:1500000;KYC|pick:Done,Pending;Stage|pick:Lead,KYC,Agreement,Onboarded;Status|st:Open,Onboarded,Dropped",10,{}] as const
}
