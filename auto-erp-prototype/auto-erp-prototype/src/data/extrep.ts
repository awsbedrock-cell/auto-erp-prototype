import type { EntitySpec } from "../app/lib/validation"

export interface ExtrepRecord {
  "gate_pass": string
  "equipment": string
  "vendor": string
  "item": string
  "sent_on": string
  "expected_back": string
  "returned": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "gate_pass": {
    "label": "Gate pass",
    "required": true
  },
  "equipment": {
    "label": "Equipment",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "item": {
    "label": "Item",
    "required": false
  },
  "sent_on": {
    "label": "Sent on",
    "required": false,
    "type": "date"
  },
  "expected_back": {
    "label": "Expected back",
    "required": false,
    "type": "date"
  },
  "returned": {
    "label": "Returned",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "extrep",
  validation,
  rows: [] as ExtrepRecord[],
  registration: ["PM","extrep","Equipment sent out for repair","PM05 - External Services","Gate pass*|id:RGP-:300;Equipment|ref:eq;Vendor*|ref:vend;Item|pick:Servo motor,Hydraulic pump,PLC card,Spindle;Sent on|date:-40:-1;Expected back|date:-5:20;Returned|bool:.4;Status|st:Out,Returned,Overdue",10,{}] as const
}
