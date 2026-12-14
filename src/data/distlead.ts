// Entity: Distributor leads and onboarding — CR05 - Aftermarket (if applicable). Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DistributorLeadsAndOnboarding {
  lead: string
  firm: string
  city: string
  potentialMonth: number
  kyc: string
  stage: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const distleadMeta: EntityMeta = {"key":"distlead","file":"distlead","type":"DistributorLeadsAndOnboarding","title":"Distributor leads and onboarding","module":"CRM","area":"CR05 - Aftermarket (if applicable)","idField":"lead","master":false,"report":false,"transactional":true,"origins":["CR05A01-01"],"fields":[{"name":"lead","label":"Lead","kind":"id","prefix":"DL-"},{"name":"firm","label":"Firm","kind":"pick","options":["Shakti Auto","New India Spares","Balaji Motors","Royal Parts","Ganpati Auto"]},{"name":"city","label":"City","kind":"pick","options":["Jaipur","Lucknow","Indore","Patna","Nagpur"]},{"name":"potentialMonth","label":"Potential ₹/month","kind":"money"},{"name":"kyc","label":"KYC","kind":"pick","options":["Done","Pending"]},{"name":"stage","label":"Stage","kind":"pick","options":["Lead","KYC","Agreement","Onboarded"]},{"name":"status","label":"Status","kind":"st","options":["Open","Onboarded","Dropped"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const distleadSpec: EntitySpec = {"lead":{"label":"Lead","required":true},"firm":{"label":"Firm","enum":["Shakti Auto","New India Spares","Balaji Motors","Royal Parts","Ganpati Auto"]},"city":{"label":"City","enum":["Jaipur","Lucknow","Indore","Patna","Nagpur"]},"potentialMonth":{"label":"Potential ₹/month","type":"money","min":0},"kyc":{"label":"KYC","enum":["Done","Pending"]},"stage":{"label":"Stage","enum":["Lead","KYC","Agreement","Onboarded"]},"status":{"label":"Status","enum":["Open","Onboarded","Dropped"]}}

export const distleadRules: RuleSpec[] = [{"origin":"CR05A01-01","id":"DISTLEAD-NUM","cls":"numbering","kind":"numbering","title":"Auto number Lead","logic":"Next number = highest DL-… + 1, gap-free","field":"lead","prefix":"DL-","start":100},{"origin":"CR05A01-01","id":"DISTLEAD-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CR05A01-01","id":"DISTLEAD-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Onboarded","Dropped"],"title":"Status flow","logic":"Open → Onboarded → Dropped"},{"origin":"CR05A01-01","id":"DISTLEAD-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CR05A01-01","id":"DISTLEAD-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CR05A01-01","id":"DISTLEAD-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CR05A01-01","id":"DISTLEAD-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CR05A01-01","id":"DISTLEAD-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Aftermarket Sales"},{"origin":"CR05A01-01","id":"DISTLEAD-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CR05A01-01","id":"DISTLEAD-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["lead"],"title":"Unique Lead","logic":"Duplicate keys are rejected"}]

export const distleadRows: DistributorLeadsAndOnboarding[] = [
  {"lead":"DL-101","firm":"New India Spares","city":"Patna","potentialMonth":419100,"kyc":"Done","stage":"KYC","status":"Onboarded","createdBy":"A. Verma","createdOn":"2026-12-07","changedOn":"2026-11-16"},
  {"lead":"DL-102","firm":"Balaji Motors","city":"Indore","potentialMonth":893283.5,"kyc":"Pending","stage":"Lead","status":"Onboarded","createdBy":"R. Sharma","createdOn":"2026-10-19","changedOn":"2026-11-26"},
  {"lead":"DL-103","firm":"Royal Parts","city":"Lucknow","potentialMonth":1168188.5,"kyc":"Pending","stage":"Onboarded","status":"Onboarded","createdBy":"M. Joshi","createdOn":"2026-10-17","changedOn":"2026-11-19"},
  {"lead":"DL-104","firm":"Shakti Auto","city":"Jaipur","potentialMonth":1074338,"kyc":"Pending","stage":"Onboarded","status":"Open","createdBy":"V. Patil","createdOn":"2026-10-12","changedOn":"2026-11-23"},
  {"lead":"DL-105","firm":"Ganpati Auto","city":"Lucknow","potentialMonth":1141064.5,"kyc":"Pending","stage":"Agreement","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-12-02","changedOn":"2026-11-14"},
  {"lead":"DL-106","firm":"New India Spares","city":"Jaipur","potentialMonth":1493069.5,"kyc":"Done","stage":"Agreement","status":"Open","createdBy":"K. Reddy","createdOn":"2026-11-28","changedOn":"2026-11-30"},
  {"lead":"DL-107","firm":"Royal Parts","city":"Jaipur","potentialMonth":1345256.5,"kyc":"Pending","stage":"Lead","status":"Onboarded","createdBy":"J. Bhatia","createdOn":"2026-08-29","changedOn":"2026-11-17"},
  {"lead":"DL-108","firm":"New India Spares","city":"Indore","potentialMonth":1047009.5,"kyc":"Pending","stage":"Agreement","status":"Open","createdBy":"H. Mehta","createdOn":"2026-09-01","changedOn":"2026-11-15"},
  {"lead":"DL-109","firm":"New India Spares","city":"Jaipur","potentialMonth":722374,"kyc":"Done","stage":"Lead","status":"Open","createdBy":"D. Singh","createdOn":"2026-10-06","changedOn":"2026-11-23"},
  {"lead":"DL-110","firm":"New India Spares","city":"Jaipur","potentialMonth":105196.5,"kyc":"Done","stage":"Onboarded","status":"Open","createdBy":"N. Gupta","createdOn":"2026-09-04","changedOn":"2026-11-24"}
]
