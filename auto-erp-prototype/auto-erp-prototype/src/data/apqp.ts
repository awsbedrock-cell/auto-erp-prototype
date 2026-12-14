import type { EntitySpec } from "../app/lib/validation"

export interface ApqpRecord {
  "project": string
  "phase": string
  "milestone": string
  "planned": string
  "actual": string
  "owner": string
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
  "phase": {
    "label": "Phase",
    "required": false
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
  "actual": {
    "label": "Actual",
    "required": false,
    "type": "date"
  },
  "owner": {
    "label": "Owner",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "apqp",
  validation,
  rows: [] as ApqpRecord[],
  registration: ["QM","apqp","APQP milestones","QM03 - New Part Development (APQP / PPAP)","Project*|ref:proj;Phase|pick:1 Plan & define,2 Product design,3 Process design,4 Validation,5 Launch;Milestone|pick:Kick-off,DFMEA,PFMEA,Control plan,Tool trial T0,Tool trial T1,PPAP submission,SOP;Planned|date:-90:90;Actual|date:-90:10;Owner|person;Status|st:Done,Due,Overdue,Planned",40,{}] as const
}
