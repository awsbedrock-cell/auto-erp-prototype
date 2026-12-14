// Entity: WIP at month end — CO04 - Cost Object Controlling. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface WIPAtMonthEnd {
  order: string
  material: string
  statusAtClose: string
  wip: number
  period: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const wipMeta: EntityMeta = {"key":"wip","file":"wip","type":"WIPAtMonthEnd","title":"WIP at month end","module":"CO","area":"CO04 - Cost Object Controlling","idField":"order","master":false,"report":false,"transactional":false,"origins":["CO04A01-03"],"fields":[{"name":"order","label":"Order","kind":"doc"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"statusAtClose","label":"Status at close","kind":"pick","options":["REL","PDLV"]},{"name":"wip","label":"WIP ₹","kind":"money"},{"name":"period","label":"Period","kind":"pick","options":["Nov-26"]},{"name":"status","label":"Status","kind":"st","options":["Posted"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const wipSpec: EntitySpec = {"order":{"label":"Order","required":true},"material":{"label":"Material"},"statusAtClose":{"label":"Status at close","enum":["REL","PDLV"]},"wip":{"label":"WIP ₹","type":"money","min":0},"period":{"label":"Period","enum":["Nov-26"]},"status":{"label":"Status","enum":["Posted"]}}

export const wipRules: RuleSpec[] = [{"origin":"CO04A01-03","id":"R-CO-05","cls":"computed / derived","kind":"policy","title":"WIP valuation","logic":"Released but not delivered orders at month end valued at actual cost and posted as WIP."},{"origin":"CO04A01-03","id":"WIP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO04A01-03","id":"WIP-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted"],"title":"Status flow","logic":"Posted"},{"origin":"CO04A01-03","id":"WIP-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"CO04A01-03","id":"WIP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CO04A01-03","id":"WIP-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"CO04A01-03","id":"WIP-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CO04A01-03","id":"WIP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CO04A01-03","id":"WIP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO04A01-03","id":"WIP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO04A01-03","id":"WIP-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const wipRows: WIPAtMonthEnd[] = [
  {"order":"PRD71994","material":"RM-GI08","statusAtClose":"REL","wip":276212,"period":"Nov-26","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-09-06","changedOn":"2026-12-01"},
  {"order":"PRD93401","material":"RM-CR12","statusAtClose":"PDLV","wip":89190.5,"period":"Nov-26","status":"Posted","createdBy":"T. Nair","createdOn":"2026-10-24","changedOn":"2026-11-24"},
  {"order":"PRD68632","material":"RM-GI08","statusAtClose":"PDLV","wip":285110,"period":"Nov-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-12-09","changedOn":"2026-11-22"},
  {"order":"PRD75582","material":"CN-CO2","statusAtClose":"PDLV","wip":156804,"period":"Nov-26","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-10-06","changedOn":"2026-11-24"},
  {"order":"PRD66739","material":"SEAT-4410","statusAtClose":"PDLV","wip":73483.5,"period":"Nov-26","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-11-28","changedOn":"2026-11-28"},
  {"order":"PRD26643","material":"RM-HR25","statusAtClose":"PDLV","wip":29465.5,"period":"Nov-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-11-28","changedOn":"2026-12-04"},
  {"order":"PRD68991","material":"RM-GI08","statusAtClose":"REL","wip":108208,"period":"Nov-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-09-14","changedOn":"2026-11-18"},
  {"order":"PRD85665","material":"SP-PRX1","statusAtClose":"PDLV","wip":296592,"period":"Nov-26","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-09-16","changedOn":"2026-11-30"},
  {"order":"PRD28321","material":"HSG-2305","statusAtClose":"PDLV","wip":159854,"period":"Nov-26","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-11-06","changedOn":"2026-12-09"},
  {"order":"PRD16299","material":"CN-ED01","statusAtClose":"REL","wip":101761.5,"period":"Nov-26","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-11-26","changedOn":"2026-12-06"},
  {"order":"PRD12736","material":"RM-CR16","statusAtClose":"PDLV","wip":59357.5,"period":"Nov-26","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-10-03","changedOn":"2026-12-09"},
  {"order":"PRD10323","material":"BO-WN08","statusAtClose":"REL","wip":78133,"period":"Nov-26","status":"Posted","createdBy":"D. Singh","createdOn":"2026-10-03","changedOn":"2026-11-18"},
  {"order":"PRD53912","material":"BRK-7203","statusAtClose":"REL","wip":201730,"period":"Nov-26","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-10-29","changedOn":"2026-11-29"},
  {"order":"PRD82143","material":"RM-CR12","statusAtClose":"PDLV","wip":69592,"period":"Nov-26","status":"Posted","createdBy":"T. Nair","createdOn":"2026-08-22","changedOn":"2026-12-10"},
  {"order":"PRD99661","material":"MNT-8104","statusAtClose":"PDLV","wip":204572,"period":"Nov-26","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-11-20","changedOn":"2026-11-30"},
  {"order":"PRD32238","material":"PK-VCI","statusAtClose":"REL","wip":182478,"period":"Nov-26","status":"Posted","createdBy":"D. Singh","createdOn":"2026-11-05","changedOn":"2026-12-05"},
  {"order":"PRD82977","material":"SP-PRX1","statusAtClose":"PDLV","wip":275161.5,"period":"Nov-26","status":"Posted","createdBy":"A. Verma","createdOn":"2026-10-19","changedOn":"2026-12-05"},
  {"order":"PRD97809","material":"BLK-1023","statusAtClose":"PDLV","wip":271548,"period":"Nov-26","status":"Posted","createdBy":"R. Sharma","createdOn":"2026-10-04","changedOn":"2026-11-27"},
  {"order":"PRD26847","material":"CN-ED01","statusAtClose":"PDLV","wip":79874.5,"period":"Nov-26","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-08-19","changedOn":"2026-11-24"},
  {"order":"PRD71255","material":"HSG-2305","statusAtClose":"REL","wip":236200,"period":"Nov-26","status":"Posted","createdBy":"D. Singh","createdOn":"2026-09-17","changedOn":"2026-11-15"}
]
