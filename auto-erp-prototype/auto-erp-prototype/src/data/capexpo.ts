import type { EntitySpec } from "../app/lib/validation"

export interface CapexpoRecord {
  "capex_po": string
  "vendor": string
  "item": string
  "wbs": string
  "value": number
  "approval": string
  "advance": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "capex_po": {
    "label": "Capex PO",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "item": {
    "label": "Item",
    "required": false
  },
  "wbs": {
    "label": "WBS",
    "required": false
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "approval": {
    "label": "Approval",
    "required": false
  },
  "advance": {
    "label": "Advance %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "capexpo",
  validation,
  rows: [] as CapexpoRecord[],
  registration: ["MM","capexpo","Capex POs","MM03 - Indirect and Service Procurement","Capex PO*|id:PO:4500080000;Vendor|ref:vend;Item|pick:250T servo press,Robotic weld cell,CMM,Laser cutting machine,Compressor;WBS|txt;Value ₹|money:1000000:40000000;Approval|st:Approved,Pending;Advance %|pct:10:30;Status|st:Open,Delivered",8,{}] as const
}
