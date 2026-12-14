// Entity: OEM supplier rating — CR04 - Customer Service. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface OEMSupplierRating {
  customer: string
  month: string
  qualityScore: number
  deliveryScore: number
  overall: number
  rating: string
  ppmReported: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const oemratingMeta: EntityMeta = {"key":"oemrating","file":"oemrating","type":"OEMSupplierRating","title":"OEM supplier rating","module":"CRM","area":"CR04 - Customer Service","idField":"customer","master":false,"report":true,"transactional":false,"origins":["CR04A01-02"],"fields":[{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"month","label":"Month","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"qualityScore","label":"Quality score","kind":"pct"},{"name":"deliveryScore","label":"Delivery score","kind":"pct"},{"name":"overall","label":"Overall","kind":"pct"},{"name":"rating","label":"Rating","kind":"pick","options":["Green","Yellow","Red"]},{"name":"ppmReported","label":"PPM reported","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["Received"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const oemratingSpec: EntitySpec = {"customer":{"label":"Customer","required":true},"month":{"label":"Month","enum":["Sep-26","Oct-26","Nov-26"]},"qualityScore":{"label":"Quality score","type":"number","min":0,"max":100},"deliveryScore":{"label":"Delivery score","type":"number","min":0,"max":100},"overall":{"label":"Overall","type":"number","min":0,"max":100},"rating":{"label":"Rating","enum":["Green","Yellow","Red"]},"ppmReported":{"label":"PPM reported","type":"number","min":0},"status":{"label":"Status","enum":["Received"]}}

export const oemratingRules: RuleSpec[] = [{"origin":"CR04A01-02","id":"OEMRATING-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CR04A01-02","id":"OEMRATING-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Received"],"title":"Status flow","logic":"Received"},{"origin":"CR04A01-02","id":"OEMRATING-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CR04A01-02","id":"OEMRATING-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CR04A01-02","id":"OEMRATING-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"CR04A01-02","id":"OEMRATING-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CR04A01-02","id":"OEMRATING-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Key Account Manager"},{"origin":"CR04A01-02","id":"OEMRATING-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CR04A01-02","id":"OEMRATING-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"}]

export const oemratingRows: OEMSupplierRating[] = [
  {"customer":"C10008","month":"Nov-26","qualityScore":82.6,"deliveryScore":78.6,"overall":73,"rating":"Red","ppmReported":199,"status":"Received","createdBy":"A. Verma","createdOn":"2026-09-03","changedOn":"2026-12-11"},
  {"customer":"C10009","month":"Oct-26","qualityScore":86.2,"deliveryScore":89.5,"overall":98.1,"rating":"Green","ppmReported":165,"status":"Received","createdBy":"S. Kulkarni","createdOn":"2026-11-22","changedOn":"2026-12-04"},
  {"customer":"C10001","month":"Nov-26","qualityScore":96.5,"deliveryScore":72.2,"overall":96.8,"rating":"Green","ppmReported":222,"status":"Received","createdBy":"P. Iyer","createdOn":"2026-11-08","changedOn":"2026-12-13"},
  {"customer":"C10009","month":"Sep-26","qualityScore":71,"deliveryScore":87.8,"overall":98,"rating":"Yellow","ppmReported":45,"status":"Received","createdBy":"N. Gupta","createdOn":"2026-11-24","changedOn":"2026-11-22"},
  {"customer":"C10010","month":"Sep-26","qualityScore":96.5,"deliveryScore":83.1,"overall":91.4,"rating":"Yellow","ppmReported":186,"status":"Received","createdBy":"D. Singh","createdOn":"2026-09-25","changedOn":"2026-12-05"},
  {"customer":"C10013","month":"Oct-26","qualityScore":89,"deliveryScore":85,"overall":83.6,"rating":"Red","ppmReported":228,"status":"Received","createdBy":"T. Nair","createdOn":"2026-11-11","changedOn":"2026-11-22"},
  {"customer":"C10010","month":"Sep-26","qualityScore":81.8,"deliveryScore":74.1,"overall":83.5,"rating":"Yellow","ppmReported":67,"status":"Received","createdBy":"D. Singh","createdOn":"2026-09-28","changedOn":"2026-11-16"},
  {"customer":"C10003","month":"Sep-26","qualityScore":98.8,"deliveryScore":77.6,"overall":90.5,"rating":"Yellow","ppmReported":96,"status":"Received","createdBy":"H. Mehta","createdOn":"2026-10-30","changedOn":"2026-12-11"},
  {"customer":"C10001","month":"Sep-26","qualityScore":72.4,"deliveryScore":82.9,"overall":80.4,"rating":"Green","ppmReported":234,"status":"Received","createdBy":"H. Mehta","createdOn":"2026-09-16","changedOn":"2026-11-28"},
  {"customer":"C10010","month":"Nov-26","qualityScore":97.4,"deliveryScore":75.9,"overall":82.9,"rating":"Yellow","ppmReported":126,"status":"Received","createdBy":"H. Mehta","createdOn":"2026-11-10","changedOn":"2026-11-14"},
  {"customer":"C10004","month":"Sep-26","qualityScore":89.2,"deliveryScore":75.7,"overall":78,"rating":"Green","ppmReported":14,"status":"Received","createdBy":"P. Iyer","createdOn":"2026-09-02","changedOn":"2026-11-30"},
  {"customer":"C10012","month":"Oct-26","qualityScore":99.2,"deliveryScore":88.7,"overall":77.9,"rating":"Yellow","ppmReported":15,"status":"Received","createdBy":"V. Patil","createdOn":"2026-08-25","changedOn":"2026-11-29"},
  {"customer":"C10007","month":"Sep-26","qualityScore":98.2,"deliveryScore":78.2,"overall":79,"rating":"Yellow","ppmReported":189,"status":"Received","createdBy":"V. Patil","createdOn":"2026-10-31","changedOn":"2026-11-29"},
  {"customer":"C10001","month":"Oct-26","qualityScore":71.2,"deliveryScore":88.9,"overall":83.4,"rating":"Red","ppmReported":102,"status":"Received","createdBy":"R. Sharma","createdOn":"2026-10-13","changedOn":"2026-12-07"},
  {"customer":"C10012","month":"Nov-26","qualityScore":93.5,"deliveryScore":83,"overall":98,"rating":"Red","ppmReported":208,"status":"Received","createdBy":"N. Gupta","createdOn":"2026-10-04","changedOn":"2026-11-29"},
  {"customer":"C10012","month":"Nov-26","qualityScore":74.6,"deliveryScore":71.1,"overall":90.1,"rating":"Red","ppmReported":132,"status":"Received","createdBy":"R. Sharma","createdOn":"2026-09-12","changedOn":"2026-11-14"},
  {"customer":"C10011","month":"Oct-26","qualityScore":75.2,"deliveryScore":78,"overall":89.3,"rating":"Yellow","ppmReported":74,"status":"Received","createdBy":"V. Patil","createdOn":"2026-11-15","changedOn":"2026-12-06"},
  {"customer":"C10001","month":"Sep-26","qualityScore":81.4,"deliveryScore":84.2,"overall":79.1,"rating":"Green","ppmReported":23,"status":"Received","createdBy":"T. Nair","createdOn":"2026-09-13","changedOn":"2026-12-14"},
  {"customer":"C10013","month":"Sep-26","qualityScore":88,"deliveryScore":71.7,"overall":98.3,"rating":"Green","ppmReported":170,"status":"Received","createdBy":"K. Reddy","createdOn":"2026-09-23","changedOn":"2026-12-13"},
  {"customer":"C10005","month":"Nov-26","qualityScore":99.4,"deliveryScore":87.1,"overall":81,"rating":"Red","ppmReported":209,"status":"Received","createdBy":"A. Verma","createdOn":"2026-10-14","changedOn":"2026-11-27"},
  {"customer":"C10006","month":"Nov-26","qualityScore":95.8,"deliveryScore":95.1,"overall":88.6,"rating":"Red","ppmReported":192,"status":"Received","createdBy":"S. Kulkarni","createdOn":"2026-11-22","changedOn":"2026-11-26"},
  {"customer":"C10007","month":"Sep-26","qualityScore":85.8,"deliveryScore":87.4,"overall":75.2,"rating":"Green","ppmReported":8,"status":"Received","createdBy":"T. Nair","createdOn":"2026-12-11","changedOn":"2026-11-22"},
  {"customer":"C10003","month":"Sep-26","qualityScore":82.9,"deliveryScore":70.4,"overall":90.4,"rating":"Green","ppmReported":180,"status":"Received","createdBy":"J. Bhatia","createdOn":"2026-09-03","changedOn":"2026-11-25"},
  {"customer":"C10002","month":"Oct-26","qualityScore":93.7,"deliveryScore":90.6,"overall":85.1,"rating":"Green","ppmReported":152,"status":"Received","createdBy":"J. Bhatia","createdOn":"2026-09-13","changedOn":"2026-11-16"}
]
