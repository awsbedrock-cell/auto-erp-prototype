import type { EntitySpec } from "../app/lib/validation"

export interface LabelRecord {
  "label": string
  "delivery": string
  "customer": string
  "material": string
  "bin": number
  "qty_in_bin": number
  "format": string
  "printed": string
  "scanned_at_oem": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "label": {
    "label": "Label",
    "required": true
  },
  "delivery": {
    "label": "Delivery",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "bin": {
    "label": "Bin",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_in_bin": {
    "label": "Qty in bin",
    "required": false,
    "type": "number",
    "min": 0
  },
  "format": {
    "label": "Format",
    "required": false
  },
  "printed": {
    "label": "Printed",
    "required": false,
    "type": "date"
  },
  "scanned_at_oem": {
    "label": "Scanned at OEM",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "label",
  validation,
  rows: [] as LabelRecord[],
  registration: ["SD","label","OEM barcode labels","SD04 - Delivery and Dispatch","Label*|id:LBL-:700000;Delivery|doc:DLV;Customer|ref:cust;Material|ref:mat;Bin|qty:1:40;Qty in bin|qty:20:200;Format|pick:Maruti 2D,GS1-128,QR;Printed|date:-10:0;Scanned at OEM|bool:.7;Status|st:Printed,Scanned,Reprinted",40,{}] as const
}
