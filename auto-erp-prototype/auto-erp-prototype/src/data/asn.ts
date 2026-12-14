import type { EntitySpec } from "../app/lib/validation"

export interface AsnRecord {
  "asn_no": string
  "delivery": string
  "customer": string
  "sent_via": string
  "sent_at": string
  "vehicle": string
  "bins": number
  "oem_acknowledgement": string
  "error": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "asn_no": {
    "label": "ASN no",
    "required": true
  },
  "delivery": {
    "label": "Delivery",
    "required": false
  },
  "customer": {
    "label": "Customer",
    "required": false
  },
  "sent_via": {
    "label": "Sent via",
    "required": false
  },
  "sent_at": {
    "label": "Sent at",
    "required": false,
    "type": "date"
  },
  "vehicle": {
    "label": "Vehicle",
    "required": false
  },
  "bins": {
    "label": "Bins",
    "required": false,
    "type": "number",
    "min": 0
  },
  "oem_acknowledgement": {
    "label": "OEM acknowledgement",
    "required": false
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
  key: "asn",
  validation,
  rows: [] as AsnRecord[],
  registration: ["SD","asn","ASN to OEM","SD04 - Delivery and Dispatch","ASN no*|id:ASN:300000;Delivery|ref:dlv;Customer|ref:cust;Sent via|pick:OEM portal,EDI DESADV;Sent at|date:-20:0;Vehicle|txt;Bins|qty:4:40;OEM acknowledgement|st:Accepted,Rejected,Pending;Error|pick:—,—,—,Part not on schedule,Qty > open schedule,Invoice not linked;Status|st:Accepted,Rejected,Pending",30,{}] as const
}
