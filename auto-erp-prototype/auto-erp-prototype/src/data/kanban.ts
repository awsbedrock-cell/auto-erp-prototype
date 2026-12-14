import type { EntitySpec } from "../app/lib/validation"

export interface KanbanRecord {
  "control_cycle": string
  "material": string
  "supply_area": string
  "bins": number
  "qty_per_bin": number
  "full": number
  "empty": number
  "replenishment": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "control_cycle": {
    "label": "Control cycle",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "supply_area": {
    "label": "Supply area",
    "required": false
  },
  "bins": {
    "label": "Bins",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_per_bin": {
    "label": "Qty per bin",
    "required": false,
    "type": "number",
    "min": 0
  },
  "full": {
    "label": "Full",
    "required": false,
    "type": "number",
    "min": 0
  },
  "empty": {
    "label": "Empty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "replenishment": {
    "label": "Replenishment",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "kanban",
  validation,
  rows: [] as KanbanRecord[],
  registration: ["PP","kanban","Kanban control cycles","PP02 - Demand and Planning","Control cycle*|id:KC-:10;Material*|ref:mat;Supply area|pick:Weld line,Assembly,Paint loading;Bins|qty:4:12;Qty per bin|qty:50:300;Full|qty:1:8;Empty|qty:0:6;Replenishment|pick:In-house,Stock transfer,External;Status|st:Active",14,{}] as const
}
