import type { EntitySpec } from "../app/lib/validation"

export interface ScrapstkRecord {
  "slip": string
  "shop": string
  "scrap_type": string
  "weight_kg": number
  "expected_bom_scrap_kg": number
  "variance": number
  "bin": string
  "date": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "slip": {
    "label": "Slip",
    "required": true
  },
  "shop": {
    "label": "Shop",
    "required": false
  },
  "scrap_type": {
    "label": "Scrap type",
    "required": false
  },
  "weight_kg": {
    "label": "Weight kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "expected_bom_scrap_kg": {
    "label": "Expected (BOM scrap) kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "variance": {
    "label": "Variance %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "bin": {
    "label": "Bin",
    "required": false
  },
  "date": {
    "label": "Date",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "scrapstk",
  validation,
  rows: [] as ScrapstkRecord[],
  registration: ["MM","scrapstk","Process scrap weighing","MM06 - Inventory Management","Slip*|id:SW-:800;Shop|pick:Press shop,CNC shop,Weld shop;Scrap type|pick:CRCA skeleton,HR scrap,Turning chips,Aluminium swarf,MS punching;Weight kg|qty:50:1500;Expected (BOM scrap) kg|qty:50:1500;Variance %|num:-8:12:1;Bin|pick:Bin-1,Bin-2,Bin-3;Date|date:-30:0;Status|st:Posted",30,{}] as const
}
