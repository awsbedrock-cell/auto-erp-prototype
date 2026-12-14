import type { EntitySpec } from "../app/lib/validation"

export interface AllocRecord {
  "cycle": string
  "sender": string
  "receivers": string
  "basis": string
  "amount_nov": number
  "run": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "cycle": {
    "label": "Cycle",
    "required": true
  },
  "sender": {
    "label": "Sender",
    "required": false
  },
  "receivers": {
    "label": "Receivers",
    "required": false
  },
  "basis": {
    "label": "Basis",
    "required": false
  },
  "amount_nov": {
    "label": "Amount Nov ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "run": {
    "label": "Run",
    "required": false
  }
}
export const entity = {
  key: "alloc",
  validation,
  rows: [] as AllocRecord[],
  registration: ["CO","alloc","Allocation cycles","CO02 - Cost Centre Accounting","Cycle*|pick:ASSESS-01 Admin to production,DIST-02 Power by kWh,ASSESS-03 Quality by hours,DIST-04 Maintenance by hours;Sender|ref:cc;Receivers|pick:Production cost centres;Basis|pick:Headcount,kWh meter,Machine hours,Fixed %;Amount Nov ₹|money:200000:2000000;Run|st:Posted,Test run,Pending",8,{}] as const
}
