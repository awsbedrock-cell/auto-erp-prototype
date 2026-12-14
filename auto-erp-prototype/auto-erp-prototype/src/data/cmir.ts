import type { EntitySpec } from "../app/lib/validation"

export interface CmirRecord {
  "customer": string
  "customer_part_no": string
  "material": string
  "customer_description": string
  "model": string
  "drawing_rev": string
  "min_delivery_qty": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer": {
    "label": "Customer",
    "required": true
  },
  "customer_part_no": {
    "label": "Customer part no",
    "required": true
  },
  "material": {
    "label": "Material",
    "required": true
  },
  "customer_description": {
    "label": "Customer description",
    "required": false
  },
  "model": {
    "label": "Model",
    "required": false
  },
  "drawing_rev": {
    "label": "Drawing rev",
    "required": false
  },
  "min_delivery_qty": {
    "label": "Min. delivery qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cmir",
  validation,
  rows: [] as CmirRecord[],
  registration: ["SD","cmir","Customer part numbers (CMIR)","SD01 - Sales Master Data","Customer*|ref:cust;Customer part no*|txt;Material*|ref:mat;Customer description|txt;Model|pick:Swift,Dzire,Brezza,Nexon,Punch,XUV700,Scorpio-N,Creta,Venue,City,Amaze;Drawing rev|pick:A,B,C,D;Min. delivery qty|qty:100:1000;Status|st:Active",12,{"rows":[["C10001","84510M74L00","BRK-1023","BRKT,FR BUMPER LH","Swift","C"],["C10001","84520M74L00","BRK-1024","BRKT,FR BUMPER RH","Swift","C"],["C10001","11610M52R10","BRK-2101","BRKT ASSY ENG MTG","Brezza","B"],["C10003","5421 3302 0101","CRM-3301","CROSS MEMBER RR FLR","Nexon","D"],["C10003","5421 4410 0112","SEAT-4410","SEAT TRACK BKT","Punch","A"],["C10005","0402AB0110N","HNG-5502","HINGE DOOR UPR","XUV700","B"],["C10005","0402AC6101N","PNL-6101","REINF DASH PANEL","Scorpio-N","A"],["C10007","28652-BW000","BRK-7203","HANGER EXH","Creta","C"],["C10007","64101-BW100","MNT-8104","MEMBER RAD SUPPORT","Creta","B"],["C10008","74601-T9A-000","PLT-9001","PLATE HEAT SHIELD","City","A"],["C10009","AS-SH-2201","SHF-2201","SHAFT GEAR SHIFT","Brezza","A"],["C10012","ED-4471-H","HSG-2305","HOUSING CLUTCH","—","C"]]}] as const
}
