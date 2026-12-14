import type { EntitySpec } from "../app/lib/validation"

export interface PcRecord {
  "profit_centre": string
  "description": string
  "plant": string
  "segment": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "profit_centre": {
    "label": "Profit centre",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": false
  },
  "segment": {
    "label": "Segment",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "pc",
  validation,
  rows: [] as PcRecord[],
  registration: ["CO","pc","Profit centres","CO01 - Controlling Master Data","Profit centre*|id:PC:0;Description*|txt;Plant|plant;Segment|pick:Sheet metal,Machining;Status|st:Active",3,{"rows":[["PC100","Plant-1 Sheet metal","P100","Sheet metal"],["PC200","Plant-2 Machining","P200","Machining"],["PC900","Corporate","P100","Sheet metal"]]}] as const
}
