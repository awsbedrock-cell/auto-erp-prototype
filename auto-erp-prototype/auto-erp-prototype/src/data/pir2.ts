import type { EntitySpec } from "../app/lib/validation"

export interface Pir2Record {
  "material": string
  "month": string
  "forecast_qty": number
  "source": string
  "version": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "material": {
    "label": "Material",
    "required": true
  },
  "month": {
    "label": "Month",
    "required": false
  },
  "forecast_qty": {
    "label": "Forecast qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "source": {
    "label": "Source",
    "required": false
  },
  "version": {
    "label": "Version",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pir2",
  validation,
  rows: [] as Pir2Record[],
  registration: ["PP","pir2","Planned independent requirements","PP02 - Demand and Planning","Material*|ref:mat;Month|pick:Dec-26,Jan-27,Feb-27,Mar-27;Forecast qty|qty:2000:40000;Source|pick:OEM forecast (LAB),Sales plan,Aftermarket forecast;Version|pick:00 Active,01 Draft;Status|st:Active",36,{}] as const
}
