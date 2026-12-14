import type { EntitySpec } from "../app/lib/validation"

export interface AlertsRecord {
  "alert": string
  "description": string
  "channel": string
  "recipients": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "alert": {
    "label": "Alert",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "channel": {
    "label": "Channel",
    "required": false
  },
  "recipients": {
    "label": "Recipients",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "alerts",
  validation,
  rows: [] as AlertsRecord[],
  registration: ["ADM","alerts","Alert rules","ADM02 - Configuration","Alert*|id:AL-:10;Description|pick:MSME bill crossing 35 days,Die at 90% stroke life,Gauge due in 7 days,Credit limit 90%,Jobwork challan 300 days,PPAP not approved before SA,E-way bill expiring 6 hrs,Schedule increase >20%,Stock below safety,Calibration overdue;Channel|pick:In-app,E-mail,WhatsApp,SMS;Recipients|pick:Finance,Plant Head,PPC,Quality,Stores,Sales;Status|st:Active",10,{}] as const
}
