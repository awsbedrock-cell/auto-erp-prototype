import type { EntitySpec } from "../app/lib/validation"

export interface MrpsetRecord {
  "material": string
  "mrp_controller": string
  "mrp_type": string
  "lot_size": string
  "safety_stock": number
  "reorder_point": number
  "in_house_prod_days": number
  "planned_delivery_days": number
  "gr_processing_days": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material",
    "required": true
  },
  "mrp_controller": {
    "label": "MRP controller",
    "required": false
  },
  "mrp_type": {
    "label": "MRP type",
    "required": false
  },
  "lot_size": {
    "label": "Lot size",
    "required": false
  },
  "safety_stock": {
    "label": "Safety stock",
    "required": false,
    "type": "number",
    "min": 0
  },
  "reorder_point": {
    "label": "Reorder point",
    "required": false,
    "type": "number",
    "min": 0
  },
  "in_house_prod_days": {
    "label": "In-house prod. days",
    "required": false,
    "type": "number",
    "min": 0
  },
  "planned_delivery_days": {
    "label": "Planned delivery days",
    "required": false,
    "type": "number",
    "min": 0
  },
  "gr_processing_days": {
    "label": "GR processing days",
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
  key: "mrpset",
  validation,
  rows: [] as MrpsetRecord[],
  registration: ["PP","mrpset","MRP settings","PP01 - Production Master Data","Material*|ref:mat;MRP controller|pick:101 Press,102 Weld,103 Machining,201 Purchase;MRP type|pick:PD,VB,ND;Lot size|pick:EX,FX,WB;Safety stock|qty:0:5000;Reorder point|qty:0:3000;In-house prod. days|qty:1:5;Planned delivery days|qty:2:20;GR processing days|qty:0:1;Status|st:Active",24,{}] as const
}
