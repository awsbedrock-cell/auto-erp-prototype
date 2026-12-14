import type { EntitySpec } from "../app/lib/validation"

export interface DiehistRecord {
  "entry": string
  "die": string
  "date": string
  "activity": string
  "strokes_at": number
  "cost": number
  "done_by": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "entry": {
    "label": "Entry",
    "required": true
  },
  "die": {
    "label": "Die",
    "required": false
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "activity": {
    "label": "Activity",
    "required": false
  },
  "strokes_at": {
    "label": "Strokes at",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cost": {
    "label": "Cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "done_by": {
    "label": "Done by",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "diehist",
  validation,
  rows: [] as DiehistRecord[],
  registration: ["PM","diehist","Die history card","PM04 - Tool and Die Maintenance","Entry*|id:DH-:1;Die|ref:die;Date|date:-200:0;Activity|pick:Sharpening,Punch replaced,Spring replaced,Insert welded,Trial after repair,Preventive check;Strokes at|qty:50000:600000;Cost ₹|money:2000:60000;Done by|pick:Tool room,Supreme Tool & Die;Status|st:Done",40,{}] as const
}
