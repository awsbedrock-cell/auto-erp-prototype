import type { EntitySpec } from "../app/lib/validation"

export interface AssetRecord {
  "asset_no": string
  "description": string
  "asset_class": string
  "plant": string
  "cost_centre": string
  "capitalised_on": string
  "acquisition_value": number
  "accumulated_dep": number
  "useful_life_yrs": number
  "dep_method": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "asset_no": {
    "label": "Asset no",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "asset_class": {
    "label": "Asset class",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "cost_centre": {
    "label": "Cost centre",
    "required": false
  },
  "capitalised_on": {
    "label": "Capitalised on",
    "required": false,
    "type": "date"
  },
  "acquisition_value": {
    "label": "Acquisition value",
    "required": false,
    "type": "money",
    "min": 0
  },
  "accumulated_dep": {
    "label": "Accumulated dep.",
    "required": false,
    "type": "money",
    "min": 0
  },
  "useful_life_yrs": {
    "label": "Useful life (yrs)",
    "required": false,
    "type": "number",
    "min": 0
  },
  "dep_method": {
    "label": "Dep. method",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "asset",
  validation,
  rows: [] as AssetRecord[],
  registration: ["FI","asset","Fixed assets","FI01 - Accounting Master Data","Asset no*|id:A:300000;Description*|pick:400T mechanical press,250T hydraulic press,Robotic MIG cell,CNC VMC,CNC turning centre,ED paint line,Compressor 50HP,Forklift 3T,Blanking die BRK-1023,Progressive die SEAT-4410,Weld fixture W-2101,CMM machine;Asset class*|pick:Plant & machinery,Dies & tools,Vehicles,Office equipment,AUC;Plant|plant;Cost centre|ref:cc;Capitalised on|date:-1500:-30;Acquisition value|money:200000:40000000;Accumulated dep.|money:10000:9000000;Useful life (yrs)|num:5:15;Dep. method|pick:SLM (Companies Act),WDV (Income Tax);Status|st:In use,Under repair,Retired",40,{}] as const
}
