import type { EntitySpec } from "../app/lib/validation"

export interface PfmeaRecord {
  "line": string
  "material": string
  "operation": string
  "failure_mode": string
  "s": number
  "o": number
  "d": number
  "rpn": number
  "action": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "line": {
    "label": "Line",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "operation": {
    "label": "Operation",
    "required": false
  },
  "failure_mode": {
    "label": "Failure mode",
    "required": false
  },
  "s": {
    "label": "S",
    "required": false,
    "type": "number",
    "min": 0
  },
  "o": {
    "label": "O",
    "required": false,
    "type": "number",
    "min": 0
  },
  "d": {
    "label": "D",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rpn": {
    "label": "RPN",
    "required": false,
    "type": "number",
    "min": 0
  },
  "action": {
    "label": "Action",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pfmea",
  validation,
  rows: [] as PfmeaRecord[],
  registration: ["QM","pfmea","PFMEA","QM03 - New Part Development (APQP / PPAP)","Line*|id:FM-:1;Material|ref:mat;Operation|pick:Blanking,Piercing,Forming,Welding,Plating,Packing;Failure mode|pick:Burr,Hole missing,Crack,Weld undercut,Peel-off,Mix-up;S|qty:4:9;O|qty:2:6;D|qty:2:7;RPN|qty:20:300;Action|pick:—,Poka-yoke sensor,Die sharpening frequency,Vision camera,Weld parameter lock;Status|st:Open,Closed",30,{}] as const
}
