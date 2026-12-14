import type { EntitySpec } from "../app/lib/validation"

export interface DeviationRecord {
  "deviation": string
  "material": string
  "batch": string
  "characteristic": string
  "actual_vs_spec": string
  "customer_consent": string
  "approver": string
  "valid_till": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "deviation": {
    "label": "Deviation",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "characteristic": {
    "label": "Characteristic",
    "required": false
  },
  "actual_vs_spec": {
    "label": "Actual vs spec",
    "required": false
  },
  "customer_consent": {
    "label": "Customer consent",
    "required": false
  },
  "approver": {
    "label": "Approver",
    "required": false
  },
  "valid_till": {
    "label": "Valid till",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "deviation",
  validation,
  rows: [] as DeviationRecord[],
  registration: ["QM","deviation","Deviation approvals","QM02 - Incoming Quality","Deviation*|id:DEV-:300;Material*|ref:mat;Batch|doc:B;Characteristic|pick:Coating thickness,Hardness,Flatness;Actual vs spec|pick:7.2 vs ≥8 µm,HRC 41 vs 42-48,0.6 vs ≤0.5 mm;Customer consent|pick:Yes,Not required,Pending;Approver|person;Valid till|date:0:30;Status|st:Approved,Pending,Rejected",10,{}] as const
}
