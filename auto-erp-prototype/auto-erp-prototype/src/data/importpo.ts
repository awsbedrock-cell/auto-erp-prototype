import type { EntitySpec } from "../app/lib/validation"

export interface ImportpoRecord {
  "shipment": string
  "vendor": string
  "po": string
  "incoterm": string
  "invoice_fc": number
  "currency": string
  "exchange_rate": number
  "boe_no": string
  "bcd": number
  "sws": number
  "igst": number
  "freight_insurance": number
  "landed_cost": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "shipment": {
    "label": "Shipment",
    "required": true
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "po": {
    "label": "PO",
    "required": false
  },
  "incoterm": {
    "label": "Incoterm",
    "required": false
  },
  "invoice_fc": {
    "label": "Invoice FC",
    "required": false,
    "type": "money",
    "min": 0
  },
  "currency": {
    "label": "Currency",
    "required": false
  },
  "exchange_rate": {
    "label": "Exchange rate",
    "required": false,
    "type": "number",
    "min": 0
  },
  "boe_no": {
    "label": "BoE no",
    "required": false
  },
  "bcd": {
    "label": "BCD %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "sws": {
    "label": "SWS ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "igst": {
    "label": "IGST ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "freight_insurance": {
    "label": "Freight & insurance ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "landed_cost": {
    "label": "Landed cost ₹",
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
  key: "importpo",
  validation,
  rows: [] as ImportpoRecord[],
  registration: ["MM","importpo","Import shipments and bill of entry","MM05 - Import Procurement","Shipment*|id:IMP-:80;Vendor*|ref:vend;PO|ref:po;Incoterm|pick:FOB,CIF,EXW;Invoice FC|money:5000:90000;Currency|pick:JPY,USD,EUR;Exchange rate|num:0.5:92:4;BoE no|doc:BE;BCD %|pct:7.5:10;SWS ₹|money:1000:40000;IGST ₹|money:10000:500000;Freight & insurance ₹|money:20000:200000;Landed cost ₹|money:200000:4000000;Status|st:Cleared,In transit,At port",10,{}] as const
}
