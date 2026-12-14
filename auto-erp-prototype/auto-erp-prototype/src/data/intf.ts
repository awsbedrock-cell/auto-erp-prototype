import type { EntitySpec } from "../app/lib/validation"

export interface IntfRecord {
  "message": string
  "interface": string
  "direction": string
  "object": string
  "timestamp": string
  "response_ms": number
  "attempts": number
  "error": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "message": {
    "label": "Message",
    "required": true
  },
  "interface": {
    "label": "Interface",
    "required": false
  },
  "direction": {
    "label": "Direction",
    "required": false
  },
  "object": {
    "label": "Object",
    "required": false
  },
  "timestamp": {
    "label": "Timestamp",
    "required": false,
    "type": "date"
  },
  "response_ms": {
    "label": "Response ms",
    "required": false,
    "type": "number",
    "min": 0
  },
  "attempts": {
    "label": "Attempts",
    "required": false,
    "type": "number",
    "min": 0
  },
  "error": {
    "label": "Error",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "intf",
  validation,
  rows: [] as IntfRecord[],
  registration: ["ADM","intf","Interface monitor","ADM03 - Integrations","Message*|id:MSG-:900000;Interface|pick:E-invoice IRP (via GSP),E-way bill (NIC),OEM portal – Maruti,EDI – Tata DELFOR,EDI – DESADV,Bank H2H – SBI,Bank statement MT940,Weighbridge,Payroll (greytHR),TReDS;Direction|pick:Outbound,Inbound;Object|doc:DOC;Timestamp|date:-5:0;Response ms|qty:120:4200;Attempts|qty:1:3;Error|pick:—,—,—,—,GSTIN of buyer inactive,Duplicate IRN request,Schedule part not found,Bank cut-off missed,Timeout;Status|st:Success,Failed,Retrying",60,{}] as const
}
