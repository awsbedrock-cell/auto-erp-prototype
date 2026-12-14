import type { EntitySpec } from "../app/lib/validation"

export interface ContainRecord {
  "action": string
  "8d": string
  "location": string
  "qty_checked": number
  "qty_ng": number
  "method": string
  "owner": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "action": {
    "label": "Action",
    "required": true
  },
  "8d": {
    "label": "8D",
    "required": false
  },
  "location": {
    "label": "Location",
    "required": false
  },
  "qty_checked": {
    "label": "Qty checked",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_ng": {
    "label": "Qty NG",
    "required": false,
    "type": "number",
    "min": 0
  },
  "method": {
    "label": "Method",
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
  key: "contain",
  validation,
  rows: [] as ContainRecord[],
  registration: ["QM","contain","Containment actions","QM06 - Customer Quality","Action*|id:CA-:500;8D|txt;Location|pick:OEM line,OEM hub,In transit,Our FG,Our WIP,Jobworker;Qty checked|qty:100:6000;Qty NG|qty:0:120;Method|pick:100% sorting,Certified stock (green dot),Gauge check;Owner|person;Status|st:Done,Open",24,{}] as const
}
