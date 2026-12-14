import type { EntitySpec } from "../app/lib/validation"

export interface ShipbillRecord {
  "export_inv": string
  "customer": string
  "shipping_bill": string
  "port": string
  "incoterm": string
  "containers": number
  "packing_list": string
  "certificate_of_origin": string
  "lut": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "export_inv": {
    "label": "Export inv",
    "required": true
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "shipping_bill": {
    "label": "Shipping bill",
    "required": false
  },
  "port": {
    "label": "Port",
    "required": false
  },
  "incoterm": {
    "label": "Incoterm",
    "required": false
  },
  "containers": {
    "label": "Containers",
    "required": false,
    "type": "number",
    "min": 0
  },
  "packing_list": {
    "label": "Packing list",
    "required": false
  },
  "certificate_of_origin": {
    "label": "Certificate of origin",
    "required": false
  },
  "lut": {
    "label": "LUT",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "shipbill",
  validation,
  rows: [] as ShipbillRecord[],
  registration: ["SD","shipbill","Export documents","SD05 - Billing","Export inv*|id:EXP-:600;Customer|ref:cust;Shipping bill|doc:SB;Port|pick:Nhava Sheva,Mundra;Incoterm|pick:FOB,CIF,DAP;Containers|qty:1:4;Packing list|pick:Done;Certificate of origin|pick:Issued,Pending;LUT|pick:AD0612260001234;Status|st:Shipped,Draft",8,{}] as const
}
