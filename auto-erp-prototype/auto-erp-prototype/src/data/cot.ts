import type { EntitySpec } from "../app/lib/validation"

export interface CotRecord {
  "tool_id": string
  "description": string
  "customer": string
  "part": string
  "owner_po_loi": string
  "tool_value": number
  "recovered_so_far": number
  "location": string
  "insured": string
  "last_physical_verification": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "tool_id": {
    "label": "Tool ID",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "part": {
    "label": "Part",
    "required": false
  },
  "owner_po_loi": {
    "label": "Owner PO / LOI",
    "required": false
  },
  "tool_value": {
    "label": "Tool value",
    "required": false,
    "type": "money",
    "min": 0
  },
  "recovered_so_far": {
    "label": "Recovered so far",
    "required": false,
    "type": "money",
    "min": 0
  },
  "location": {
    "label": "Location",
    "required": false
  },
  "insured": {
    "label": "Insured",
    "required": false
  },
  "last_physical_verification": {
    "label": "Last physical verification",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cot",
  validation,
  rows: [] as CotRecord[],
  registration: ["FI","cot","Customer-owned tooling register","FI06 - Asset Accounting","Tool ID*|id:COT-:500;Description|pick:Blanking die,Progressive die,Weld fixture,Checking gauge,Bending die;Customer|ref:cust;Part|ref:mat;Owner PO / LOI|doc:LOI;Tool value|money:300000:4000000;Recovered so far|money:0:3000000;Location|plant;Insured|bool:.7;Last physical verification|date:-200:-5;Status|st:In use,Under repair,Returned to customer",20,{}] as const
}
