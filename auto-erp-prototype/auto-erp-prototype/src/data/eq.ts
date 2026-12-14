import type { EntitySpec } from "../app/lib/validation"

export interface EqRecord {
  "equipment": string
  "description": string
  "functional_location": string
  "make": string
  "serial_no": string
  "warranty_to": string
  "criticality": string
  "running_hrs": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "equipment": {
    "label": "Equipment",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "functional_location": {
    "label": "Functional location",
    "required": false
  },
  "make": {
    "label": "Make",
    "required": false
  },
  "serial_no": {
    "label": "Serial no",
    "required": false
  },
  "warranty_to": {
    "label": "Warranty to",
    "required": false,
    "type": "date"
  },
  "criticality": {
    "label": "Criticality",
    "required": false
  },
  "running_hrs": {
    "label": "Running hrs",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "eq",
  validation,
  rows: [] as EqRecord[],
  registration: ["PM","eq","Equipment","PM01 - Maintenance Master Data","Equipment*|id:EQ:10000;Description*|pick:400T press,250T hydraulic press,Progressive press,Robot MIG,Spot welder,ED paint oven,Air compressor 50HP,DG set 500kVA,CNC VMC,CNC lathe,EOT crane 10T,Cooling tower;Functional location|ref:floc;Make|pick:Schuler,Amada,Fanuc,ABB,Atlas Copco,Kirloskar,Haas,Ace Micromatic;Serial no|doc:SN;Warranty to|date:-300:600;Criticality|pick:A,B,C;Running hrs|qty:2000:40000;Status|st:Running,Breakdown,Under PM",24,{}] as const
}
