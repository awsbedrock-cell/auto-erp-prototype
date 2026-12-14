import type { EntitySpec } from "../app/lib/validation"

export interface NotifRecord {
  "notification": string
  "type": string
  "equipment": string
  "reported_by": string
  "reported_at": string
  "problem": string
  "breakdown": string
  "downtime_hrs": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "notification": {
    "label": "Notification",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "reported_by": {
    "label": "Reported by",
    "required": false
  },
  "reported_at": {
    "label": "Reported at",
    "required": false,
    "type": "date"
  },
  "problem": {
    "label": "Problem",
    "required": false
  },
  "breakdown": {
    "label": "Breakdown",
    "required": false
  },
  "downtime_hrs": {
    "label": "Downtime hrs",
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
  key: "notif",
  validation,
  rows: [] as NotifRecord[],
  registration: ["PM","notif","Maintenance notifications","PM02 - Breakdown Maintenance","Notification*|id:MN:100000;Type|pick:M1 Breakdown,M2 Corrective,M3 Improvement;Equipment*|ref:eq;Reported by|person;Reported at|date:-20:0;Problem|pick:Hydraulic oil leak,Clutch slipping,Robot torch collision,Sensor not detecting,Motor overheating,Air pressure low,Spindle vibration;Breakdown|bool:.6;Downtime hrs|num:0.5:9:1;Status|st:Open,In process,Closed",30,{}] as const
}
