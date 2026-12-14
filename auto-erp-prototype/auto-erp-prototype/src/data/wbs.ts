import type { EntitySpec } from "../app/lib/validation"

export interface WbsRecord {
  "wbs": string
  "project": string
  "description": string
  "budget": number
  "actual": number
  "settlement": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "wbs": {
    "label": "WBS",
    "required": true
  },
  "project": {
    "label": "Project",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "budget": {
    "label": "Budget ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "actual": {
    "label": "Actual ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "settlement": {
    "label": "Settlement",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "wbs",
  validation,
  rows: [] as WbsRecord[],
  registration: ["PS","wbs","WBS elements","PS01 - Project Setup","WBS*|txt;Project*|ref:proj;Description|txt;Budget ₹|money;Actual ₹|money;Settlement|pick:Asset (own tool),Customer billing,Cost centre;Status|st:Released",0,{}] as const
}
