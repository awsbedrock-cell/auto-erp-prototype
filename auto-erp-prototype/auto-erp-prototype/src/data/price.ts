import type { EntitySpec } from "../app/lib/validation"

export interface PriceRecord {
  "condition": string
  "customer": string
  "material": string
  "rate": number
  "valid_from": string
  "valid_to": string
  "steel_index_base_kg": number
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "condition": {
    "label": "Condition",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "rate": {
    "label": "Rate ₹",
    "required": true,
    "type": "money",
    "min": 0
  },
  "valid_from": {
    "label": "Valid from",
    "required": true,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": true,
    "type": "date"
  },
  "steel_index_base_kg": {
    "label": "Steel index base ₹/kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "approval": {
    "label": "Approval",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "price",
  validation,
  rows: [] as PriceRecord[],
  registration: ["SD","price","Part prices (condition records)","SD01 - Sales Master Data","Condition*|pick:PR00 Base price,ZTLA Tool amortisation,ZPKG Packing,ZFRT Freight;Customer*|ref:cust;Material*|ref:mat;Rate ₹*|money:20:900;Valid from*|date:-300:-60;Valid to*|date:60:400;Steel index base ₹/kg|num:58:70:2;Approval|st:Approved,Pending,Rejected;Status|st:Active,Expired",40,{}] as const
}
