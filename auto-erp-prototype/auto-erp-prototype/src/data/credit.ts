import type { EntitySpec } from "../app/lib/validation"

export interface CreditRecord {
  "customer": string
  "credit_segment": string
  "credit_limit": number
  "receivables": number
  "open_deliveries": number
  "utilisation": number
  "risk_class": string
  "blocked_documents": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer": {
    "label": "Customer",
    "required": true
  },
  "credit_segment": {
    "label": "Credit segment",
    "required": false
  },
  "credit_limit": {
    "label": "Credit limit",
    "required": false,
    "type": "money",
    "min": 0
  },
  "receivables": {
    "label": "Receivables",
    "required": false,
    "type": "money",
    "min": 0
  },
  "open_deliveries": {
    "label": "Open deliveries",
    "required": false,
    "type": "money",
    "min": 0
  },
  "utilisation": {
    "label": "Utilisation %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "risk_class": {
    "label": "Risk class",
    "required": false
  },
  "blocked_documents": {
    "label": "Blocked documents",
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
  key: "credit",
  validation,
  rows: [] as CreditRecord[],
  registration: ["SD","credit","Credit control","SD01 - Sales Master Data","Customer*|ref:cust;Credit segment|pick:OEM-A,OEM-B,Dealer,Export;Credit limit|money:1000000:60000000;Receivables|money:100000:40000000;Open deliveries|money:0:5000000;Utilisation %|pct:20:110;Risk class|pick:Low,Medium,High;Blocked documents|qty:0:4;Status|st:OK,Warning,Over limit",13,{}] as const
}
