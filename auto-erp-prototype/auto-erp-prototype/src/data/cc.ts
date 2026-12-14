import type { EntitySpec } from "../app/lib/validation"

export interface CcRecord {
  "cost_centre": string
  "description": string
  "category": string
  "plant": string
  "person_responsible": string
  "profit_centre": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "cost_centre": {
    "label": "Cost centre",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "category": {
    "label": "Category",
    "required": false
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "person_responsible": {
    "label": "Person responsible",
    "required": false
  },
  "profit_centre": {
    "label": "Profit centre",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cc",
  validation,
  rows: [] as CcRecord[],
  registration: ["CO","cc","Cost centres","CO01 - Controlling Master Data","Cost centre*|id:CC:0;Description*|txt;Category|pick:Production,Service,Admin;Plant|plant;Person responsible|person;Profit centre|ref:pc;Status|st:Active",12,{"rows":[["1100","Press shop","Production","P100"],["1200","Weld shop","Production","P100"],["1300","Paint shop","Production","P100"],["1400","Assembly","Production","P100"],["1500","Tool room","Service","P100"],["1600","Quality","Service","P100"],["1700","Maintenance","Service","P100"],["1800","Stores","Service","P100"],["1900","Admin – Plant 1","Admin","P100"],["2100","CNC shop","Production","P200"],["2600","Quality – Plant 2","Service","P200"],["2900","Admin – Plant 2","Admin","P200"]]}] as const
}
