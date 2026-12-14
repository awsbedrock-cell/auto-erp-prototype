import type { EntitySpec } from "../app/lib/validation"

export interface SchuplRecord {
  "upload_id": string
  "customer": string
  "source": string
  "release_no": string
  "received_on": string
  "lines": number
  "lines_changed": number
  "qty_increase": number
  "qty_decrease": number
  "errors": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "upload_id": {
    "label": "Upload ID",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "source": {
    "label": "Source",
    "required": false
  },
  "release_no": {
    "label": "Release no",
    "required": false
  },
  "received_on": {
    "label": "Received on",
    "required": false,
    "type": "date"
  },
  "lines": {
    "label": "Lines",
    "required": false,
    "type": "number",
    "min": 0
  },
  "lines_changed": {
    "label": "Lines changed",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_increase": {
    "label": "Qty increase",
    "required": false,
    "type": "number",
    "min": 0
  },
  "qty_decrease": {
    "label": "Qty decrease",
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
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "schupl",
  validation,
  rows: [] as SchuplRecord[],
  registration: ["SD","schupl","OEM schedule uploads","SD02 - OEM Sales (Scheduling Agreement)","Upload ID*|id:UPL-:700;Customer*|ref:cust;Source|pick:OEM portal,EDI DELFOR,Excel;Release no|doc:REL;Received on|date:-20:0;Lines|qty:10:80;Lines changed|qty:0:12;Qty increase|qty:0:5000;Qty decrease|qty:0:3000;Errors|qty:0:3;Status|st:Posted,Error,Pending",22,{}] as const
}
