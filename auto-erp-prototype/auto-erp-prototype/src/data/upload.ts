import type { EntitySpec } from "../app/lib/validation"

export interface UploadRecord {
  "upload": string
  "object": string
  "rows": number
  "passed": number
  "errors": number
  "run_by": string
  "run_on": string
  "mode": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "upload": {
    "label": "Upload",
    "required": true
  },
  "object": {
    "label": "Object",
    "required": false
  },
  "rows": {
    "label": "Rows",
    "required": false,
    "type": "number",
    "min": 0
  },
  "passed": {
    "label": "Passed",
    "required": false,
    "type": "number",
    "min": 0
  },
  "errors": {
    "label": "Errors",
    "required": false,
    "type": "number",
    "min": 0
  },
  "run_by": {
    "label": "Run by",
    "required": false
  },
  "run_on": {
    "label": "Run on",
    "required": false,
    "type": "date"
  },
  "mode": {
    "label": "Mode",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "upload",
  validation,
  rows: [] as UploadRecord[],
  registration: ["ADM","upload","Data migration / upload log","ADM04 - Data Migration","Upload*|id:UP-:100;Object|pick:GL master,Cost centres,Customer BP,Vendor BP,Material master,BOM,Routing,Info records,Open POs,Open SAs,Opening stock with batch,Open AR items,Open AP items,GL balances,Fixed assets,Inspection plans,Equipment & plans,Projects & WBS,Price conditions;Rows|qty:20:8000;Passed|qty:20:8000;Errors|qty:0:40;Run by|person;Run on|date:-90:-1;Mode|pick:Test run,Live;Status|st:Posted,Error,Test OK",30,{}] as const
}
