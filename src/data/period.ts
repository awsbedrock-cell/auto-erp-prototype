// Entity: Posting periods — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PostingPeriod {
  period: string
  accountType: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const periodMeta: EntityMeta = {"key":"period","file":"period","type":"PostingPeriod","title":"Posting periods","module":"ADM","area":"ADM02 - Configuration","idField":"period","master":true,"report":false,"transactional":false,"origins":["FI08A01-04"],"fields":[{"name":"period","label":"Period","kind":"pick","options":["Apr-26","May-26","Jun-26","Jul-26","Aug-26","Sep-26","Oct-26","Nov-26","Dec-26"]},{"name":"accountType","label":"Account type","kind":"pick","options":["All","Assets","Customers","Vendors","Materials","GL"]},{"name":"status","label":"Status","kind":"st","options":["Closed","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const periodSpec: EntitySpec = {"period":{"label":"Period","required":true,"enum":["Apr-26","May-26","Jun-26","Jul-26","Aug-26","Sep-26","Oct-26","Nov-26","Dec-26"]},"accountType":{"label":"Account type","enum":["All","Assets","Customers","Vendors","Materials","GL"]},"status":{"label":"Status","enum":["Closed","Open"]}}

export const periodRules: RuleSpec[] = [{"origin":"FI08A01-04","id":"R-FI-22","cls":"time-based jobs","kind":"policy","title":"Posting period lock","logic":"No posting dated in a closed period; only Finance Head can reopen."},{"origin":"FI08A01-04","id":"PERIOD-KEY","cls":"numbering","kind":"unique","title":"Period is the key","logic":"Entered by user, must be unique","fields":["period"]},{"origin":"FI08A01-04","id":"PERIOD-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI08A01-04","id":"PERIOD-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Closed","Open"],"title":"Status flow","logic":"Closed → Open"},{"origin":"FI08A01-04","id":"PERIOD-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI08A01-04","id":"PERIOD-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts"},{"origin":"FI08A01-04","id":"PERIOD-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI08A01-04","id":"PERIOD-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["period"],"title":"Unique Period","logic":"Duplicate keys are rejected"}]

export const periodRows: PostingPeriod[] = [
  {"period":"Apr-26","accountType":"All","status":"Closed","createdBy":"N. Gupta","createdOn":"2026-10-07","changedOn":"2026-12-12"},
  {"period":"May-26","accountType":"All","status":"Closed","createdBy":"H. Mehta","createdOn":"2026-10-20","changedOn":"2026-11-17"},
  {"period":"Jun-26","accountType":"All","status":"Closed","createdBy":"K. Reddy","createdOn":"2026-10-31","changedOn":"2026-11-17"},
  {"period":"Jul-26","accountType":"All","status":"Closed","createdBy":"N. Gupta","createdOn":"2026-11-20","changedOn":"2026-11-22"},
  {"period":"Aug-26","accountType":"All","status":"Closed","createdBy":"P. Iyer","createdOn":"2026-12-12","changedOn":"2026-12-09"},
  {"period":"Sep-26","accountType":"All","status":"Closed","createdBy":"R. Sharma","createdOn":"2026-08-16","changedOn":"2026-12-08"},
  {"period":"Oct-26","accountType":"All","status":"Closed","createdBy":"P. Iyer","createdOn":"2026-11-10","changedOn":"2026-11-29"},
  {"period":"Nov-26","accountType":"All","status":"Open","createdBy":"T. Nair","createdOn":"2026-11-18","changedOn":"2026-11-24"},
  {"period":"Dec-26","accountType":"All","status":"Open","createdBy":"N. Gupta","createdOn":"2026-11-25","changedOn":"2026-11-22"}
]
