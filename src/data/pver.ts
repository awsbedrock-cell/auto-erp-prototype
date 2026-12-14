// Entity: Production versions — PP01 - Production Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ProductionVersion {
  material: string
  version: string
  bomAlt: string
  routingGroup: string
  lotSizeFrom: number
  lotSizeTo: number
  repetitive: string
  validTo: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const pverMeta: EntityMeta = {"key":"pver","file":"pver","type":"ProductionVersion","title":"Production versions","module":"PP","area":"PP01 - Production Master Data","idField":"material","master":true,"report":false,"transactional":false,"origins":["PP01A01-04"],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"version","label":"Version","kind":"pick","options":["0001","0002"]},{"name":"bomAlt","label":"BOM alt","kind":"pick","options":["1","2"]},{"name":"routingGroup","label":"Routing group","kind":"doc"},{"name":"lotSizeFrom","label":"Lot size from","kind":"qty"},{"name":"lotSizeTo","label":"Lot size to","kind":"qty"},{"name":"repetitive","label":"Repetitive","kind":"bool","options":["Yes","No"]},{"name":"validTo","label":"Valid to","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const pverSpec: EntitySpec = {"material":{"label":"Material","required":true},"version":{"label":"Version","enum":["0001","0002"]},"bomAlt":{"label":"BOM alt","enum":["1","2"]},"routingGroup":{"label":"Routing group"},"lotSizeFrom":{"label":"Lot size from","type":"number","min":0},"lotSizeTo":{"label":"Lot size to","type":"number","min":0},"repetitive":{"label":"Repetitive","enum":["Yes","No"]},"validTo":{"label":"Valid to","type":"date"},"status":{"label":"Status","enum":["Active"]}}

export const pverRules: RuleSpec[] = [{"origin":"PP01A01-04","id":"PVER-KEY","cls":"numbering","kind":"unique","title":"Material is the key","logic":"Entered by user, must be unique","fields":["material"]},{"origin":"PP01A01-04","id":"PVER-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PP01A01-04","id":"PVER-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PP01A01-04","id":"PVER-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PP01A01-04","id":"PVER-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"PP01A01-04","id":"PVER-DUE-validTo","cls":"time-based jobs","kind":"flag","check":"overdue","field":"validTo","title":"Valid to passed","logic":"Open record with Valid to before today is flagged (nightly job)"},{"origin":"PP01A01-04","id":"PVER-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Engineering"},{"origin":"PP01A01-04","id":"PVER-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PP01A01-04","id":"PVER-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"PP01A01-04","id":"PVER-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["material"],"title":"Unique Material","logic":"Duplicate keys are rejected"}]

export const pverRows: ProductionVersion[] = [
  {"material":"PK-VCI","version":"0002","bomAlt":"2","routingGroup":"RG85198","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2028-01-07","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-17","changedOn":"2026-11-14"},
  {"material":"CN-MIG12","version":"0001","bomAlt":"2","routingGroup":"RG68440","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2028-04-11","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-04","changedOn":"2026-11-27"},
  {"material":"BO-WN08","version":"0001","bomAlt":"2","routingGroup":"RG34586","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2027-05-05","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-31","changedOn":"2026-12-06"},
  {"material":"RM-EN8R","version":"0001","bomAlt":"1","routingGroup":"RG19572","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2028-08-29","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-26","changedOn":"2026-12-04"},
  {"material":"PLT-9001","version":"0001","bomAlt":"2","routingGroup":"RG67627","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2027-08-04","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-07","changedOn":"2026-12-12"},
  {"material":"RBK-1023","version":"0002","bomAlt":"1","routingGroup":"RG57736","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2027-07-09","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-25","changedOn":"2026-12-07"},
  {"material":"SP-HSK4","version":"0002","bomAlt":"1","routingGroup":"RG75085","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2027-04-21","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-11","changedOn":"2026-11-15"},
  {"material":"BRK-1023","version":"0001","bomAlt":"1","routingGroup":"RG96998","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2028-03-28","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-26","changedOn":"2026-12-09"},
  {"material":"BRK-7203","version":"0001","bomAlt":"2","routingGroup":"RG58224","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2027-04-15","status":"Active","createdBy":"A. Verma","createdOn":"2026-09-09","changedOn":"2026-12-13"},
  {"material":"PLT-9001","version":"0002","bomAlt":"2","routingGroup":"RG90930","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2028-03-17","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-26","changedOn":"2026-11-23"},
  {"material":"BRK-1024","version":"0001","bomAlt":"2","routingGroup":"RG19692","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"Yes","validTo":"2029-02-20","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-26","changedOn":"2026-11-27"},
  {"material":"SP-HSK4","version":"0001","bomAlt":"1","routingGroup":"RG85805","lotSizeFrom":1,"lotSizeTo":99999,"repetitive":"No","validTo":"2027-05-09","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-09","changedOn":"2026-12-03"}
]
