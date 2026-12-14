// Entity: Cost centre plan vs actual — CO02 - Cost Centre Accounting. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CostCentrePlanVsActual {
  costCentre: string
  costElement: string
  planYtd: number
  actualYtd: number
  variance: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const ccbudgetMeta: EntityMeta = {"key":"ccbudget","file":"ccbudget","type":"CostCentrePlanVsActual","title":"Cost centre plan vs actual","module":"CO","area":"CO02 - Cost Centre Accounting","idField":"costCentre","master":false,"report":false,"transactional":true,"origins":["CO02A01-01","CO02A01-02","CO02A01-04"],"fields":[{"name":"costCentre","label":"Cost centre","kind":"ref","ref":"cc"},{"name":"costElement","label":"Cost element","kind":"pick","options":["Power","Consumables","Salaries","Contract labour","Repairs","Depreciation","Tool room consumables"]},{"name":"planYtd","label":"Plan YTD ₹","kind":"money"},{"name":"actualYtd","label":"Actual YTD ₹","kind":"money"},{"name":"variance","label":"Variance %","kind":"num"},{"name":"status","label":"Status","kind":"st","options":["OK","Over budget"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const ccbudgetSpec: EntitySpec = {"costCentre":{"label":"Cost centre","required":true},"costElement":{"label":"Cost element","enum":["Power","Consumables","Salaries","Contract labour","Repairs","Depreciation","Tool room consumables"]},"planYtd":{"label":"Plan YTD ₹","type":"money","min":0},"actualYtd":{"label":"Actual YTD ₹","type":"money","min":0},"variance":{"label":"Variance %","type":"number"},"status":{"label":"Status","enum":["OK","Over budget"]}}

export const ccbudgetRules: RuleSpec[] = [{"origin":"CO02A01-01","id":"CCBUDGET-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO02A01-01","id":"CCBUDGET-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Over budget"],"title":"Status flow","logic":"OK → Over budget"},{"origin":"CO02A01-01","id":"CCBUDGET-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO02A01-01","id":"CCBUDGET-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CO02A01-01","id":"CCBUDGET-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Cost centres"},{"origin":"CO02A01-01","id":"CCBUDGET-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CO02A01-01","id":"CCBUDGET-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CO02A01-01","id":"CCBUDGET-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO02A01-01","id":"CCBUDGET-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO02A01-01","id":"CCBUDGET-REF-costCentre","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"costCentre","ref":"cc","title":"Cost centre must exist","logic":"Cost centre must exist in Cost centres; referenced records cannot be deleted"}]

export const ccbudgetRows: CostCentrePlanVsActual[] = [
  {"costCentre":"2900","costElement":"Consumables","planYtd":237366,"actualYtd":3272029.5,"variance":-13.2,"status":"OK","createdBy":"T. Nair","createdOn":"2026-12-02","changedOn":"2026-12-06"},
  {"costCentre":"1600","costElement":"Power","planYtd":861212.5,"actualYtd":4447482,"variance":-14,"status":"Over budget","createdBy":"D. Singh","createdOn":"2026-09-22","changedOn":"2026-11-25"},
  {"costCentre":"1200","costElement":"Contract labour","planYtd":2149528.5,"actualYtd":2323834,"variance":15.5,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-09-26","changedOn":"2026-12-02"},
  {"costCentre":"1300","costElement":"Depreciation","planYtd":2083814.5,"actualYtd":2282388.5,"variance":10.1,"status":"Over budget","createdBy":"D. Singh","createdOn":"2026-12-06","changedOn":"2026-12-12"},
  {"costCentre":"1400","costElement":"Repairs","planYtd":2947569,"actualYtd":3480090.5,"variance":13.5,"status":"Over budget","createdBy":"A. Verma","createdOn":"2026-11-23","changedOn":"2026-11-18"},
  {"costCentre":"1100","costElement":"Salaries","planYtd":859589,"actualYtd":973581.5,"variance":10.4,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-10-27","changedOn":"2026-12-10"},
  {"costCentre":"1700","costElement":"Contract labour","planYtd":831630,"actualYtd":3516479,"variance":6.5,"status":"Over budget","createdBy":"D. Singh","createdOn":"2026-09-28","changedOn":"2026-11-24"},
  {"costCentre":"1700","costElement":"Consumables","planYtd":2553237.5,"actualYtd":2347414.5,"variance":-0.5,"status":"Over budget","createdBy":"V. Patil","createdOn":"2026-11-23","changedOn":"2026-12-06"},
  {"costCentre":"1600","costElement":"Contract labour","planYtd":1711302.5,"actualYtd":2214588.5,"variance":-6.3,"status":"OK","createdBy":"V. Patil","createdOn":"2026-11-16","changedOn":"2026-11-26"},
  {"costCentre":"1300","costElement":"Consumables","planYtd":1153951.5,"actualYtd":1126864.5,"variance":3.5,"status":"OK","createdBy":"V. Patil","createdOn":"2026-11-06","changedOn":"2026-11-29"},
  {"costCentre":"1800","costElement":"Tool room consumables","planYtd":2337046.5,"actualYtd":2376228.5,"variance":-9.8,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-09-11","changedOn":"2026-12-10"},
  {"costCentre":"2900","costElement":"Power","planYtd":509095.5,"actualYtd":514148.5,"variance":6.4,"status":"Over budget","createdBy":"H. Mehta","createdOn":"2026-08-26","changedOn":"2026-12-02"},
  {"costCentre":"1800","costElement":"Contract labour","planYtd":641958.5,"actualYtd":3241302.5,"variance":-1.5,"status":"OK","createdBy":"A. Verma","createdOn":"2026-11-06","changedOn":"2026-11-27"},
  {"costCentre":"2900","costElement":"Depreciation","planYtd":302051,"actualYtd":1024571,"variance":21.6,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-11-14","changedOn":"2026-11-25"},
  {"costCentre":"1500","costElement":"Depreciation","planYtd":2571626,"actualYtd":3552813.5,"variance":4.6,"status":"Over budget","createdBy":"M. Joshi","createdOn":"2026-11-18","changedOn":"2026-11-16"},
  {"costCentre":"1600","costElement":"Tool room consumables","planYtd":1365400.5,"actualYtd":855077.5,"variance":0.9,"status":"OK","createdBy":"T. Nair","createdOn":"2026-12-08","changedOn":"2026-11-28"},
  {"costCentre":"2600","costElement":"Salaries","planYtd":3175441.5,"actualYtd":4476031.5,"variance":13,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-31","changedOn":"2026-11-26"},
  {"costCentre":"1100","costElement":"Salaries","planYtd":491785.5,"actualYtd":357186,"variance":2.5,"status":"OK","createdBy":"A. Verma","createdOn":"2026-11-05","changedOn":"2026-11-27"},
  {"costCentre":"1600","costElement":"Salaries","planYtd":1799661.5,"actualYtd":399086,"variance":-9.8,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-11-12","changedOn":"2026-11-20"},
  {"costCentre":"1100","costElement":"Depreciation","planYtd":1740286.5,"actualYtd":3805444.5,"variance":-14.8,"status":"Over budget","createdBy":"P. Iyer","createdOn":"2026-09-02","changedOn":"2026-12-11"},
  {"costCentre":"2900","costElement":"Consumables","planYtd":493461.5,"actualYtd":2508989,"variance":4.2,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-10-15","changedOn":"2026-12-09"},
  {"costCentre":"1400","costElement":"Repairs","planYtd":3226759.5,"actualYtd":4329123.5,"variance":-10.6,"status":"OK","createdBy":"D. Singh","createdOn":"2026-09-16","changedOn":"2026-11-28"},
  {"costCentre":"2900","costElement":"Consumables","planYtd":2958623,"actualYtd":418942.5,"variance":-4.3,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-11-07","changedOn":"2026-12-11"},
  {"costCentre":"2600","costElement":"Depreciation","planYtd":952933,"actualYtd":1980141.5,"variance":-2.9,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-12-08","changedOn":"2026-12-05"},
  {"costCentre":"2600","costElement":"Power","planYtd":830326.5,"actualYtd":429864,"variance":-9.4,"status":"Over budget","createdBy":"D. Singh","createdOn":"2026-10-11","changedOn":"2026-12-07"},
  {"costCentre":"2600","costElement":"Depreciation","planYtd":459940,"actualYtd":4082957,"variance":-4,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-08-30","changedOn":"2026-12-05"},
  {"costCentre":"1100","costElement":"Depreciation","planYtd":1189269,"actualYtd":385051.5,"variance":-12.6,"status":"Over budget","createdBy":"J. Bhatia","createdOn":"2026-11-09","changedOn":"2026-11-19"},
  {"costCentre":"1600","costElement":"Power","planYtd":2197403.5,"actualYtd":1141970,"variance":2.1,"status":"Over budget","createdBy":"K. Reddy","createdOn":"2026-09-25","changedOn":"2026-11-16"},
  {"costCentre":"1300","costElement":"Tool room consumables","planYtd":987652.5,"actualYtd":2922009.5,"variance":2.5,"status":"OK","createdBy":"T. Nair","createdOn":"2026-12-03","changedOn":"2026-12-02"},
  {"costCentre":"2900","costElement":"Salaries","planYtd":3752533.5,"actualYtd":2966563.5,"variance":18.3,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-11-07","changedOn":"2026-11-27"},
  {"costCentre":"1800","costElement":"Consumables","planYtd":249936,"actualYtd":1957373.5,"variance":-9.4,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-09-03","changedOn":"2026-12-02"},
  {"costCentre":"1500","costElement":"Repairs","planYtd":482897,"actualYtd":3887604,"variance":3.7,"status":"OK","createdBy":"T. Nair","createdOn":"2026-09-18","changedOn":"2026-12-08"},
  {"costCentre":"1600","costElement":"Repairs","planYtd":2310720,"actualYtd":4421504,"variance":-3.3,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-09-24","changedOn":"2026-11-29"},
  {"costCentre":"2100","costElement":"Repairs","planYtd":2230793,"actualYtd":1725107,"variance":-10.1,"status":"Over budget","createdBy":"A. Verma","createdOn":"2026-10-22","changedOn":"2026-11-21"},
  {"costCentre":"1700","costElement":"Power","planYtd":1251398.5,"actualYtd":2262776,"variance":-9.6,"status":"Over budget","createdBy":"A. Verma","createdOn":"2026-08-22","changedOn":"2026-12-13"},
  {"costCentre":"1500","costElement":"Consumables","planYtd":2574422.5,"actualYtd":1411307.5,"variance":20.9,"status":"Over budget","createdBy":"K. Reddy","createdOn":"2026-10-30","changedOn":"2026-11-23"},
  {"costCentre":"1100","costElement":"Power","planYtd":1684248,"actualYtd":206255,"variance":16.6,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-11-23","changedOn":"2026-11-21"},
  {"costCentre":"1400","costElement":"Consumables","planYtd":678165,"actualYtd":517617,"variance":-4.5,"status":"OK","createdBy":"V. Patil","createdOn":"2026-09-20","changedOn":"2026-12-03"},
  {"costCentre":"2600","costElement":"Depreciation","planYtd":3244240,"actualYtd":301157,"variance":-13.2,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-11-21","changedOn":"2026-12-09"},
  {"costCentre":"1700","costElement":"Tool room consumables","planYtd":3927399.5,"actualYtd":3331068.5,"variance":4.5,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-11-14","changedOn":"2026-12-01"},
  {"costCentre":"1400","costElement":"Tool room consumables","planYtd":345625,"actualYtd":4061257.5,"variance":18.1,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-10-18","changedOn":"2026-12-08"},
  {"costCentre":"2900","costElement":"Depreciation","planYtd":2573782.5,"actualYtd":325750,"variance":-14.7,"status":"OK","createdBy":"H. Mehta","createdOn":"2026-12-06","changedOn":"2026-11-21"},
  {"costCentre":"2600","costElement":"Contract labour","planYtd":2190568,"actualYtd":2112753,"variance":21.7,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-11-26","changedOn":"2026-11-23"},
  {"costCentre":"1600","costElement":"Salaries","planYtd":2019084.5,"actualYtd":3035711.5,"variance":14.7,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-10-23","changedOn":"2026-11-22"},
  {"costCentre":"1200","costElement":"Power","planYtd":2718843,"actualYtd":999919.5,"variance":18.9,"status":"Over budget","createdBy":"M. Joshi","createdOn":"2026-10-16","changedOn":"2026-12-04"},
  {"costCentre":"2600","costElement":"Contract labour","planYtd":2527003.5,"actualYtd":1376487,"variance":-3.8,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-09-22","changedOn":"2026-11-17"},
  {"costCentre":"1600","costElement":"Depreciation","planYtd":1543008,"actualYtd":3785061.5,"variance":19.6,"status":"OK","createdBy":"H. Mehta","createdOn":"2026-10-13","changedOn":"2026-12-10"},
  {"costCentre":"1700","costElement":"Tool room consumables","planYtd":2405805.5,"actualYtd":3610719,"variance":7.1,"status":"OK","createdBy":"T. Nair","createdOn":"2026-09-02","changedOn":"2026-12-03"}
]
