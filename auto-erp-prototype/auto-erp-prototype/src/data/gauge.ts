import type { EntitySpec } from "../app/lib/validation"

export interface GaugeRecord {
  "gauge": string
  "description": string
  "range": string
  "least_count": string
  "location": string
  "calibration_freq_days": number
  "last_calibrated": string
  "next_due": string
  "lab": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "gauge": {
    "label": "Gauge",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "range": {
    "label": "Range",
    "required": false
  },
  "least_count": {
    "label": "Least count",
    "required": false
  },
  "location": {
    "label": "Location",
    "required": false
  },
  "calibration_freq_days": {
    "label": "Calibration freq (days)",
    "required": false,
    "type": "number",
    "min": 0
  },
  "last_calibrated": {
    "label": "Last calibrated",
    "required": false,
    "type": "date"
  },
  "next_due": {
    "label": "Next due",
    "required": false,
    "type": "date"
  },
  "lab": {
    "label": "Lab",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "gauge",
  validation,
  rows: [] as GaugeRecord[],
  registration: ["QM","gauge","Gauges and instruments","QM07 - Calibration","Gauge*|id:G-:1000;Description*|pick:Vernier 0-150,Micrometer 0-25,Height gauge,Plug gauge Ø8 GO/NOGO,Checking fixture BRK-1023,Coating thickness meter,Hardness tester,CMM;Range|txt;Least count|pick:0.01,0.001,0.02;Location|ref:wc;Calibration freq (days)|qty:90:365;Last calibrated|date:-380:-5;Next due|date:-15:300;Lab|ref:vend;Status|st:Calibrated,Due,Overdue,Out of service",30,{}] as const
}
