import type { EntitySpec } from "../app/lib/validation"

export interface TaxcodeRecord {
  "tax_code": string
  "description": string
  "type": string
  "cgst": number
  "sgst": number
  "igst": number
  "rcm": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "tax_code": {
    "label": "Tax code",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "cgst": {
    "label": "CGST %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "sgst": {
    "label": "SGST %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "igst": {
    "label": "IGST %",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rcm": {
    "label": "RCM",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "taxcode",
  validation,
  rows: [] as TaxcodeRecord[],
  registration: ["FI","taxcode","GST tax codes","FI01 - Accounting Master Data","Tax code*|id:TX:0;Description*|txt;Type|pick:Input,Output;CGST %|num:0:9;SGST %|num:0:9;IGST %|num:0:18;RCM|bool:.1;Status|st:Active",10,{"rows":[["I1","Input intra-state 18%","Input",9,9,0,"No"],["I2","Input inter-state 18%","Input",0,0,18,"No"],["I3","Input intra-state 28%","Input",14,14,0,"No"],["I4","Input inter-state 28%","Input",0,0,28,"No"],["R1","RCM – GTA freight 5%","Input",2.5,2.5,0,"Yes"],["O1","Output intra-state 18%","Output",9,9,0,"No"],["O2","Output inter-state 18%","Output",0,0,18,"No"],["O3","Output inter-state 28%","Output",0,0,28,"No"],["E0","Export under LUT 0%","Output",0,0,0,"No"],["J0","Jobwork challan – no tax","Output",0,0,0,"No"]]}] as const
}
