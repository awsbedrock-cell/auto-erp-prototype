import type { EntitySpec } from "../app/lib/validation"

export interface WcRecord {
  "work_centre": string
  "description": string
  "plant": string
  "category": string
  "capacity_hrs_day": number
  "shifts": number
  "cost_centre": string
  "machine_rate_hr": number
  "labour_rate_hr": number
  "std_oee_target": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "work_centre": {
    "label": "Work centre",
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
  "category": {
    "label": "Category",
    "required": false
  },
  "capacity_hrs_day": {
    "label": "Capacity (hrs/day)",
    "required": false,
    "type": "number",
    "min": 0
  },
  "shifts": {
    "label": "Shifts",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cost_centre": {
    "label": "Cost centre",
    "required": false
  },
  "machine_rate_hr": {
    "label": "Machine rate ₹/hr",
    "required": false,
    "type": "money",
    "min": 0
  },
  "labour_rate_hr": {
    "label": "Labour rate ₹/hr",
    "required": false,
    "type": "money",
    "min": 0
  },
  "std_oee_target": {
    "label": "Std. OEE target %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "wc",
  validation,
  rows: [] as WcRecord[],
  registration: ["PP","wc","Work centres","PP01 - Production Master Data","Work centre*|id:WC:0;Description*|txt;Plant*|plant;Category|pick:Press,Welding,Paint,CNC,Assembly,Inspection;Capacity (hrs/day)|num:16:24;Shifts|num:2:3;Cost centre|ref:cc;Machine rate ₹/hr|money:400:2200;Labour rate ₹/hr|money:180:350;Std. OEE target %|pct:65:80;Status|st:Running,Breakdown,Idle,Changeover",12,{"rows":[["PR-400","400T mechanical press line","P100","Press",16,2,null,1650,240,75,"Running"],["PR-250","250T hydraulic press","P100","Press",16,2,null,1250,240,75,"Changeover"],["PR-150","150T press","P100","Press",16,2,null,980,220,75,"Running"],["PR-PRG","200T progressive die press","P100","Press",16,2,null,1450,240,78,"Breakdown"],["WL-ROB1","Robotic MIG cell 1","P100","Welding",16,2,null,1100,260,70,"Running"],["WL-SPT2","Spot weld station 2","P100","Welding",16,2,null,620,220,72,"Idle"],["PT-ED1","CED paint line","P100","Paint",24,3,null,2100,240,80,"Running"],["AS-01","Assembly cell 1","P100","Assembly",16,2,null,450,240,80,"Running"],["QA-PDI","Pre-dispatch inspection","P100","Inspection",16,2,null,300,280,90,"Running"],["CN-VMC1","CNC VMC 1","P200","CNC",24,3,null,1350,300,72,"Running"],["CN-VMC2","CNC VMC 2","P200","CNC",24,3,null,1350,300,72,"Running"],["CN-TRN1","CNC turning centre","P200","CNC",24,3,null,1180,300,72,"Idle"]]}] as const
}
