import type { EntitySpec } from "../app/lib/validation"

export interface PverRecord {
  "material": string
  "version": string
  "bom_alt": string
  "routing_group": string
  "lot_size_from": number
  "lot_size_to": number
  "repetitive": string
  "valid_to": string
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
  "version": {
    "label": "Version",
    "required": false
  },
  "bom_alt": {
    "label": "BOM alt",
    "required": false
  },
  "routing_group": {
    "label": "Routing group",
    "required": false
  },
  "lot_size_from": {
    "label": "Lot size from",
    "required": false,
    "type": "number",
    "min": 0
  },
  "lot_size_to": {
    "label": "Lot size to",
    "required": false,
    "type": "number",
    "min": 0
  },
  "repetitive": {
    "label": "Repetitive",
    "required": false
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pver",
  validation,
  rows: [] as PverRecord[],
  registration: ["PP","pver","Production versions","PP01 - Production Master Data","Material*|ref:mat;Version|pick:0001,0002;BOM alt|pick:1,2;Routing group|doc:RG;Lot size from|qty:1:1;Lot size to|qty:99999:99999;Repetitive|bool:.4;Valid to|date:100:900;Status|st:Active",12,{}] as const
}
