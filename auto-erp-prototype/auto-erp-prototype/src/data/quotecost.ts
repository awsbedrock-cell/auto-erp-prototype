import type { EntitySpec } from "../app/lib/validation"

export interface QuotecostRecord {
  "quote_cost": string
  "rfq": string
  "part": string
  "gross_weight_kg": number
  "net_weight_kg": number
  "rm_rate_kg": number
  "scrap_recovery_kg": number
  "conversion": number
  "overheads": number
  "profit": number
  "tool_cost": number
  "piece_price": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "quote_cost": {
    "label": "Quote cost",
    "required": true
  },
  "rfq": {
    "label": "RFQ",
    "required": false
  },
  "part": {
    "label": "Part",
    "required": false
  },
  "gross_weight_kg": {
    "label": "Gross weight kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "net_weight_kg": {
    "label": "Net weight kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "rm_rate_kg": {
    "label": "RM rate ₹/kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "scrap_recovery_kg": {
    "label": "Scrap recovery ₹/kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "conversion": {
    "label": "Conversion ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "overheads": {
    "label": "Overheads %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "profit": {
    "label": "Profit %",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "tool_cost": {
    "label": "Tool cost ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "piece_price": {
    "label": "Piece price ₹",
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
  key: "quotecost",
  validation,
  rows: [] as QuotecostRecord[],
  registration: ["CO","quotecost","RFQ costing (new part)","CO03 - Product Costing","Quote cost*|id:QC-:500;RFQ|ref:rfqin;Part|txt;Gross weight kg|num:0.2:3:3;Net weight kg|num:0.15:2.8:3;RM rate ₹/kg|num:60:80:2;Scrap recovery ₹/kg|num:28:34:2;Conversion ₹|money:8:120;Overheads %|pct:8:15;Profit %|pct:8:12;Tool cost ₹|money:400000:4000000;Piece price ₹|money:40:700;Status|st:Draft,Submitted",12,{}] as const
}
