import type { EntitySpec } from "../app/lib/validation"

export interface AuditlogRecord {
  "change_no": string
  "object": string
  "object_key": string
  "field": string
  "old_value": string
  "new_value": string
  "changed_by": string
  "changed_at": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "change_no": {
    "label": "Change no",
    "required": true
  },
  "object": {
    "label": "Object",
    "required": false
  },
  "object_key": {
    "label": "Object key",
    "required": false
  },
  "field": {
    "label": "Field",
    "required": false
  },
  "old_value": {
    "label": "Old value",
    "required": false
  },
  "new_value": {
    "label": "New value",
    "required": false
  },
  "changed_by": {
    "label": "Changed by",
    "required": false
  },
  "changed_at": {
    "label": "Changed at",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "auditlog",
  validation,
  rows: [] as AuditlogRecord[],
  registration: ["ADM","auditlog","Change documents (audit trail)","ADM01 - Users and roles","Change no*|id:CHG-:100000;Object|pick:Customer,Vendor,Material,Price,Bank details,BOM,Credit limit;Object key|doc:OBJ;Field|pick:Bank account,Credit limit,Price,Payment terms,GSTIN,Scrap %;Old value|txt:—;New value|txt:—;Changed by|person;Changed at|date:-30:0;Status|st:Logged",40,{}] as const
}
