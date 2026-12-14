import type { EntitySpec } from "../app/lib/validation"

export interface ConsigRecord {
  "customer": string
  "material": string
  "hub_location": string
  "fill_up_qty": number
  "consumed_by_oem": number
  "stock_at_hub": number
  "consumption_report_date": string
  "self_billing_invoice": string
  "variance_qty": number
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
  "material": {
    "label": "Material",
    "required": true
  },
  "hub_location": {
    "label": "Hub location",
    "required": false
  },
  "fill_up_qty": {
    "label": "Fill-up qty",
    "required": false,
    "type": "number",
    "min": 0
  },
  "consumed_by_oem": {
    "label": "Consumed by OEM",
    "required": false,
    "type": "number",
    "min": 0
  },
  "stock_at_hub": {
    "label": "Stock at hub",
    "required": false,
    "type": "number",
    "min": 0
  },
  "consumption_report_date": {
    "label": "Consumption report date",
    "required": false,
    "type": "date"
  },
  "self_billing_invoice": {
    "label": "Self-billing invoice",
    "required": false
  },
  "variance_qty": {
    "label": "Variance qty",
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
  key: "consig",
  validation,
  rows: [] as ConsigRecord[],
  registration: ["SD","consig","Consignment stock at OEM hub","SD02 - OEM Sales (Scheduling Agreement)","Customer*|ref:cust;Material*|ref:mat;Hub location|pick:Maruti hub Manesar,Tata hub Chakan,Hyundai hub Irungattukottai;Fill-up qty|qty:2000:12000;Consumed by OEM|qty:1000:9000;Stock at hub|qty:200:4000;Consumption report date|date:-7:0;Self-billing invoice|doc:SBI;Variance qty|qty:0:60;Status|st:Reconciled,Variance,Pending",14,{}] as const
}
