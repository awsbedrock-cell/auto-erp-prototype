import type { EntitySpec } from "../app/lib/validation"

export interface BomRecord {
  "parent": string
  "item": number
  "component": string
  "qty_per": number
  "uom": string
  "component_scrap": number
  "backflush": string
  "valid_from": string
  "ecn": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "parent": {
    "label": "Parent",
    "required": true
  },
  "item": {
    "label": "Item",
    "required": false,
    "type": "number",
    "min": 0
  },
  "component": {
    "label": "Component",
    "required": true
  },
  "qty_per": {
    "label": "Qty per",
    "required": true,
    "type": "number",
    "min": 0
  },
  "uom": {
    "label": "UoM",
    "required": false
  },
  "component_scrap": {
    "label": "Component scrap %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "backflush": {
    "label": "Backflush",
    "required": false
  },
  "valid_from": {
    "label": "Valid from",
    "required": false,
    "type": "date"
  },
  "ecn": {
    "label": "ECN",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "bom",
  validation,
  rows: [] as BomRecord[],
  registration: ["PP","bom","Bills of material","PP01 - Production Master Data","Parent*|ref:mat;Item|qty:10:40;Component*|ref:mat;Qty per*|num:0.001:3:3;UoM|pick:KG,NOS;Component scrap %|pct:0:12;Backflush|bool:.7;Valid from|date:-500:-100;ECN|doc:ECN;Status|st:Active",0,{}] as const
}
