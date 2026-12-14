import type { EntitySpec } from "../app/lib/validation"

export interface DefcodeRecord {
  "code": string
  "group": string
  "description": string
  "severity": string
  "cause_code": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "code": {
    "label": "Code",
    "required": true
  },
  "group": {
    "label": "Group",
    "required": false
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "severity": {
    "label": "Severity",
    "required": false
  },
  "cause_code": {
    "label": "Cause code",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "defcode",
  validation,
  rows: [] as DefcodeRecord[],
  registration: ["QM","defcode","Defect and cause codes","QM01 - Quality Master Data","Code*|id:DF-:10;Group|pick:Dimensional,Surface,Weld,Coating,Material,Packing;Description|pick:Undersize hole,Oversize hole,Burr,Dent,Scratch,Weld crack,Porosity,Plating peel-off,White rust,Wrong label;Severity|pick:Critical,Major,Minor;Cause code|pick:Man,Machine,Method,Material,Measurement;Status|st:Active",20,{}] as const
}
