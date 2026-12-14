// Entity: First article inspection — QM03 - New Part Development (APQP / PPAP). Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface FirstArticleInspection {
  fai: string
  material: string
  toolTrial: string
  characteristics: number
  ok: number
  ng: number
  cmmReport: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const faiMeta: EntityMeta = {"key":"fai","file":"fai","type":"FirstArticleInspection","title":"First article inspection","module":"QM","area":"QM03 - New Part Development (APQP / PPAP)","idField":"fai","master":false,"report":false,"transactional":true,"origins":["QM03A01-04"],"fields":[{"name":"fai","label":"FAI","kind":"id","prefix":"FAI-"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"toolTrial","label":"Tool trial","kind":"pick","options":["T0","T1","T2"]},{"name":"characteristics","label":"Characteristics","kind":"qty"},{"name":"ok","label":"OK","kind":"qty"},{"name":"ng","label":"NG","kind":"qty"},{"name":"cmmReport","label":"CMM report","kind":"doc"},{"name":"status","label":"Status","kind":"st","options":["Pass","Fail","Pending"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const faiSpec: EntitySpec = {"fai":{"label":"FAI","required":true},"material":{"label":"Material","required":true},"toolTrial":{"label":"Tool trial","enum":["T0","T1","T2"]},"characteristics":{"label":"Characteristics","type":"number","min":0},"ok":{"label":"OK","type":"number","min":0},"ng":{"label":"NG","type":"number","min":0},"cmmReport":{"label":"CMM report"},"status":{"label":"Status","enum":["Pass","Fail","Pending"]}}

export const faiRules: RuleSpec[] = [{"origin":"QM03A01-04","id":"FAI-NUM","cls":"numbering","kind":"numbering","title":"Auto number FAI","logic":"Next number = highest FAI-… + 1, gap-free","field":"fai","prefix":"FAI-","start":100},{"origin":"QM03A01-04","id":"FAI-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM03A01-04","id":"FAI-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Pass","Fail","Pending"],"title":"Status flow","logic":"Pass → Fail → Pending"},{"origin":"QM03A01-04","id":"FAI-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM03A01-04","id":"FAI-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM03A01-04","id":"FAI-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"QM03A01-04","id":"FAI-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM03A01-04","id":"FAI-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality"},{"origin":"QM03A01-04","id":"FAI-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM03A01-04","id":"FAI-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"QM03A01-04","id":"FAI-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["fai"],"title":"Unique FAI","logic":"Duplicate keys are rejected"}]

export const faiRows: FirstArticleInspection[] = [
  {"fai":"FAI-101","material":"BO-RB12","toolTrial":"T2","characteristics":73,"ok":69,"ng":5,"cmmReport":"CMM31380","status":"Fail","createdBy":"J. Bhatia","createdOn":"2026-11-15","changedOn":"2026-12-13"},
  {"fai":"FAI-102","material":"BO-WN08","toolTrial":"T2","characteristics":23,"ok":66,"ng":2,"cmmReport":"CMM71209","status":"Pass","createdBy":"D. Singh","createdOn":"2026-09-23","changedOn":"2026-11-24"},
  {"fai":"FAI-103","material":"HNG-5502","toolTrial":"T2","characteristics":25,"ok":46,"ng":0,"cmmReport":"CMM32167","status":"Pass","createdBy":"J. Bhatia","createdOn":"2026-09-10","changedOn":"2026-12-09"},
  {"fai":"FAI-104","material":"RBK-1023","toolTrial":"T1","characteristics":77,"ok":44,"ng":6,"cmmReport":"CMM68862","status":"Pass","createdBy":"H. Mehta","createdOn":"2026-11-13","changedOn":"2026-11-28"},
  {"fai":"FAI-105","material":"RM-HR30","toolTrial":"T1","characteristics":44,"ok":65,"ng":6,"cmmReport":"CMM31536","status":"Pass","createdBy":"P. Iyer","createdOn":"2026-11-06","changedOn":"2026-12-13"},
  {"fai":"FAI-106","material":"PLT-9001","toolTrial":"T0","characteristics":74,"ok":63,"ng":0,"cmmReport":"CMM94324","status":"Pass","createdBy":"V. Patil","createdOn":"2026-10-29","changedOn":"2026-11-27"},
  {"fai":"FAI-107","material":"RM-HR25","toolTrial":"T2","characteristics":76,"ok":18,"ng":2,"cmmReport":"CMM10297","status":"Fail","createdBy":"H. Mehta","createdOn":"2026-09-09","changedOn":"2026-11-21"},
  {"fai":"FAI-108","material":"BRK-7203","toolTrial":"T2","characteristics":25,"ok":78,"ng":2,"cmmReport":"CMM37124","status":"Pending","createdBy":"P. Iyer","createdOn":"2026-08-30","changedOn":"2026-11-25"},
  {"fai":"FAI-109","material":"HNG-5502","toolTrial":"T2","characteristics":38,"ok":44,"ng":1,"cmmReport":"CMM47927","status":"Pass","createdBy":"R. Sharma","createdOn":"2026-10-29","changedOn":"2026-12-11"},
  {"fai":"FAI-110","material":"HNG-5502","toolTrial":"T0","characteristics":76,"ok":74,"ng":3,"cmmReport":"CMM48633","status":"Pass","createdBy":"P. Iyer","createdOn":"2026-09-27","changedOn":"2026-12-02"},
  {"fai":"FAI-111","material":"RM-ALC1","toolTrial":"T1","characteristics":70,"ok":36,"ng":6,"cmmReport":"CMM14283","status":"Pass","createdBy":"P. Iyer","createdOn":"2026-10-29","changedOn":"2026-12-08"},
  {"fai":"FAI-112","material":"RM-HR25","toolTrial":"T0","characteristics":64,"ok":70,"ng":0,"cmmReport":"CMM42772","status":"Pass","createdBy":"S. Kulkarni","createdOn":"2026-09-06","changedOn":"2026-12-05"}
]
