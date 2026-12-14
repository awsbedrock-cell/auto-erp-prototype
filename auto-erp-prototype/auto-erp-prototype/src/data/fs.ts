import type { EntitySpec } from "../app/lib/validation"

export interface FsRecord {
  "line": string
  "note": string
  "nov_26": number
  "ytd": number
  "prev_ytd": number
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
  "note": {
    "label": "Note",
    "required": false
  },
  "nov_26": {
    "label": "Nov-26 ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "ytd": {
    "label": "YTD ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "prev_ytd": {
    "label": "Prev YTD ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "fs",
  validation,
  rows: [] as FsRecord[],
  registration: ["FI","fs","Financial statements (Schedule III)","FI08 - Period End Closing","Line*|pick:Revenue from operations,Other income,Cost of materials consumed,Changes in inventories,Employee benefit expense,Finance costs,Depreciation,Other expenses,Profit before tax,Trade receivables,Inventories,Trade payables – MSME,Trade payables – others;Note|pick:21,22,23,24,25,26,27,28,—,12,10,17,17;Nov-26 ₹|money:1000000:180000000;YTD ₹|money:5000000:900000000;Prev YTD ₹|money:5000000:800000000;Status|st:Draft",13,{}] as const
}
