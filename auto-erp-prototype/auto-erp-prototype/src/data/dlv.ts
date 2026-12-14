import type { EntitySpec } from "../app/lib/validation"

export interface DlvRecord {
  "delivery_no": string
  "ref_doc": string
  "customer": string
  "material": string
  "qty": number
  "batch": string
  "plant": string
  "picking": string
  "packing_labels": string
  "pdi": string
  "gi_posted": string
  "vehicle_no": string
  "lr_no": string
  "asn": string
  "gate_out_time": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "delivery_no": {
    "label": "Delivery no",
    "required": true
  },
  "ref_doc": {
    "label": "Ref. doc",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "qty": {
    "label": "Qty",
    "required": true,
    "type": "number",
    "min": 0
  },
  "batch": {
    "label": "Batch",
    "required": false
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "picking": {
    "label": "Picking",
    "required": false
  },
  "packing_labels": {
    "label": "Packing / labels",
    "required": false
  },
  "pdi": {
    "label": "PDI",
    "required": false
  },
  "gi_posted": {
    "label": "GI posted",
    "required": false
  },
  "vehicle_no": {
    "label": "Vehicle no",
    "required": false
  },
  "lr_no": {
    "label": "LR no",
    "required": false
  },
  "asn": {
    "label": "ASN",
    "required": false
  },
  "gate_out_time": {
    "label": "Gate-out time",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "dlv",
  validation,
  rows: [] as DlvRecord[],
  registration: ["SD","dlv","Outbound deliveries","SD04 - Delivery and Dispatch","Delivery no*|id:DLV:800000;Ref. doc|txt;Customer*|ref:cust;Material*|ref:mat;Qty*|qty;Batch|txt;Plant|plant;Picking|st:Done,Open;Packing / labels|st:Done,Open;PDI|st:Pass,Pending,Fail;GI posted|bool;Vehicle no|txt;LR no|txt;ASN|txt;Gate-out time|txt;Status|st:Delivered,Open,Blocked",0,{}] as const
}
