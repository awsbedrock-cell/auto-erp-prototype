// Entity: Allocation cycles — CO02 - Cost Centre Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface AllocationCycle {
  cycle: string
  sender: string
  receivers: string
  basis: string
  amountNov: number
  run: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const allocMeta: EntityMeta = {"key":"alloc","file":"alloc","type":"AllocationCycle","title":"Allocation cycles","module":"CO","area":"CO02 - Cost Centre Accounting","idField":"cycle","master":false,"report":false,"transactional":true,"origins":["CO02A01-03"],"fields":[{"name":"cycle","label":"Cycle","kind":"pick","options":["ASSESS-01 Admin to production","DIST-02 Power by kWh","ASSESS-03 Quality by hours","DIST-04 Maintenance by hours"]},{"name":"sender","label":"Sender","kind":"ref","ref":"cc"},{"name":"receivers","label":"Receivers","kind":"pick","options":["Production cost centres"]},{"name":"basis","label":"Basis","kind":"pick","options":["Headcount","kWh meter","Machine hours","Fixed %"]},{"name":"amountNov","label":"Amount Nov ₹","kind":"money"},{"name":"run","label":"Run","kind":"st","options":["Posted","Test run","Pending"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const allocSpec: EntitySpec = {"cycle":{"label":"Cycle","required":true,"enum":["ASSESS-01 Admin to production","DIST-02 Power by kWh","ASSESS-03 Quality by hours","DIST-04 Maintenance by hours"]},"sender":{"label":"Sender"},"receivers":{"label":"Receivers","enum":["Production cost centres"]},"basis":{"label":"Basis","enum":["Headcount","kWh meter","Machine hours","Fixed %"]},"amountNov":{"label":"Amount Nov ₹","type":"money","min":0},"run":{"label":"Run","enum":["Posted","Test run","Pending"]}}

export const allocRules: RuleSpec[] = [{"origin":"CO02A01-03","id":"ALLOC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO02A01-03","id":"ALLOC-FLOW","cls":"status flow","kind":"flow","field":"run","states":["Posted","Test run","Pending"],"title":"Status flow","logic":"Posted → Test run → Pending"},{"origin":"CO02A01-03","id":"ALLOC-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"CO02A01-03","id":"ALLOC-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CO02A01-03","id":"ALLOC-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Cost centres"},{"origin":"CO02A01-03","id":"ALLOC-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CO02A01-03","id":"ALLOC-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"run","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CO02A01-03","id":"ALLOC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO02A01-03","id":"ALLOC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO02A01-03","id":"ALLOC-REF-sender","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"sender","ref":"cc","title":"Sender must exist","logic":"Sender must exist in Cost centres; referenced records cannot be deleted"}]

export const allocRows: AllocationCycle[] = [
  {"cycle":"ASSESS-03 Quality by hours","sender":"1100","receivers":"Production cost centres","basis":"Headcount","amountNov":1054743,"run":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-06","changedOn":"2026-12-08"},
  {"cycle":"ASSESS-01 Admin to production","sender":"2600","receivers":"Production cost centres","basis":"Headcount","amountNov":1250891.5,"run":"Pending","createdBy":"M. Joshi","createdOn":"2026-08-28","changedOn":"2026-12-06"},
  {"cycle":"DIST-02 Power by kWh","sender":"2900","receivers":"Production cost centres","basis":"Fixed %","amountNov":1031874,"run":"Posted","createdBy":"J. Bhatia","createdOn":"2026-09-01","changedOn":"2026-11-26"},
  {"cycle":"ASSESS-01 Admin to production","sender":"1600","receivers":"Production cost centres","basis":"Machine hours","amountNov":677861,"run":"Test run","createdBy":"V. Patil","createdOn":"2026-10-25","changedOn":"2026-12-06"},
  {"cycle":"DIST-02 Power by kWh","sender":"1100","receivers":"Production cost centres","basis":"Machine hours","amountNov":1664577.5,"run":"Test run","createdBy":"N. Gupta","createdOn":"2026-10-10","changedOn":"2026-12-07"},
  {"cycle":"ASSESS-01 Admin to production","sender":"2600","receivers":"Production cost centres","basis":"Fixed %","amountNov":954569.5,"run":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-02","changedOn":"2026-11-27"},
  {"cycle":"ASSESS-01 Admin to production","sender":"1700","receivers":"Production cost centres","basis":"Headcount","amountNov":1654238,"run":"Posted","createdBy":"T. Nair","createdOn":"2026-09-02","changedOn":"2026-11-19"},
  {"cycle":"ASSESS-03 Quality by hours","sender":"1800","receivers":"Production cost centres","basis":"kWh meter","amountNov":581484,"run":"Test run","createdBy":"S. Kulkarni","createdOn":"2026-09-04","changedOn":"2026-11-28"}
]
