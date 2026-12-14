import type { EntitySpec } from "../app/lib/validation"

export interface TpmRecord {
  "checklist": string
  "equipment": string
  "date": string
  "shift": string
  "points": number
  "ok": number
  "abnormality_tags": number
  "operator": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "checklist": {
    "label": "Checklist",
    "required": true
  },
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "points": {
    "label": "Points",
    "required": false,
    "type": "number",
    "min": 0
  },
  "ok": {
    "label": "OK",
    "required": false,
    "type": "number",
    "min": 0
  },
  "abnormality_tags": {
    "label": "Abnormality tags",
    "required": false,
    "type": "number",
    "min": 0
  },
  "operator": {
    "label": "Operator",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "tpm",
  validation,
  rows: [] as TpmRecord[],
  registration: ["PM","tpm","Autonomous maintenance (TPM) checklists","PM03 - Preventive Maintenance","Checklist*|id:TPM-:6000;Equipment*|ref:eq;Date|date:-10:0;Shift|pick:A,B,C;Points|qty:8:20;OK|qty:6:20;Abnormality tags|qty:0:3;Operator|person;Status|st:Completed,Missed",40,{}] as const
}
