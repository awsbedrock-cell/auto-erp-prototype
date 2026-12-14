import type { EntitySpec } from "../app/lib/validation"

export interface UsersRecord {
  "user_id": string
  "name": string
  "role": string
  "plant": string
  "e_mail": string
  "mobile": string
  "approval_limit": number
  "last_login": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "user_id": {
    "label": "User ID",
    "required": true
  },
  "name": {
    "label": "Name",
    "required": true
  },
  "role": {
    "label": "Role",
    "required": true
  },
  "plant": {
    "label": "Plant",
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
  "approval_limit": {
    "label": "Approval limit ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "last_login": {
    "label": "Last login",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "users",
  validation,
  rows: [] as UsersRecord[],
  registration: ["ADM","users","Users","ADM01 - Users and roles","User ID*|id:U:1000;Name*|person;Role*|pick:Plant Head,Sales Admin,PPC Planner,Stores,Quality Engineer,Finance,Maintenance,NPD Engineer,Purchase,CFO;Plant|plant;E-mail|email;Mobile|phone;Approval limit ₹|money:50000:5000000;Last login|date:-5:0;Status|st:Active,Locked",24,{}] as const
}
