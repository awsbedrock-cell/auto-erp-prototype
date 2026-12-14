// Entity: Plants — ADM00 - Organisation. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface Plant {
  plant: string
  plantName: string
  companyCode: string
  state: string
  gstin: string
  address: string
  shiftsPerDay: number
  hoursPerShift: number
  factoryLicence: string
  iatf16949CertValidTo: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const plantMeta: EntityMeta = {"key":"plant","file":"plant","type":"Plant","title":"Plants","module":"ADM","area":"ADM00 - Organisation","idField":"plant","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"plant","label":"Plant","kind":"id","prefix":"P"},{"name":"plantName","label":"Plant name","kind":"text"},{"name":"companyCode","label":"Company code","kind":"ref","ref":"adm_co"},{"name":"state","label":"State","kind":"text"},{"name":"gstin","label":"GSTIN","kind":"gstin"},{"name":"address","label":"Address","kind":"text"},{"name":"shiftsPerDay","label":"Shifts per day","kind":"num"},{"name":"hoursPerShift","label":"Hours per shift","kind":"num"},{"name":"factoryLicence","label":"Factory licence","kind":"text"},{"name":"iatf16949CertValidTo","label":"IATF 16949 cert. valid to","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const plantSpec: EntitySpec = {"plant":{"label":"Plant","required":true},"plantName":{"label":"Plant name","required":true},"companyCode":{"label":"Company code"},"state":{"label":"State","required":true},"gstin":{"label":"GSTIN","required":true,"type":"gstin"},"address":{"label":"Address"},"shiftsPerDay":{"label":"Shifts per day","type":"number","min":0},"hoursPerShift":{"label":"Hours per shift","type":"number","min":0},"factoryLicence":{"label":"Factory licence"},"iatf16949CertValidTo":{"label":"IATF 16949 cert. valid to","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const plantRules: RuleSpec[] = [{"origin":"","id":"PLANT-NUM","cls":"numbering","kind":"numbering","title":"Auto number Plant","logic":"Next number = highest P… + 1, gap-free","field":"plant","prefix":"P","start":1000},{"origin":"","id":"PLANT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"PLANT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"PLANT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"PLANT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Company codes"},{"origin":"","id":"PLANT-DUE-iatf16949CertValidTo","cls":"time-based jobs","kind":"flag","check":"overdue","field":"iatf16949CertValidTo","title":"IATF 16949 cert. valid to passed","logic":"Open record with IATF 16949 cert. valid to before today is flagged (nightly job)"},{"origin":"","id":"PLANT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"PLANT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"PLANT-REF-companyCode","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"companyCode","ref":"adm_co","title":"Company code must exist","logic":"Company code must exist in Company codes; referenced records cannot be deleted"},{"origin":"","id":"PLANT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["plant"],"title":"Unique Plant","logic":"Duplicate keys are rejected"}]

export const plantRows: Plant[] = [
  {"plant":"P100","plantName":"Plant-1 Manesar (Sheet metal)","companyCode":"1000","state":"Haryana","gstin":"06AABCV1234R1Z5","address":"Plot 42, Sector 8, IMT Manesar","shiftsPerDay":2,"hoursPerShift":8,"factoryLicence":"HR/FL/2210","iatf16949CertValidTo":"2028-02-09","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-22","changedOn":"2026-11-16"},
  {"plant":"P200","plantName":"Plant-2 Chakan (Machining)","companyCode":"1000","state":"Maharashtra","gstin":"27AABCV1234R1Z9","address":"Gat 118, Chakan MIDC Phase II","shiftsPerDay":3,"hoursPerShift":8,"factoryLicence":"MH/FL/7781","iatf16949CertValidTo":"2028-01-16","status":"Active","createdBy":"D. Singh","createdOn":"2026-08-22","changedOn":"2026-11-17"}
]
