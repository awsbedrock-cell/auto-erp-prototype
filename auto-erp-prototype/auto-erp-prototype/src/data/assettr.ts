import type { EntitySpec } from "../app/lib/validation"

export interface AssettrRecord {
  "doc": string
  "asset": string
  "transaction": string
  "proceeds": number
  "nbv": number
  "gain_loss": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "doc": {
    "label": "Doc",
    "required": true
  },
  "asset": {
    "label": "Asset",
    "required": true
  },
  "transaction": {
    "label": "Transaction",
    "required": false
  },
  "proceeds": {
    "label": "Proceeds ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "nbv": {
    "label": "NBV ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "gain_loss": {
    "label": "Gain/loss ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "assettr",
  validation,
  rows: [] as AssettrRecord[],
  registration: ["FI","assettr","Asset transfer / sale / scrap","FI06 - Asset Accounting","Doc*|id:AT-:100;Asset*|ref:asset;Transaction|pick:Transfer to Plant-2,Sale,Scrap;Proceeds ₹|money:0:2000000;NBV ₹|money:0:3000000;Gain/loss ₹|money:-500000:300000;Status|st:Posted,Draft",8,{}] as const
}
