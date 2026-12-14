import type { EntitySpec } from "../app/lib/validation"

export interface SrclistRecord {
  "material": string
  "vendor": string
  "quota": number
  "fixed_source": string
  "valid_from": string
  "valid_to": string
  "blocked": string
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
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "quota": {
    "label": "Quota %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "fixed_source": {
    "label": "Fixed source",
    "required": false
  },
  "valid_from": {
    "label": "Valid from",
    "required": false,
    "type": "date"
  },
  "valid_to": {
    "label": "Valid to",
    "required": false,
    "type": "date"
  },
  "blocked": {
    "label": "Blocked",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "srclist",
  validation,
  rows: [] as SrclistRecord[],
  registration: ["MM","srclist","Source list and quota","MM01 - Material Master Data","Material*|ref:mat;Vendor*|ref:vend;Quota %|pct:20:80;Fixed source|bool:.4;Valid from|date:-200:-30;Valid to|date:60:300;Blocked|bool:.05;Status|st:Active",24,{}] as const
}
