import type { EntitySpec } from "../app/lib/validation"

export interface PackinstRecord {
  "packing_instr": string
  "material": string
  "customer": string
  "packaging": string
  "qty_per_bin": number
  "bins_per_pallet": number
  "label_format": string
  "returnable": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "packing_instr": {
    "label": "Packing instr.",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "packaging": {
    "label": "Packaging",
    "required": false
  },
  "qty_per_bin": {
    "label": "Qty per bin",
    "required": false,
    "type": "number",
    "min": 0
  },
  "bins_per_pallet": {
    "label": "Bins per pallet",
    "required": false,
    "type": "number",
    "min": 0
  },
  "label_format": {
    "label": "Label format",
    "required": false
  },
  "returnable": {
    "label": "Returnable",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "packinst",
  validation,
  rows: [] as PackinstRecord[],
  registration: ["SD","packinst","Packing instructions","SD01 - Sales Master Data","Packing instr.*|id:PI-:100;Material*|ref:mat;Customer|ref:cust;Packaging|ref:mat;Qty per bin|qty:20:200;Bins per pallet|qty:4:16;Label format|pick:Maruti 2D barcode,Tata GS1-128,M&M QR,Hyundai Odette,Honda VDA 4902;Returnable|bool:.8;Status|st:Active",14,{}] as const
}
