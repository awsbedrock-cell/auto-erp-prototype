import type { EntitySpec } from "../app/lib/validation"

export interface LossrsnRecord {
  "rfq": string
  "lost_to": string
  "reason": string
  "our_price": number
  "winning_price": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "rfq": {
    "label": "RFQ",
    "required": true
  },
  "lost_to": {
    "label": "Lost to",
    "required": false
  },
  "reason": {
    "label": "Reason",
    "required": false
  },
  "our_price": {
    "label": "Our price ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "winning_price": {
    "label": "Winning price ₹",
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
  key: "lossrsn",
  validation,
  rows: [] as LossrsnRecord[],
  registration: ["CRM","lossrsn","Loss reasons","CR02 - New Business (RFQ to Nomination)","RFQ*|ref:rfqin;Lost to|pick:Competitor A,Competitor B,In-house at OEM;Reason|pick:Price (>5% higher),Tooling cost,Capacity,Location,Technical;Our price ₹|money:50:700;Winning price ₹|money:45:680;Status|st:Logged",8,{}] as const
}
