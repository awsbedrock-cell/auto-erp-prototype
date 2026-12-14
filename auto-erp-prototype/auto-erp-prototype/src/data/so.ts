import type { EntitySpec } from "../app/lib/validation"

export interface SoRecord {
  "order_no": string
  "order_type": string
  "customer": string
  "material": string
  "qty": number
  "rate": number
  "value": number
  "requested_date": string
  "credit_check": string
  "approval": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "order_no": {
    "label": "Order no",
    "required": true
  },
  "order_type": {
    "label": "Order type",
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
  "qty": {
    "label": "Qty",
    "required": true,
    "type": "number",
    "min": 0
  },
  "rate": {
    "label": "Rate ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "requested_date": {
    "label": "Requested date",
    "required": false,
    "type": "date"
  },
  "credit_check": {
    "label": "Credit check",
    "required": false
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
  key: "so",
  validation,
  rows: [] as SoRecord[],
  registration: ["SD","so","Sales orders","SD03 - Other Order Types","Order no*|id:SO:72000;Order type*|pick:Standard (Tier-1),Aftermarket,Export,Sample (free of charge),Scrap sale,Tool billing,Jobwork income;Customer*|ref:cust;Material*|ref:mat;Qty*|qty:50:3000;Rate ₹|money:30:800;Value ₹|money:10000:2500000;Requested date|date:-10:40;Credit check|st:Passed,Blocked;Approval|st:Approved,Pending;Status|st:Open,Partial,Delivered,Cancelled",40,{}] as const
}
