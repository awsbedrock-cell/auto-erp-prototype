import type { EntitySpec } from "../app/lib/validation"

export interface ProjmilRecord {
  "project": string
  "milestone": string
  "planned": string
  "forecast": string
  "slip_days": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "project": {
    "label": "Project",
    "required": true
  },
  "milestone": {
    "label": "Milestone",
    "required": false
  },
  "planned": {
    "label": "Planned",
    "required": false,
    "type": "date"
  },
  "forecast": {
    "label": "Forecast",
    "required": false,
    "type": "date"
  },
  "slip_days": {
    "label": "Slip days",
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
  key: "projmil",
  validation,
  rows: [] as ProjmilRecord[],
  registration: ["PS","projmil","Project milestones","PS05 - Project Reports","Project*|ref:proj;Milestone|pick:Design freeze,Tool order,T0 trial,T1 trial,PPAP,SOP,Capex commissioning;Planned|date:-120:120;Forecast|date:-110:140;Slip days|qty:0:30;Status|st:Done,On track,Delayed",30,{}] as const
}
