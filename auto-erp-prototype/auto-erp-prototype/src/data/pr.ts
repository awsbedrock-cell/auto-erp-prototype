import type { EntitySpec } from "../app/lib/validation"

export interface PrRecord {
  "pr_no": string
  "source": string
  "material": string
  "qty": number
  "required_date": string
  "plant": string
  "requisitioner": string
  "fixed_vendor": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "pr_no": {
    "label": "PR no",
    "required": true
  },
  "source": {
    "label": "Source",
    "required": false
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": true,
    "type": "number",
    "min": 0
  },
  "required_date": {
    "label": "Required date",
    "required": false,
    "type": "date"
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "requisitioner": {
    "label": "Requisitioner",
    "required": false
  },
  "fixed_vendor": {
    "label": "Fixed vendor",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pr",
  validation,
  rows: [] as PrRecord[],
  registration: ["MM","pr","Purchase requisitions","MM02 - Direct Material Procurement","PR no*|id:PR:10040000;Source|pick:MRP,Manual,Maintenance order,Project (WBS);Material*|ref:mat;Qty*|qty:100:20000;Required date|date:-3:30;Plant|plant;Requisitioner|person;Fixed vendor|ref:vend;Status|st:Open,Converted,Rejected",40,{}] as const
}
