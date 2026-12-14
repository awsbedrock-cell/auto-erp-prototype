import type { EntitySpec } from "../app/lib/validation"

export interface ScraprepRecord {
  "date": string
  "work_centre": string
  "material": string
  "scrap_qty": number
  "reason_code": string
  "cost": number
  "shift": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "date": {
    "label": "Date",
    "required": true,
    "type": "date"
  },
  "work_centre": {
    "label": "Work centre",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "scrap_qty": {
    "label": "Scrap qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "reason_code": {
    "label": "Reason code",
    "required": false
  },
  "cost": {
    "label": "Cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "shift": {
    "label": "Shift",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "scraprep",
  validation,
  rows: [] as ScraprepRecord[],
  registration: ["PP","scraprep","Scrap reporting (reason codes)","PP03 - Production Execution","Date*|date:-30:0;Work centre|ref:wc;Material*|ref:mat;Scrap qty|qty:5:120;Reason code|pick:S01 Setup piece,S02 Split / crack,S03 Burr,S04 Dimension NG,S05 Weld defect,S06 Handling damage,S07 Material defect;Cost ₹|money:300:12000;Shift|pick:A,B,C;Status|st:Posted",50,{}] as const
}
