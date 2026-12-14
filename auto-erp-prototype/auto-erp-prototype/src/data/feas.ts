import type { EntitySpec } from "../app/lib/validation"

export interface FeasRecord {
  "review": string
  "rfq": string
  "press_tonnage_ok": string
  "material_available": string
  "capacity_ok": string
  "new_tooling_needed": string
  "special_characteristics": number
  "team_sign_off": string
  "result": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "review": {
    "label": "Review",
    "required": true
  },
  "rfq": {
    "label": "RFQ",
    "required": false
  },
  "press_tonnage_ok": {
    "label": "Press tonnage OK",
    "required": false
  },
  "material_available": {
    "label": "Material available",
    "required": false
  },
  "capacity_ok": {
    "label": "Capacity OK",
    "required": false
  },
  "new_tooling_needed": {
    "label": "New tooling needed",
    "required": false
  },
  "special_characteristics": {
    "label": "Special characteristics",
    "required": false,
    "type": "number",
    "min": 0
  },
  "team_sign_off": {
    "label": "Team sign-off",
    "required": false
  },
  "result": {
    "label": "Result",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "feas",
  validation,
  rows: [] as FeasRecord[],
  registration: ["CRM","feas","Feasibility reviews","CR02 - New Business (RFQ to Nomination)","Review*|id:FR-:300;RFQ|ref:rfqin;Press tonnage OK|bool:.8;Material available|bool:.9;Capacity OK|bool:.7;New tooling needed|bool:.8;Special characteristics|qty:0:4;Team sign-off|pick:Done,Pending;Result|pick:Feasible,Feasible with changes,Not feasible;Status|st:Closed,Open",14,{}] as const
}
