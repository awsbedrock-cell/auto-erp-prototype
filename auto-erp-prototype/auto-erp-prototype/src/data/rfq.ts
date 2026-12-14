import type { EntitySpec } from "../app/lib/validation"

export interface RfqRecord {
  "rfq": string
  "material": string
  "vendor_1": string
  "price_1": number
  "vendor_2": string
  "price_2": number
  "vendor_3": string
  "price_3": number
  "l1_vendor": string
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
  "material": {
    "label": "Material",
    "required": true
  },
  "vendor_1": {
    "label": "Vendor 1",
    "required": false
  },
  "price_1": {
    "label": "Price 1",
    "required": false,
    "type": "money",
    "min": 0
  },
  "vendor_2": {
    "label": "Vendor 2",
    "required": false
  },
  "price_2": {
    "label": "Price 2",
    "required": false,
    "type": "money",
    "min": 0
  },
  "vendor_3": {
    "label": "Vendor 3",
    "required": false
  },
  "price_3": {
    "label": "Price 3",
    "required": false,
    "type": "money",
    "min": 0
  },
  "l1_vendor": {
    "label": "L1 vendor",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "rfq",
  validation,
  rows: [] as RfqRecord[],
  registration: ["MM","rfq","RFQ and quotation comparison","MM02 - Direct Material Procurement","RFQ*|id:RFQ:6000;Material*|ref:mat;Vendor 1|ref:vend;Price 1|money:50:800;Vendor 2|ref:vend;Price 2|money:50:800;Vendor 3|ref:vend;Price 3|money:50:800;L1 vendor|ref:vend;Status|st:Open,Awarded,Closed",16,{}] as const
}
