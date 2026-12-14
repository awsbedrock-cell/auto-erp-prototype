import type { EntitySpec } from "../app/lib/validation"

export interface PoRecord {
  "po_no": string
  "po_type": string
  "vendor": string
  "material": string
  "qty": number
  "net_price": number
  "po_value": number
  "delivery_date": string
  "plant": string
  "release": string
  "gr_status": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "po_no": {
    "label": "PO no",
    "required": true
  },
  "po_type": {
    "label": "PO type",
    "required": false
  },
  "vendor": {
    "label": "Vendor",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": false
  },
  "qty": {
    "label": "Qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "net_price": {
    "label": "Net price ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "po_value": {
    "label": "PO value ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "delivery_date": {
    "label": "Delivery date",
    "required": false,
    "type": "date"
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "release": {
    "label": "Release",
    "required": false
  },
  "gr_status": {
    "label": "GR status",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "po",
  validation,
  rows: [] as PoRecord[],
  registration: ["MM","po","Purchase orders","MM02 - Direct Material Procurement","PO no*|id:PO:4500020000;PO type|pick:Standard,Subcontract,Service,Capex,Import,Tooling;Vendor*|ref:vend;Material|ref:mat;Qty|qty:100:20000;Net price ₹|money:1:900;PO value ₹|money:20000:8000000;Delivery date|date:-15:40;Plant|plant;Release|st:Approved,Pending,Rejected;GR status|st:Open,Partial,Delivered;Status|st:Open,Closed",50,{}] as const
}
