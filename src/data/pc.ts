// Entity: Profit centres — CO01 - Controlling Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ProfitCentre {
  profitCentre: string
  description: string
  plant: string
  segment: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const pcMeta: EntityMeta = {"key":"pc","file":"pc","type":"ProfitCentre","title":"Profit centres","module":"CO","area":"CO01 - Controlling Master Data","idField":"profitCentre","master":true,"report":false,"transactional":false,"origins":["CO01A01-02"],"fields":[{"name":"profitCentre","label":"Profit centre","kind":"id","prefix":"PC"},{"name":"description","label":"Description","kind":"text"},{"name":"plant","label":"Plant","kind":"plant"},{"name":"segment","label":"Segment","kind":"pick","options":["Sheet metal","Machining"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const pcSpec: EntitySpec = {"profitCentre":{"label":"Profit centre","required":true},"description":{"label":"Description","required":true},"plant":{"label":"Plant"},"segment":{"label":"Segment","enum":["Sheet metal","Machining"]},"status":{"label":"Status","enum":["Active"]}}

export const pcRules: RuleSpec[] = [{"origin":"CO01A01-02","id":"PC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Profit centre","logic":"Next number = highest PC… + 1, gap-free","field":"profitCentre","prefix":"PC","start":1000},{"origin":"CO01A01-02","id":"PC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO01A01-02","id":"PC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CO01A01-02","id":"PC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO01A01-02","id":"PC-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Cost centres"},{"origin":"CO01A01-02","id":"PC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO01A01-02","id":"PC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO01A01-02","id":"PC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["profitCentre"],"title":"Unique Profit centre","logic":"Duplicate keys are rejected"}]

export const pcRows: ProfitCentre[] = [
  {"profitCentre":"PC100","description":"Plant-1 Sheet metal","plant":"P100","segment":"Sheet metal","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-11","changedOn":"2026-12-06"},
  {"profitCentre":"PC200","description":"Plant-2 Machining","plant":"P200","segment":"Machining","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-11","changedOn":"2026-12-12"},
  {"profitCentre":"PC900","description":"Corporate","plant":"P100","segment":"Sheet metal","status":"Active","createdBy":"P. Iyer","createdOn":"2026-12-01","changedOn":"2026-12-08"}
]
