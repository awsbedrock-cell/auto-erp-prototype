import type { EntitySpec } from "../app/lib/validation"

export interface AslRecord {
  "vendor": string
  "material": string
  "ppap_level": string
  "ppap_status": string
  "psw_date": string
  "next_requalification": string
  "supply_allowed": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "ppap_level": {
    "label": "PPAP level",
    "required": false
  },
  "ppap_status": {
    "label": "PPAP status",
    "required": false
  },
  "psw_date": {
    "label": "PSW date",
    "required": false,
    "type": "date"
  },
  "next_requalification": {
    "label": "Next requalification",
    "required": false,
    "type": "date"
  },
  "supply_allowed": {
    "label": "Supply allowed",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "asl",
  validation,
  rows: [] as AslRecord[],
  registration: ["MM","asl","Approved supplier list (PPAP)","MM01 - Material Master Data","Vendor*|ref:vend;Material*|ref:mat;PPAP level|pick:Level 3,Level 2,Level 1;PPAP status|st:Approved,Interim,Pending,Rejected;PSW date|date:-400:-10;Next requalification|date:-20:300;Supply allowed|bool:.85;Status|st:Active",24,{}] as const
}
