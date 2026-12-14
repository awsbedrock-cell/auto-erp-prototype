// Entity: Asset transfer / sale / scrap — FI06 - Asset Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface AssetTransferSaleScrap {
  doc: string
  asset: string
  transaction: string
  proceeds: number
  nbv: number
  gainLoss: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const assettrMeta: EntityMeta = {"key":"assettr","file":"assettr","type":"AssetTransferSaleScrap","title":"Asset transfer / sale / scrap","module":"FI","area":"FI06 - Asset Accounting","idField":"doc","master":false,"report":false,"transactional":true,"origins":["FI06A02-02"],"fields":[{"name":"doc","label":"Doc","kind":"id","prefix":"AT-"},{"name":"asset","label":"Asset","kind":"ref","ref":"asset"},{"name":"transaction","label":"Transaction","kind":"pick","options":["Transfer to Plant-2","Sale","Scrap"]},{"name":"proceeds","label":"Proceeds ₹","kind":"money"},{"name":"nbv","label":"NBV ₹","kind":"money"},{"name":"gainLoss","label":"Gain/loss ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Posted","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const assettrSpec: EntitySpec = {"doc":{"label":"Doc","required":true},"asset":{"label":"Asset","required":true},"transaction":{"label":"Transaction","enum":["Transfer to Plant-2","Sale","Scrap"]},"proceeds":{"label":"Proceeds ₹","type":"money","min":0},"nbv":{"label":"NBV ₹","type":"money","min":0},"gainLoss":{"label":"Gain/loss ₹","type":"number"},"status":{"label":"Status","enum":["Posted","Draft"]}}

export const assettrRules: RuleSpec[] = [{"origin":"FI06A02-02","id":"ASSETTR-NUM","cls":"numbering","kind":"numbering","title":"Auto number Doc","logic":"Next number = highest AT-… + 1, gap-free","field":"doc","prefix":"AT-","start":100},{"origin":"FI06A02-02","id":"ASSETTR-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI06A02-02","id":"ASSETTR-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","Draft"],"title":"Status flow","logic":"Posted → Draft"},{"origin":"FI06A02-02","id":"ASSETTR-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI06A02-02","id":"ASSETTR-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI06A02-02","id":"ASSETTR-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Fixed assets"},{"origin":"FI06A02-02","id":"ASSETTR-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI06A02-02","id":"ASSETTR-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI06A02-02","id":"ASSETTR-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Finance"},{"origin":"FI06A02-02","id":"ASSETTR-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI06A02-02","id":"ASSETTR-REF-asset","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"asset","ref":"asset","title":"Asset must exist","logic":"Asset must exist in Fixed assets; referenced records cannot be deleted"},{"origin":"FI06A02-02","id":"ASSETTR-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["doc"],"title":"Unique Doc","logic":"Duplicate keys are rejected"}]

export const assettrRows: AssetTransferSaleScrap[] = [
  {"doc":"AT-101","asset":"A300011","transaction":"Sale","proceeds":598089,"nbv":1859319,"gainLoss":85124,"status":"Posted","createdBy":"M. Joshi","createdOn":"2026-09-08","changedOn":"2026-12-02"},
  {"doc":"AT-102","asset":"A300024","transaction":"Sale","proceeds":1220893,"nbv":740722.5,"gainLoss":203791,"status":"Posted","createdBy":"H. Mehta","createdOn":"2026-09-01","changedOn":"2026-11-14"},
  {"doc":"AT-103","asset":"A300014","transaction":"Sale","proceeds":1503554.5,"nbv":497103.5,"gainLoss":-481245,"status":"Posted","createdBy":"T. Nair","createdOn":"2026-11-29","changedOn":"2026-12-12"},
  {"doc":"AT-104","asset":"A300021","transaction":"Sale","proceeds":350602.5,"nbv":710352,"gainLoss":246732.5,"status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-03","changedOn":"2026-12-10"},
  {"doc":"AT-105","asset":"A300019","transaction":"Sale","proceeds":194125.5,"nbv":1417983.5,"gainLoss":-274341.5,"status":"Posted","createdBy":"R. Sharma","createdOn":"2026-12-01","changedOn":"2026-12-04"},
  {"doc":"AT-106","asset":"A300040","transaction":"Transfer to Plant-2","proceeds":1520123,"nbv":262138.5,"gainLoss":283297.5,"status":"Posted","createdBy":"D. Singh","createdOn":"2026-11-30","changedOn":"2026-12-04"},
  {"doc":"AT-107","asset":"A300004","transaction":"Transfer to Plant-2","proceeds":213767,"nbv":2094748.5,"gainLoss":-77265.5,"status":"Posted","createdBy":"T. Nair","createdOn":"2026-09-29","changedOn":"2026-12-11"},
  {"doc":"AT-108","asset":"A300032","transaction":"Sale","proceeds":468136,"nbv":1686389,"gainLoss":-364223,"status":"Draft","createdBy":"V. Patil","createdOn":"2026-09-22","changedOn":"2026-11-21"}
]
