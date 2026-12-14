import type { EntitySpec } from "../app/lib/validation"

export interface MplanRecord {
  "plan": string
  "equipment": string
  "task_list": string
  "cycle": string
  "last_done": string
  "next_due": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "plan": {
    "label": "Plan",
    "required": true
  },
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "task_list": {
    "label": "Task list",
    "required": false
  },
  "cycle": {
    "label": "Cycle",
    "required": false
  },
  "last_done": {
    "label": "Last done",
    "required": false,
    "type": "date"
  },
  "next_due": {
    "label": "Next due",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mplan",
  validation,
  rows: [] as MplanRecord[],
  registration: ["PM","mplan","Maintenance plans","PM01 - Maintenance Master Data","Plan*|id:MP-:400;Equipment*|ref:eq;Task list|pick:Monthly PM – press,Quarterly PM – hydraulics,Weekly TPM – robot,Half-yearly PM – compressor,Die PM 50k strokes;Cycle|pick:30 days,90 days,7 days,180 days,50,000 strokes;Last done|date:-60:-1;Next due|date:-5:60;Status|st:Active",24,{}] as const
}
