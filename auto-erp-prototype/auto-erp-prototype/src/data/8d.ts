import type { EntitySpec } from "../app/lib/validation"

export interface Form8dRecord {
  "8d_no": string
  "notification": string
  "customer": string
  "material": string
  "problem": string
  "opened_on": string
  "target_close": string
  "current_step": string
  "copq": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "8d_no": {
    "label": "8D no",
    "required": true
  },
  "notification": {
    "label": "Notification",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "problem": {
    "label": "Problem",
    "required": false
  },
  "opened_on": {
    "label": "Opened on",
    "required": false,
    "type": "date"
  },
  "target_close": {
    "label": "Target close",
    "required": false,
    "type": "date"
  },
  "current_step": {
    "label": "Current step",
    "required": false
  },
  "copq": {
    "label": "CoPQ ₹",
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
  key: "8d",
  validation,
  rows: [] as Form8dRecord[],
  registration: ["QM","8d","8D reports","QM06 - Customer Quality","8D no*|id:8D-:2600;Notification|txt;Customer|ref:cust;Material*|ref:mat;Problem|txt;Opened on|date;Target close|date;Current step|pick:D1,D2,D3,D4,D5,D6,D7,D8;CoPQ ₹|money;Status|st:Open,Closed",0,{}] as const
}

