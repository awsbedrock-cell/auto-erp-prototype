import type { EntitySpec } from "../app/lib/validation"

export interface LpaRecord {
  "audit": string
  "layer": string
  "area": string
  "questions": number
  "nc_found": number
  "score": number
  "auditor": string
  "date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "audit": {
    "label": "Audit",
    "required": true
  },
  "layer": {
    "label": "Layer",
    "required": false
  },
  "area": {
    "label": "Area",
    "required": false
  },
  "questions": {
    "label": "Questions",
    "required": false,
    "type": "number",
    "min": 0
  },
  "nc_found": {
    "label": "NC found",
    "required": false,
    "type": "number",
    "min": 0
  },
  "score": {
    "label": "Score %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "auditor": {
    "label": "Auditor",
    "required": false
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "lpa",
  validation,
  rows: [] as LpaRecord[],
  registration: ["QM","lpa","Layered process audits","QM04 - In-Process Quality","Audit*|id:LPA-:900;Layer|pick:L1 Supervisor,L2 Manager,L3 Plant Head;Area|ref:wc;Questions|qty:10:25;NC found|qty:0:4;Score %|pct:80:100;Auditor|person;Date|date:-30:0;Status|st:Closed,Open",30,{}] as const
}
