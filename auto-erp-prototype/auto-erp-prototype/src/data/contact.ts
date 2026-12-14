import type { EntitySpec } from "../app/lib/validation"

export interface ContactRecord {
  "contact": string
  "account": string
  "function": string
  "designation": string
  "e_mail": string
  "mobile": string
  "last_met": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "contact": {
    "label": "Contact",
    "required": true
  },
  "account": {
    "label": "Account",
    "required": true
  },
  "function": {
    "label": "Function",
    "required": false
  },
  "designation": {
    "label": "Designation",
    "required": false
  },
  "e_mail": {
    "label": "E-mail",
    "required": false,
    "type": "email"
  },
  "mobile": {
    "label": "Mobile",
    "required": false,
    "type": "phone"
  },
  "last_met": {
    "label": "Last met",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "contact",
  validation,
  rows: [] as ContactRecord[],
  registration: ["CRM","contact","OEM contacts","CR01 - Account Management","Contact*|person;Account*|ref:cust;Function|pick:Purchase,SQA,R&D,Logistics,Finance;Designation|pick:Manager,Sr Manager,DGM,AGM;E-mail|email;Mobile|phone;Last met|date:-60:0;Status|st:Active",30,{}] as const
}
