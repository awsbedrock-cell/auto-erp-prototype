import type { EntitySpec } from "../app/lib/validation"

export interface RoutingRecord {
  "material": string
  "op_no": number
  "operation": string
  "work_centre": string
  "setup_min": number
  "cycle_time_sec": number
  "die_fixture": string
  "control_key": string
  "inspection_point": string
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
  "op_no": {
    "label": "Op no",
    "required": false,
    "type": "number",
    "min": 0
  },
  "operation": {
    "label": "Operation",
    "required": false
  },
  "work_centre": {
    "label": "Work centre",
    "required": true
  },
  "setup_min": {
    "label": "Setup min",
    "required": false,
    "type": "number",
    "min": 0
  },
  "cycle_time_sec": {
    "label": "Cycle time sec",
    "required": false,
    "type": "number",
    "min": 0
  },
  "die_fixture": {
    "label": "Die / fixture",
    "required": false
  },
  "control_key": {
    "label": "Control key",
    "required": false
  },
  "inspection_point": {
    "label": "Inspection point",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "routing",
  validation,
  rows: [] as RoutingRecord[],
  registration: ["PP","routing","Routings and operations","PP01 - Production Master Data","Material*|ref:mat;Op no|qty:10:60;Operation|txt;Work centre*|ref:wc;Setup min|num:10:60;Cycle time sec|num:4:90;Die / fixture|txt;Control key|pick:PP01 (in-house),PP02 (external);Inspection point|bool;Status|st:Active",0,{}] as const
}
