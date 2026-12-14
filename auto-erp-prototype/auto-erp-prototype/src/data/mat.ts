import type { EntitySpec } from "../app/lib/validation"

export interface MatRecord {
  "material": string
  "description": string
  "type": string
  "base_uom": string
  "plant": string
  "net_weight_kg": number
  "hsn_code": string
  "standard_price": number
  "batch_managed": string
  "shelf_life_days": number
  "mrp_type": string
  "lot_size": string
  "safety_stock": number
  "procurement": string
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
  "description": {
    "label": "Description",
    "required": true
  },
  "type": {
    "label": "Type",
    "required": true
  },
  "base_uom": {
    "label": "Base UoM",
    "required": true
  },
  "plant": {
    "label": "Plant",
    "required": true
  },
  "net_weight_kg": {
    "label": "Net weight kg",
    "required": false,
    "type": "number",
    "min": 0
  },
  "hsn_code": {
    "label": "HSN code",
    "required": true
  },
  "standard_price": {
    "label": "Standard price ₹",
    "required": false,
    "type": "money",
    "min": 0
  },
  "batch_managed": {
    "label": "Batch managed",
    "required": false
  },
  "shelf_life_days": {
    "label": "Shelf life (days)",
    "required": false,
    "type": "number",
    "min": 0
  },
  "mrp_type": {
    "label": "MRP type",
    "required": false
  },
  "lot_size": {
    "label": "Lot size",
    "required": false
  },
  "safety_stock": {
    "label": "Safety stock",
    "required": false,
    "type": "number",
    "min": 0
  },
  "procurement": {
    "label": "Procurement",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "mat",
  validation,
  rows: [] as MatRecord[],
  registration: ["MM","mat","Material master","MM01 - Material Master Data","Material*|id:M:0;Description*|txt;Type*|pick:FG,SFG,RM,BOP,CONS,PKG,SPR;Base UoM*|pick:NOS,KG;Plant*|plant;Net weight kg|num:0:5:3;HSN code*|txt;Standard price ₹|money:1:1000;Batch managed|bool:.6;Shelf life (days)|num:0:0;MRP type|pick:PD,VB,ND;Lot size|txt;Safety stock|qty:0:5000;Procurement|pick:In-house,Purchase,Jobwork;Status|st:Active",33,{"rows":[["BRK-1023","Bracket front bumper LH","FG","NOS","P100",0.42,"87089900",86.4,"Yes",null,"PD","Fixed lot 2,000",1500,"In-house"],["BRK-1024","Bracket front bumper RH","FG","NOS","P100",0.42,"87089900",86.4,"Yes",null,"PD","Fixed lot 2,000",1500,"In-house"],["BRK-2101","Engine mount bracket assy","FG","NOS","P100",1.15,"87089900",212,"Yes",null,"PD","Lot-for-lot",600,"In-house"],["CRM-3301","Cross member rear floor","FG","NOS","P100",2.85,"87082900",465,"Yes",null,"PD","Fixed lot 500",300,"In-house"],["SEAT-4410","Seat track bracket","FG","NOS","P100",0.31,"94019900",58.2,"Yes",null,"PD","Fixed lot 5,000",4000,"In-house"],["HNG-5502","Door hinge upper","FG","NOS","P100",0.55,"83021090",97.5,"Yes",null,"PD","Lot-for-lot",1200,"In-house"],["PNL-6101","Dash panel reinforcement","FG","NOS","P100",1.62,"87082900",248,"Yes",null,"PD","Fixed lot 1,000",500,"In-house"],["BRK-7203","Exhaust hanger bracket","FG","NOS","P100",0.26,"87089900",44.8,"Yes",null,"PD","Lot-for-lot",2000,"In-house"],["MNT-8104","Radiator support member","FG","NOS","P100",1.95,"87082900",318,"Yes",null,"PD","Lot-for-lot",400,"In-house"],["PLT-9001","Heat shield plate","FG","NOS","P100",0.38,"87089900",71,"Yes",null,"PD","Fixed lot 3,000",1000,"In-house"],["SHF-2201","Gear shift shaft (machined)","FG","NOS","P200",0.74,"84834000",182,"Yes",null,"PD","Lot-for-lot",800,"In-house"],["HSG-2305","Clutch housing (machined)","FG","NOS","P200",2.1,"87084000",735,"Yes",null,"PD","Lot-for-lot",250,"In-house"],["BLK-1023","Blank – bracket 1023","SFG","NOS","P100",0.45,"72099000",38,"Yes",null,"PD","Lot-for-lot",0,"In-house"],["RBK-1023","Raw bracket 1023 (unplated)","SFG","NOS","P100",0.42,"87089900",61,"Yes",null,"PD","Lot-for-lot",0,"Jobwork"],["WLD-2101","Welded sub-assy 2101","SFG","NOS","P100",1.1,"87089900",176,"Yes",null,"PD","Lot-for-lot",0,"In-house"],["RM-CR12","CRCA coil 1.2 mm IS 513 D","RM","KG","P100",1,"72091620",68.5,"Yes",null,"PD","Fixed lot 10,000",12000,"Purchase"],["RM-CR16","CRCA coil 1.6 mm IS 513 DD","RM","KG","P100",1,"72091610",68.9,"Yes",null,"PD","Fixed lot 10,000",8000,"Purchase"],["RM-HR25","HR coil 2.5 mm IS 2062","RM","KG","P100",1,"72083800",61.2,"Yes",null,"PD","Fixed lot 15,000",10000,"Purchase"],["RM-HR30","HR coil 3.0 mm IS 2062","RM","KG","P100",1,"72083790",60.8,"Yes",null,"PD","Fixed lot 15,000",10000,"Purchase"],["RM-GI08","GI coil 0.8 mm","RM","KG","P100",1,"72104900",79,"Yes",null,"PD","Fixed lot 5,000",3000,"Purchase"],["RM-EN8R","EN8 round bar 40 mm","RM","KG","P200",1,"72142090",74,"Yes",null,"PD","Fixed lot 5,000",4000,"Purchase"],["RM-ALC1","Aluminium housing casting","RM","NOS","P200",2.4,"76169990",410,"Yes",null,"PD","Lot-for-lot",200,"Purchase"],["BO-WN08","Weld nut M8 (DIN 929)","BOP","NOS","P100",0.006,"73181600",1.85,"No",null,"PD","Fixed lot 50,000",40000,"Purchase"],["BO-WN10","Weld nut M10","BOP","NOS","P100",0.009,"73181600",2.4,"No",null,"PD","Fixed lot 20,000",15000,"Purchase"],["BO-HB825","Hex bolt M8×25 8.8","BOP","NOS","P100",0.014,"73181500",3.1,"No",null,"PD","Fixed lot 20,000",10000,"Purchase"],["BO-RB12","Rubber bush 12 mm","BOP","NOS","P100",0.02,"40169990",6.8,"Yes",365,"PD","Fixed lot 5,000",3000,"Purchase"],["CN-MIG12","MIG wire 1.2 mm ER70S-6","CONS","KG","P100",1,"72292000",118,"No",null,"VB","Reorder point",400,"Purchase"],["CN-CO2","CO2 gas cylinder","CONS","NOS","P100",30,"28112100",950,"No",null,"VB","Reorder point",20,"Purchase"],["CN-ED01","ED paint (cathodic) – black","CONS","LTR","P100",1,"32089090",342,"Yes",180,"VB","Reorder point",500,"Purchase"],["PK-BIN64","Plastic bin 600×400 (returnable)","PKG","NOS","P100",1.8,"39231090",410,"No",null,"VB","Reorder point",200,"Purchase"],["PK-VCI","VCI cover 1000×800","PKG","NOS","P100",0.05,"39232990",14,"No",null,"VB","Reorder point",2000,"Purchase"],["SP-HSK4","Hydraulic seal kit – 400T press","SPR","SET","P100",3,"40169330",18500,"No",null,"VB","Reorder point",2,"Purchase"],["SP-PRX1","Proximity sensor M18","SPR","NOS","P100",0.1,"85365090",2850,"No",null,"VB","Reorder point",6,"Purchase"]]}] as const
}
