import type { EntitySpec } from "../app/lib/validation"

export interface ComplaintRecord {
  "ticket": string
  "account": string
  "channel": string
  "topic": string
  "linked_qn": string
  "owner": string
  "sla_hrs": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "ticket": {
    "label": "Ticket",
    "required": true
  },
  "account": {
    "label": "Account",
    "required": true
  },
  "channel": {
    "label": "Channel",
    "required": false
  },
  "topic": {
    "label": "Topic",
    "required": false
  },
  "linked_qn": {
    "label": "Linked QN",
    "required": false
  },
  "owner": {
    "label": "Owner",
    "required": false
  },
  "sla_hrs": {
    "label": "SLA hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "complaint",
  validation,
  rows: [] as ComplaintRecord[],
  registration: ["CRM","complaint","Complaint intake","CR04 - Customer Service","Ticket*|id:TK-:5000;Account*|ref:cust;Channel|pick:E-mail,OEM portal,Phone,Visit;Topic|pick:Quality,Delivery,Invoice,Packing;Linked QN|doc:QN;Owner|person;SLA hrs|qty:24:72;Status|st:Open,Closed,Escalated",20,{}] as const
}
