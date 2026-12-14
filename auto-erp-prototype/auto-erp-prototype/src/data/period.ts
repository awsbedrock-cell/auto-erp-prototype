import type { EntitySpec } from "../app/lib/validation"

export interface PeriodRecord {
  "period": string
  "account_type": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "period": {
    "label": "Period",
    "required": true
  },
  "account_type": {
    "label": "Account type",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "period",
  validation,
  rows: [] as PeriodRecord[],
  registration: ["ADM","period","Posting periods","ADM02 - Configuration","Period*|pick:Apr-26,May-26,Jun-26,Jul-26,Aug-26,Sep-26,Oct-26,Nov-26,Dec-26;Account type|pick:All,Assets,Customers,Vendors,Materials,GL;Status|st:Closed,Open",9,{"rows":[["Apr-26","All","Closed"],["May-26","All","Closed"],["Jun-26","All","Closed"],["Jul-26","All","Closed"],["Aug-26","All","Closed"],["Sep-26","All","Closed"],["Oct-26","All","Closed"],["Nov-26","All","Open"],["Dec-26","All","Open"]]}] as const
}
