import type { EntitySpec } from "../app/lib/validation"

export interface CustRecord {
  "customer_no": string
  "name": string
  "group": string
  "role": string
  "city": string
  "state": string
  "gstin": string
  "pan": string
  "payment_terms": string
  "credit_limit": number
  "credit_exposure": number
  "dock_unloading_point": string
  "integration": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "customer_no": {
    "label": "Customer no",
    "required": true
  },
  "name": {
    "label": "Name",
    "required": true
  },
  "group": {
    "label": "Group",
    "required": false
  },
  "role": {
    "label": "Role",
    "required": false
  },
  "city": {
    "label": "City",
    "required": false
  },
  "state": {
    "label": "State",
    "required": false
  },
  "gstin": {
    "label": "GSTIN",
    "required": false,
    "type": "gstin"
  },
  "pan": {
    "label": "PAN",
    "required": false,
    "type": "pan"
  },
  "payment_terms": {
    "label": "Payment terms",
    "required": false
  },
  "credit_limit": {
    "label": "Credit limit",
    "required": false,
    "type": "money",
    "min": 0
  },
  "credit_exposure": {
    "label": "Credit exposure",
    "required": false,
    "type": "money",
    "min": 0
  },
  "dock_unloading_point": {
    "label": "Dock / unloading point",
    "required": false
  },
  "integration": {
    "label": "Integration",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "cust",
  validation,
  rows: [] as CustRecord[],
  registration: ["SD","cust","Customers (BP)","SD01 - Sales Master Data","Customer no*|id:C:10000;Name*|txt;Group|pick:OEM,Tier-1,Aftermarket,Export,Scrap buyer;Role|pick:Sold-to + Ship-to;City|txt;State|txt;GSTIN|gstin;PAN|pan;Payment terms|pick:Net 45,Net 60,Net 30,Advance,LC 90;Credit limit|money:2000000:60000000;Credit exposure|money:500000:50000000;Dock / unloading point|txt;Integration|pick:OEM portal,EDI (VDA 4905),Excel,Manual;Status|st:Active",13,{"rows":[["C10001","Maruti Suzuki India Ltd – Manesar","OEM",null,"Manesar","Haryana","06AAACM0829Q1ZS","AAACM0829Q","Net 45",60000000,41800000,"Dock M-7 / Gate 3","OEM portal"],["C10002","Maruti Suzuki India Ltd – Gurugram","OEM",null,"Gurugram","Haryana","06AAACM0829Q1ZS","AAACM0829Q","Net 45",25000000,9300000,"Dock G-2","OEM portal"],["C10003","Tata Motors Ltd – Pune Pimpri","OEM",null,"Pune","Maharashtra","27AAACT2727Q1ZW","AAACT2727Q","Net 60",40000000,38900000,"Unloading bay 14","EDI (VDA 4905)"],["C10004","Tata Motors Ltd – Sanand","OEM",null,"Sanand","Gujarat","24AAACT2727Q1ZY","AAACT2727Q","Net 60",15000000,6100000,"Dock S-5","EDI (VDA 4905)"],["C10005","Mahindra & Mahindra – Chakan","OEM",null,"Chakan","Maharashtra","27AAACM3025E1ZZ","AAACM3025E","Net 45",30000000,31400000,"Gate 2 / Bay 9","OEM portal"],["C10006","Mahindra & Mahindra – Nashik","OEM",null,"Nashik","Maharashtra","27AAACM3025E1ZZ","AAACM3025E","Net 45",12000000,4200000,"Store 3","OEM portal"],["C10007","Hyundai Motor India – Sriperumbudur","OEM",null,"Sriperumbudur","Tamil Nadu","33AAACH2364M1ZK","AAACH2364M","Net 60",20000000,11800000,"Dock H-11","EDI (VDA 4905)"],["C10008","Honda Cars India – Tapukara","OEM",null,"Tapukara","Rajasthan","08AAACH0812J1ZA","AAACH0812J","Net 45",10000000,2600000,"Receiving 2","Excel"],["C10009","Apex Seating Systems Ltd","Tier-1",null,"Bawal","Haryana","06AAFCA5521K1Z2","AAFCA5521K","Net 60",8000000,5100000,"Main gate","Excel"],["C10010","Krishna Auto Spares","Aftermarket",null,"New Delhi","Delhi","07AAIFK4410P1Z8","AAIFK4410P","Net 30",3000000,1900000,"—","Manual"],["C10011","Om Motor Parts","Aftermarket",null,"Ludhiana","Punjab","03AABFO7720C1Z1","AABFO7720C","Advance",500000,0,"—","Manual"],["C10012","EuroDrive Components GmbH","Export",null,"Stuttgart","Germany","","","LC 90",15000000,7200000,"Port: Nhava Sheva","Manual"],["C10013","Shiv Metal Traders","Scrap buyer",null,"Manesar","Haryana","06ABCFS9981H1Z3","ABCFS9981H","Advance",1000000,0,"—","Manual"]]}] as const
}
