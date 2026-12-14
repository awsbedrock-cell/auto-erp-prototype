import type { EntitySpec } from "../app/lib/validation"

export interface VendRecord {
  "vendor_no": string
  "name": string
  "category": string
  "city": string
  "gstin": string
  "pan": string
  "msme_class": string
  "udyam_no": string
  "payment_terms": string
  "tds_code": string
  "bank_ifsc": string
  "pan_gstin_validated": string
  "approved_supplier_asl": string
  "rating": number
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "vendor_no": {
    "label": "Vendor no",
    "required": true
  },
  "name": {
    "label": "Name",
    "required": true
  },
  "category": {
    "label": "Category",
    "required": false
  },
  "city": {
    "label": "City",
    "required": false
  },
  "gstin": {
    "label": "GSTIN",
    "required": false,
    "type": "gstin"
  },
  "pan": {
    "label": "PAN",
    "required": true,
    "type": "pan"
  },
  "msme_class": {
    "label": "MSME class",
    "required": false
  },
  "udyam_no": {
    "label": "Udyam no.",
    "required": false
  },
  "payment_terms": {
    "label": "Payment terms",
    "required": false
  },
  "tds_code": {
    "label": "TDS code",
    "required": false
  },
  "bank_ifsc": {
    "label": "Bank IFSC",
    "required": false
  },
  "pan_gstin_validated": {
    "label": "PAN–GSTIN validated",
    "required": false
  },
  "approved_supplier_asl": {
    "label": "Approved supplier (ASL)",
    "required": false
  },
  "rating": {
    "label": "Rating",
    "required": false,
    "type": "number",
    "min": 0,
    "max": 100
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "vend",
  validation,
  rows: [] as VendRecord[],
  registration: ["MM","vend","Vendors (BP)","MM01 - Material Master Data","Vendor no*|id:V:20000;Name*|txt;Category|pick:Raw material,Bought-out,Jobwork,Toolmaker,Transporter,Consumables,Service / AMC,Import,Packing,Calibration lab;City|txt;GSTIN|gstin;PAN*|pan;MSME class|pick:Micro,Small,Medium,Not MSME;Udyam no.|txt;Payment terms|pick:Net 30,Net 45,Net 60,Advance;TDS code|ref:tdscode;Bank IFSC|txt;PAN–GSTIN validated|bool:.9;Approved supplier (ASL)|pick:Approved,Conditional,Not approved;Rating|pct:70:98;Status|st:Active,Blocked",14,{"rows":[["V20001","Shree Ganesh Steel Coils Pvt Ltd","Raw material","Faridabad","06AAGCS1182L1Z4","AAGCS1182L","Micro","UDYAM-HR-03-0012211","Net 45","Q1","HDFC0001021","Yes","Approved",93],["V20002","Bharat Steel Service Centre Ltd","Raw material","Gurugram","06AABCB7781D1Z7","AABCB7781D","Not MSME","","Net 60","Q1","ICIC0000412","Yes","Approved",89],["V20003","Precision Fasteners & Nuts","Bought-out","Ludhiana","03AAKFP3321G1Z9","AAKFP3321G","Small","UDYAM-PB-11-0004412","Net 45","Q1","PUNB0123400","Yes","Approved",86],["V20004","Ratan Electroplaters","Jobwork","Manesar","06AAPFR6610K1Z0","AAPFR6610K","Micro","UDYAM-HR-05-0077102","Net 30","C2","SBIN0004411","Yes","Conditional",78],["V20005","Kiran Heat Treaters","Jobwork","Bhosari","27AAQFK2290M1Z6","AAQFK2290M","Small","UDYAM-MH-26-0102938","Net 30","C2","BKID0000881","Yes","Approved",88],["V20006","Supreme Tool & Die Works","Toolmaker","Faridabad","06AAUFS7703B1Z2","AAUFS7703B","Small","UDYAM-HR-03-0091022","Advance","C1","HDFC0004410","Yes","Approved",91],["V20007","Sai Road Carriers","Transporter","Gurugram","06ABDFS0012R1Z8","ABDFS0012R","Micro","UDYAM-HR-06-0011776","Net 30","C2","SBIN0007788","Yes","Approved",84],["V20008","Gujarat Industrial Gases","Consumables","Manesar","06AAGCG4561E1Z1","AAGCG4561E","Not MSME","","Net 45","Q1","UTIB0000912","Yes","Approved",90],["V20009","Hydrotech Services","Service / AMC","Gurugram","06AAJFH8823N1Z5","AAJFH8823N","Small","UDYAM-HR-06-0044101","Net 30","C1","HDFC0000990","Yes","Approved",87],["V20010","Kobe Precision Co. Ltd (Japan)","Import","Osaka","","AAAAK0000A","Not MSME","","Advance","","","Yes","Approved",95],["V20011","PackWell Industries","Packing","Bawal","06AAMFP5542J1Z3","AAMFP5542J","Micro","UDYAM-HR-02-0033187","Net 30","Q1","KKBK0000441","No","Conditional",72],["V20012","Delhi Calibration Lab (NABL)","Calibration lab","New Delhi","07AAEFD3321C1Z0","AAEFD3321C","Small","UDYAM-DL-08-0019911","Net 30","J1","SBIN0001919","Yes","Approved",94],["V20013","Metro Steel Traders","Raw material","Ghaziabad","09AAQFM1290H1Z2","AAQFM1290H","Micro","UDYAM-UP-29-0020011","Net 45","Q1","PUNB0099100","Yes","Not approved",66],["V20014","Chakan Machining Works","Jobwork","Chakan","27AAKFC8812P1Z5","AAKFC8812P","Micro","UDYAM-MH-26-0201190","Net 30","C2","SBIN0011223","Yes","Approved",85]]}] as const
}
