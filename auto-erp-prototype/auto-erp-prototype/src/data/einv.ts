import type { EntitySpec } from "../app/lib/validation"

export interface EinvRecord {
  "invoice": string
  "irn": string
  "ack_no": string
  "ack_date": string
  "signed_qr": string
  "within_30_day_window": string
  "cancel_allowed_till": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "invoice": {
    "label": "Invoice",
    "required": true
  },
  "irn": {
    "label": "IRN",
    "required": false
  },
  "ack_no": {
    "label": "Ack no",
    "required": false
  },
  "ack_date": {
    "label": "Ack date",
    "required": false,
    "type": "date"
  },
  "signed_qr": {
    "label": "Signed QR",
    "required": false
  },
  "within_30_day_window": {
    "label": "Within 30-day window",
    "required": false
  },
  "cancel_allowed_till": {
    "label": "Cancel allowed till",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "einv",
  validation,
  rows: [] as EinvRecord[],
  registration: ["FI","einv","E-invoice (IRN) log","FI07 - Taxation","Invoice*|txt;IRN|txt;Ack no|txt;Ack date|date;Signed QR|pick:Yes;Within 30-day window|bool:.95;Cancel allowed till|date;Status|st:Generated,Cancelled,Failed",0,{}] as const
}
