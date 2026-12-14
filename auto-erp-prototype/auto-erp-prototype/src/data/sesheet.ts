import type { EntitySpec } from "../app/lib/validation"

export interface SesheetRecord {
  "ses": string
  "service_po": string
  "vendor": string
  "service": string
  "period": string
  "value": number
  "accepted_by": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "ses": {
    "label": "SES",
    "required": true
  },
  "service_po": {
    "label": "Service PO",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": false
  },
  "service": {
    "label": "Service",
    "required": false
  },
  "period": {
    "label": "Period",
    "required": false
  },
  "value": {
    "label": "Value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "accepted_by": {
    "label": "Accepted by",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sesheet",
  validation,
  rows: [] as SesheetRecord[],
  registration: ["MM","sesheet","Service entry sheets","MM03 - Indirect and Service Procurement","SES*|id:SES-:1000;Service PO|ref:po;Vendor|ref:vend;Service|pick:Housekeeping,Security,Canteen,Tool repair,Civil work,Electrical maintenance;Period|pick:Oct-26,Nov-26;Value ₹|money:20000:900000;Accepted by|person;Status|st:Accepted,Pending",20,{}] as const
}
