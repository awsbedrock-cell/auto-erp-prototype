import type { EntitySpec } from "../app/lib/validation"

export interface RfqinRecord {
  "rfq": string
  "customer": string
  "programme": string
  "parts": number
  "annual_volume": number
  "received": string
  "due": string
  "feasibility": string
  "stage": string
  "value_annual": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "rfq": {
    "label": "RFQ",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "programme": {
    "label": "Programme",
    "required": false
  },
  "parts": {
    "label": "Parts",
    "required": false,
    "type": "number",
    "min": 0
  },
  "annual_volume": {
    "label": "Annual volume",
    "required": false,
    "type": "number",
    "min": 0
  },
  "received": {
    "label": "Received",
    "required": false,
    "type": "date"
  },
  "due": {
    "label": "Due",
    "required": false,
    "type": "date"
  },
  "feasibility": {
    "label": "Feasibility",
    "required": false
  },
  "stage": {
    "label": "Stage",
    "required": false
  },
  "value_annual": {
    "label": "Value ₹ (annual)",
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
  key: "rfqin",
  validation,
  rows: [] as RfqinRecord[],
  registration: ["CRM","rfqin","Customer RFQs","CR02 - New Business (RFQ to Nomination)","RFQ*|id:CRFQ-:300;Customer*|ref:cust;Programme|pick:YED (EV SUV),Q-segment refresh,X-model compact,Ioniq-based,Platform M-200;Parts|qty:1:12;Annual volume|qty:20000:400000;Received|date:-90:-5;Due|date:-20:30;Feasibility|st:Feasible,Feasible with changes,Not feasible,Pending;Stage|pick:Received,Feasibility,Costing,Quoted,Negotiation,Nominated,Lost;Value ₹ (annual)|money:2000000:90000000;Status|st:Open,Won,Lost",18,{}] as const
}
