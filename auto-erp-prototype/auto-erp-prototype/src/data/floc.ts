import type { EntitySpec } from "../app/lib/validation"

export interface FlocRecord {
  "functional_location": string
  "description": string
  "level": string
  "plant": string
  "cost_centre": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "functional_location": {
    "label": "Functional location",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "level": {
    "label": "Level",
    "required": false
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "cost_centre": {
    "label": "Cost centre",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "floc",
  validation,
  rows: [] as FlocRecord[],
  registration: ["PM","floc","Functional locations","PM01 - Maintenance Master Data","Functional location*|id:FL-:0;Description*|txt;Level|pick:Plant,Shop,Line,Machine;Plant|plant;Cost centre|ref:cc;Status|st:Active",10,{"rows":[["PLANT1","Plant-1 Manesar","Plant","P100"],["PLANT1-PRESS","Press shop","Shop","P100"],["PLANT1-PRESS-L1","Press line 1","Line","P100"],["PLANT1-PRESS-L1-P400","400T press","Machine","P100"],["PLANT1-WELD","Weld shop","Shop","P100"],["PLANT1-PAINT","Paint shop","Shop","P100"],["PLANT1-UTIL","Utilities","Shop","P100"],["PLANT2","Plant-2 Chakan","Plant","P200"],["PLANT2-CNC","CNC shop","Shop","P200"],["PLANT2-UTIL","Utilities","Shop","P200"]]}] as const
}
