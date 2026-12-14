import type { EntitySpec } from "../app/lib/validation"

export interface BatchRecord {
  "batch": string
  "material": string
  "plant": string
  "heat_no": string
  "coil_no": string
  "mill": string
  "mill_tc": string
  "manufactured_on": string
  "shelf_life_exp": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "batch": {
    "label": "Batch",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "heat_no": {
    "label": "Heat no",
    "required": false
  },
  "coil_no": {
    "label": "Coil no",
    "required": false
  },
  "mill": {
    "label": "Mill",
    "required": false
  },
  "mill_tc": {
    "label": "Mill TC",
    "required": false
  },
  "manufactured_on": {
    "label": "Manufactured on",
    "required": false,
    "type": "date"
  },
  "shelf_life_exp": {
    "label": "Shelf life exp.",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "batch",
  validation,
  rows: [] as BatchRecord[],
  registration: ["MM","batch","Batches (heat / coil no.)","MM01 - Material Master Data","Batch*|id:B:2612000;Material*|ref:mat;Plant|plant;Heat no|txt;Coil no|txt;Mill|pick:JSW Vijayanagar,Tata Steel Jamshedpur,AM/NS Hazira,SAIL Bokaro;Mill TC|pick:Verified,Pending,Mismatch;Manufactured on|date:-120:-1;Shelf life exp.|date:30:400;Status|st:Unrestricted,Quality,Blocked",0,{}] as const
}
