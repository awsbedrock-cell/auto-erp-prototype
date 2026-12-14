import type { EntitySpec } from "../app/lib/validation"

export interface SlocRecord {
  "storage_loc": string
  "description": string
  "plant": string
  "type": string
  "bin_managed": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "storage_loc": {
    "label": "Storage loc",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "bin_managed": {
    "label": "Bin managed",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sloc",
  validation,
  rows: [] as SlocRecord[],
  registration: ["ADM","sloc","Storage locations","ADM00 - Organisation","Storage loc*|id:SL:0;Description*|txt;Plant*|plant;Type|pick:Raw material,Bought-out,WIP,Finished goods,Quality,Rejection,Scrap yard,Jobwork,Consignment (OEM hub),Spares;Bin managed|bool:.5;Status|st:Active",12,{"rows":[["RM01","Coil yard","P100","Raw material"],["BO01","Bought-out stores","P100","Bought-out"],["WP01","Press shop WIP","P100","WIP"],["FG01","FG dispatch area","P100","Finished goods"],["QI01","Quality hold","P100","Quality"],["RJ01","Rejection cage","P100","Rejection"],["SC01","Scrap yard","P100","Scrap yard"],["JW01","At jobworker (virtual)","P100","Jobwork"],["CN01","Maruti hub Manesar (consignment)","P100","Consignment (OEM hub)"],["SP01","Maintenance spares","P100","Spares"],["RM02","Bar stores","P200","Raw material"],["FG02","FG dispatch","P200","Finished goods"]]}] as const
}
