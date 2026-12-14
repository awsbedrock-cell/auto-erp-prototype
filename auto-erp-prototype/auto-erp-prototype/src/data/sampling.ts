import type { EntitySpec } from "../app/lib/validation"

export interface SamplingRecord {
  "lot_size_from": number
  "lot_size_to": number
  "code_letter": string
  "sample_size": number
  "aql_0_65_ac_re": string
  "aql_1_0_ac_re": string
  "aql_2_5_ac_re": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "lot_size_from": {
    "label": "Lot size from",
    "required": true,
    "type": "number",
    "min": 0
  },
  "lot_size_to": {
    "label": "Lot size to",
    "required": false,
    "type": "number",
    "min": 0
  },
  "code_letter": {
    "label": "Code letter",
    "required": false
  },
  "sample_size": {
    "label": "Sample size",
    "required": false,
    "type": "number",
    "min": 0
  },
  "aql_0_65_ac_re": {
    "label": "AQL 0.65 Ac/Re",
    "required": false
  },
  "aql_1_0_ac_re": {
    "label": "AQL 1.0 Ac/Re",
    "required": false
  },
  "aql_2_5_ac_re": {
    "label": "AQL 2.5 Ac/Re",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "sampling",
  validation,
  rows: [] as SamplingRecord[],
  registration: ["QM","sampling","Sampling schemes (AQL)","QM01 - Quality Master Data","Lot size from*|qty;Lot size to|qty;Code letter|txt;Sample size|qty;AQL 0.65 Ac/Re|txt;AQL 1.0 Ac/Re|txt;AQL 2.5 Ac/Re|txt;Status|st:Active",10,{"rows":[[91,150,"F",20,"0/1","0/1","1/2"],[151,280,"G",32,"0/1","1/2","2/3"],[281,500,"H",50,"1/2","1/2","3/4"],[501,1200,"J",80,"1/2","2/3","5/6"],[1201,3200,"K",125,"2/3","3/4","7/8"],[3201,10000,"L",200,"3/4","5/6","10/11"],[10001,35000,"M",315,"5/6","7/8","14/15"],[35001,150000,"N",500,"7/8","10/11","21/22"],[2,8,"A",2,"0/1","0/1","0/1"],[51,90,"E",13,"0/1","0/1","1/2"]]}] as const
}
