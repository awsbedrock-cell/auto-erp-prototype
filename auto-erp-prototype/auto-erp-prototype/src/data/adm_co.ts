import type { EntitySpec } from "../app/lib/validation"

export interface AdmCoRecord {
  "company_code": string
  "name": string
  "gstin": string
  "pan": string
  "cin": string
  "currency": string
  "fiscal_year_variant": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "company_code": {
    "label": "Company code",
    "required": true
  },
  "name": {
    "label": "Name",
    "required": true
  },
  "gstin": {
    "label": "GSTIN",
    "required": false,
    "type": "gstin"
  },
  "pan": {
    "label": "PAN",
    "required": true,
    "type": "pan"
  },
  "cin": {
    "label": "CIN",
    "required": false
  },
  "currency": {
    "label": "Currency",
    "required": false
  },
  "fiscal_year_variant": {
    "label": "Fiscal year variant",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "adm_co",
  validation,
  rows: [] as AdmCoRecord[],
  registration: ["ADM","adm_co","Company codes","ADM00 - Organisation","Company code*|id:CC:0;Name*|txt;GSTIN|gstin;PAN*|pan;CIN|txt;Currency|pick:INR;Fiscal year variant|pick:V3 (Apr–Mar);Status|st:Active",1,{"rows":[["1000","Vikram Autocomp Pvt Ltd","06AABCV1234R1Z5","AABCV1234R","U34300HR2009PTC039120"]]}] as const
}
