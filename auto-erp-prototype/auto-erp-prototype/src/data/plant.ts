import type { EntitySpec } from "../app/lib/validation"

export interface PlantRecord {
  "plant": string
  "plant_name": string
  "company_code": string
  "state": string
  "gstin": string
  "address": string
  "shifts_per_day": number
  "hours_per_shift": number
  "factory_licence": string
  "iatf_16949_cert_valid_to": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "plant": {
    "label": "Plant",
    "required": true
  },
  "plant_name": {
    "label": "Plant name",
    "required": true
  },
  "company_code": {
    "label": "Company code",
    "required": false
  },
  "state": {
    "label": "State",
    "required": true
  },
  "gstin": {
    "label": "GSTIN",
    "required": true,
    "type": "gstin"
  },
  "address": {
    "label": "Address",
    "required": false
  },
  "shifts_per_day": {
    "label": "Shifts per day",
    "required": false,
    "type": "number",
    "min": 0
  },
  "hours_per_shift": {
    "label": "Hours per shift",
    "required": false,
    "type": "number",
    "min": 0
  },
  "factory_licence": {
    "label": "Factory licence",
    "required": false
  },
  "iatf_16949_cert_valid_to": {
    "label": "IATF 16949 cert. valid to",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "plant",
  validation,
  rows: [] as PlantRecord[],
  registration: ["ADM","plant","Plants","ADM00 - Organisation","Plant*|id:P:0;Plant name*|txt;Company code|ref:adm_co;State*|txt;GSTIN*|gstin;Address|txt;Shifts per day|num:2:3;Hours per shift|num:8:8;Factory licence|txt;IATF 16949 cert. valid to|date:200:600;Status|st:Active",2,{"rows":[["P100","Plant-1 Manesar (Sheet metal)","1000","Haryana","06AABCV1234R1Z5","Plot 42, Sector 8, IMT Manesar",2,8,"HR/FL/2210"],["P200","Plant-2 Chakan (Machining)","1000","Maharashtra","27AABCV1234R1Z9","Gat 118, Chakan MIDC Phase II",3,8,"MH/FL/7781"]]}] as const
}
