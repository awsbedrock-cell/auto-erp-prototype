// Entity registry — every entity file, in BPML order.
import type { EntityDef } from './types'
export type { EntityDef, EntityMeta, RuleSpec, FieldMeta, Row } from './types'
import { admCoMeta, admCoSpec, admCoRules, admCoRows } from './admCo'
import { plantMeta, plantSpec, plantRules, plantRows } from './plant'
import { slocMeta, slocSpec, slocRules, slocRows } from './sloc'
import { usersMeta, usersSpec, usersRules, usersRows } from './users'
import { rolesMeta, rolesSpec, rolesRules, rolesRows } from './roles'
import { numrangeMeta, numrangeSpec, numrangeRules, numrangeRows } from './numrange'
import { apmatrixMeta, apmatrixSpec, apmatrixRules, apmatrixRows } from './apmatrix'
import { periodMeta, periodSpec, periodRules, periodRows } from './period'
import { glMeta, glSpec, glRules, glRows } from './gl'
import { bankMeta, bankSpec, bankRules, bankRows } from './bank'
import { taxcodeMeta, taxcodeSpec, taxcodeRules, taxcodeRows } from './taxcode'
import { tdscodeMeta, tdscodeSpec, tdscodeRules, tdscodeRows } from './tdscode'
import { assetMeta, assetSpec, assetRules, assetRows } from './asset'
import { cotMeta, cotSpec, cotRules, cotRows } from './cot'
import { custMeta, custSpec, custRules, custRows } from './cust'
import { vendMeta, vendSpec, vendRules, vendRows } from './vend'
import { matMeta, matSpec, matRules, matRows } from './mat'
import { cmirMeta, cmirSpec, cmirRules, cmirRows } from './cmir'
import { packinstMeta, packinstSpec, packinstRules, packinstRows } from './packinst'
import { priceMeta, priceSpec, priceRules, priceRows } from './price'
import { pricechgMeta, pricechgSpec, pricechgRules, pricechgRows } from './pricechg'
import { creditMeta, creditSpec, creditRules, creditRows } from './credit'
import { saMeta, saSpec, saRules, saRows } from './sa'
import { schedMeta, schedSpec, schedRules, schedRows } from './sched'
import { schuplMeta, schuplSpec, schuplRules, schuplRows } from './schupl'
import { consigMeta, consigSpec, consigRules, consigRows } from './consig'
import { soMeta, soSpec, soRules, soRows } from './so'
import { schemeMeta, schemeSpec, schemeRules, schemeRows } from './scheme'
import { dlvMeta, dlvSpec, dlvRules, dlvRows } from './dlv'
import { asnMeta, asnSpec, asnRules, asnRows } from './asn'
import { invMeta, invSpec, invRules, invRows } from './inv'
import { ewbMeta, ewbSpec, ewbRules, ewbRows } from './ewb'
import { retordMeta, retordSpec, retordRules, retordRows } from './retord'
import { warrantyMeta, warrantySpec, warrantyRules, warrantyRows } from './warranty'
import { scrapsaleMeta, scrapsaleSpec, scrapsaleRules, scrapsaleRows } from './scrapsale'
import { toolbillMeta, toolbillSpec, toolbillRules, toolbillRows } from './toolbill'
import { jwincomeMeta, jwincomeSpec, jwincomeRules, jwincomeRows } from './jwincome'
import { batchMeta, batchSpec, batchRules, batchRows } from './batch'
import { pirMeta, pirSpec, pirRules, pirRows } from './pir'
import { srclistMeta, srclistSpec, srclistRules, srclistRows } from './srclist'
import { aslMeta, aslSpec, aslRules, aslRows } from './asl'
import { prMeta, prSpec, prRules, prRows } from './pr'
import { rfqMeta, rfqSpec, rfqRules, rfqRows } from './rfq'
import { vsaMeta, vsaSpec, vsaRules, vsaRows } from './vsa'
import { poMeta, poSpec, poRules, poRows } from './po'
import { grnMeta, grnSpec, grnRules, grnRows } from './grn'
import { gateMeta, gateSpec, gateRules, gateRows } from './gate'
import { wbMeta, wbSpec, wbRules, wbRows } from './wb'
import { stockMeta, stockSpec, stockRules, stockRows } from './stock'
import { mvtMeta, mvtSpec, mvtRules, mvtRows } from './mvt'
import { resvMeta, resvSpec, resvRules, resvRows } from './resv'
import { piMeta, piSpec, piRules, piRows } from './pi'
import { scrapstkMeta, scrapstkSpec, scrapstkRules, scrapstkRows } from './scrapstk'
import { consvendMeta, consvendSpec, consvendRules, consvendRows } from './consvend'
import { csmMeta, csmSpec, csmRules, csmRows } from './csm'
import { vratingMeta, vratingSpec, vratingRules, vratingRows } from './vrating'
import { jwpoMeta, jwpoSpec, jwpoRules, jwpoRows } from './jwpo'
import { jwcMeta, jwcSpec, jwcRules, jwcRows } from './jwc'
import { importpoMeta, importpoSpec, importpoRules, importpoRows } from './importpo'
import { retvendMeta, retvendSpec, retvendRules, retvendRows } from './retvend'
import { wcMeta, wcSpec, wcRules, wcRows } from './wc'
import { bomMeta, bomSpec, bomRules, bomRows } from './bom'
import { routingMeta, routingSpec, routingRules, routingRows } from './routing'
import { pverMeta, pverSpec, pverRules, pverRows } from './pver'
import { mrpsetMeta, mrpsetSpec, mrpsetRules, mrpsetRows } from './mrpset'
import { pir2Meta, pir2Spec, pir2Rules, pir2Rows } from './pir2'
import { sopMeta, sopSpec, sopRules, sopRows } from './sop'
import { plnordMeta, plnordSpec, plnordRules, plnordRows } from './plnord'
import { prodplanMeta, prodplanSpec, prodplanRules, prodplanRows } from './prodplan'
import { kanbanMeta, kanbanSpec, kanbanRules, kanbanRows } from './kanban'
import { prdMeta, prdSpec, prdRules, prdRows } from './prd'
import { confMeta, confSpec, confRules, confRows } from './conf'
import { reworkMeta, reworkSpec, reworkRules, reworkRows } from './rework'
import { scraprepMeta, scraprepSpec, scraprepRules, scraprepRows } from './scraprep'
import { dieMeta, dieSpec, dieRules, dieRows } from './die'
import { downtimeMeta, downtimeSpec, downtimeRules, downtimeRows } from './downtime'
import { oeeMeta, oeeSpec, oeeRules, oeeRows } from './oee'
import { micMeta, micSpec, micRules, micRows } from './mic'
import { iplanMeta, iplanSpec, iplanRules, iplanRows } from './iplan'
import { samplingMeta, samplingSpec, samplingRules, samplingRows } from './sampling'
import { defcodeMeta, defcodeSpec, defcodeRules, defcodeRows } from './defcode'
import { lotMeta, lotSpec, lotRules, lotRows } from './lot'
import { qnotifMeta, qnotifSpec, qnotifRules, qnotifRows } from './qnotif'
import { eightDMeta, eightDSpec, eightDRules, eightDRows } from './eightD'
import { apqpMeta, apqpSpec, apqpRules, apqpRows } from './apqp'
import { ppapMeta, ppapSpec, ppapRules, ppapRows } from './ppap'
import { faiMeta, faiSpec, faiRules, faiRows } from './fai'
import { firstoffMeta, firstoffSpec, firstoffRules, firstoffRows } from './firstoff'
import { spcMeta, spcSpec, spcRules, spcRows } from './spc'
import { lpaMeta, lpaSpec, lpaRules, lpaRows } from './lpa'
import { pdiMeta, pdiSpec, pdiRules, pdiRows } from './pdi'
import { cocMeta, cocSpec, cocRules, cocRows } from './coc'
import { containMeta, containSpec, containRules, containRows } from './contain'
import { gaugeMeta, gaugeSpec, gaugeRules, gaugeRows } from './gauge'
import { calresMeta, calresSpec, calresRules, calresRows } from './calres'
import { flocMeta, flocSpec, flocRules, flocRows } from './floc'
import { eqMeta, eqSpec, eqRules, eqRows } from './eq'
import { eqbomMeta, eqbomSpec, eqbomRules, eqbomRows } from './eqbom'
import { mplanMeta, mplanSpec, mplanRules, mplanRows } from './mplan'
import { mpointMeta, mpointSpec, mpointRules, mpointRows } from './mpoint'
import { notifMeta, notifSpec, notifRules, notifRows } from './notif'
import { moMeta, moSpec, moRules, moRows } from './mo'
import { tpmMeta, tpmSpec, tpmRules, tpmRows } from './tpm'
import { amcMeta, amcSpec, amcRules, amcRows } from './amc'
import { extrepMeta, extrepSpec, extrepRules, extrepRows } from './extrep'
import { ccMeta, ccSpec, ccRules, ccRows } from './cc'
import { pcMeta, pcSpec, pcRules, pcRows } from './pc'
import { acttypeMeta, acttypeSpec, acttypeRules, acttypeRows } from './acttype'
import { ccbudgetMeta, ccbudgetSpec, ccbudgetRules, ccbudgetRows } from './ccbudget'
import { allocMeta, allocSpec, allocRules, allocRows } from './alloc'
import { stdcostMeta, stdcostSpec, stdcostRules, stdcostRows } from './stdcost'
import { quotecostMeta, quotecostSpec, quotecostRules, quotecostRows } from './quotecost'
import { pccMeta, pccSpec, pccRules, pccRows } from './pcc'
import { marginMeta, marginSpec, marginRules, marginRows } from './margin'
import { apinvMeta, apinvSpec, apinvRules, apinvRows } from './apinv'
import { dnMeta, dnSpec, dnRules, dnRows } from './dn'
import { advanceMeta, advanceSpec, advanceRules, advanceRows } from './advance'
import { payrunMeta, payrunSpec, payrunRules, payrunRows } from './payrun'
import { arinvMeta, arinvSpec, arinvRules, arinvRows } from './arinv'
import { oemdedMeta, oemdedSpec, oemdedRules, oemdedRows } from './oemded'
import { receiptMeta, receiptSpec, receiptRules, receiptRows } from './receipt'
import { tredsMeta, tredsSpec, tredsRules, tredsRows } from './treds'
import { jvMeta, jvSpec, jvRules, jvRows } from './jv'
import { bankstMeta, bankstSpec, bankstRules, bankstRows } from './bankst'
import { gstr1Meta, gstr1Spec, gstr1Rules, gstr1Rows } from './gstr1'
import { gstr2bMeta, gstr2bSpec, gstr2bRules, gstr2bRows } from './gstr2b'
import { itc04Meta, itc04Spec, itc04Rules, itc04Rows } from './itc04'
import { tdsMeta, tdsSpec, tdsRules, tdsRows } from './tds'
import { tds26asMeta, tds26asSpec, tds26asRules, tds26asRows } from './tds26as'
import { closeMeta, closeSpec, closeRules, closeRows } from './close'
import { loanMeta, loanSpec, loanRules, loanRows } from './loan'
import { projMeta, projSpec, projRules, projRows } from './proj'
import { wbsMeta, wbsSpec, wbsRules, wbsRows } from './wbs'
import { budsupMeta, budsupSpec, budsupRules, budsupRows } from './budsup'
import { tooltrialMeta, tooltrialSpec, tooltrialRules, tooltrialRows } from './tooltrial'
import { contactMeta, contactSpec, contactRules, contactRows } from './contact'
import { visitMeta, visitSpec, visitRules, visitRows } from './visit'
import { rfqinMeta, rfqinSpec, rfqinRules, rfqinRows } from './rfqin'
import { opptyMeta, opptySpec, opptyRules, opptyRows } from './oppty'
import { oemratingMeta, oemratingSpec, oemratingRules, oemratingRows } from './oemrating'
import { distleadMeta, distleadSpec, distleadRules, distleadRows } from './distlead'
import { claimsMeta, claimsSpec, claimsRules, claimsRows } from './claims'
import { intfMeta, intfSpec, intfRules, intfRows } from './intf'
import { uploadMeta, uploadSpec, uploadRules, uploadRows } from './upload'
import { alertsMeta, alertsSpec, alertsRules, alertsRows } from './alerts'
import { auditlogMeta, auditlogSpec, auditlogRules, auditlogRows } from './auditlog'
import { parkedMeta, parkedSpec, parkedRules, parkedRows } from './parked'
import { recurrMeta, recurrSpec, recurrRules, recurrRows } from './recurr'
import { cashjMeta, cashjSpec, cashjRules, cashjRows } from './cashj'
import { clabourMeta, clabourSpec, clabourRules, clabourRows } from './clabour'
import { msmeMeta, msmeSpec, msmeRules, msmeRows } from './msme'
import { aucMeta, aucSpec, aucRules, aucRows } from './auc'
import { deprunMeta, deprunSpec, deprunRules, deprunRows } from './deprun'
import { assettrMeta, assettrSpec, assettrRules, assettrRows } from './assettr'
import { einvMeta, einvSpec, einvRules, einvRows } from './einv'
import { rcmMeta, rcmSpec, rcmRules, rcmRows } from './rcm'
import { exportMeta, exportSpec, exportRules, exportRows } from './export'
import { fxrevalMeta, fxrevalSpec, fxrevalRules, fxrevalRows } from './fxreval'
import { reminderMeta, reminderSpec, reminderRules, reminderRows } from './reminder'
import { fsMeta, fsSpec, fsRules, fsRows } from './fs'
import { form15caMeta, form15caSpec, form15caRules, form15caRows } from './form15ca'
import { wipMeta, wipSpec, wipRules, wipRows } from './wip'
import { mlMeta, mlSpec, mlRules, mlRows } from './ml'
import { cppMeta, cppSpec, cppRules, cppRows } from './cpp'
import { transferMeta, transferSpec, transferRules, transferRows } from './transfer'
import { agingMeta, agingSpec, agingRules, agingRows } from './aging'
import { shelfMeta, shelfSpec, shelfRules, shelfRows } from './shelf'
import { pochgMeta, pochgSpec, pochgRules, pochgRows } from './pochg'
import { jwscrapMeta, jwscrapSpec, jwscrapRules, jwscrapRows } from './jwscrap'
import { sesheetMeta, sesheetSpec, sesheetRules, sesheetRows } from './sesheet'
import { capexpoMeta, capexpoSpec, capexpoRules, capexpoRows } from './capexpo'
import { labelMeta, labelSpec, labelRules, labelRows } from './label'
import { suppinvMeta, suppinvSpec, suppinvRules, suppinvRows } from './suppinv'
import { shipbillMeta, shipbillSpec, shipbillRules, shipbillRows } from './shipbill'
import { salesregMeta, salesregSpec, salesregRules, salesregRows } from './salesreg'
import { backlogMeta, backlogSpec, backlogRules, backlogRows } from './backlog'
import { diechgMeta, diechgSpec, diechgRules, diechgRows } from './diechg'
import { handoverMeta, handoverSpec, handoverRules, handoverRows } from './handover'
import { traceMeta, traceSpec, traceRules, traceRows } from './trace'
import { millcertMeta, millcertSpec, millcertRules, millcertRows } from './millcert'
import { suppcompMeta, suppcompSpec, suppcompRules, suppcompRows } from './suppcomp'
import { deviationMeta, deviationSpec, deviationRules, deviationRows } from './deviation'
import { pfmeaMeta, pfmeaSpec, pfmeaRules, pfmeaRows } from './pfmea'
import { cplanMeta, cplanSpec, cplanRules, cplanRows } from './cplan'
import { ppmMeta, ppmSpec, ppmRules, ppmRows } from './ppm'
import { copqMeta, copqSpec, copqRules, copqRows } from './copq'
import { diehistMeta, diehistSpec, diehistRules, diehistRows } from './diehist'
import { sparesMeta, sparesSpec, sparesRules, sparesRows } from './spares'
import { pmcompMeta, pmcompSpec, pmcompRules, pmcompRows } from './pmcomp'
import { mttrMeta, mttrSpec, mttrRules, mttrRows } from './mttr'
import { projpoMeta, projpoSpec, projpoRules, projpoRows } from './projpo'
import { projmilMeta, projmilSpec, projmilRules, projmilRows } from './projmil'
import { feasMeta, feasSpec, feasRules, feasRows } from './feas'
import { lossrsnMeta, lossrsnSpec, lossrsnRules, lossrsnRows } from './lossrsn'
import { complaintMeta, complaintSpec, complaintRules, complaintRows } from './complaint'

export const ENTITIES: Record<string, EntityDef> = {
  "adm_co": { meta: admCoMeta, spec: admCoSpec, rules: admCoRules, rows: admCoRows as unknown as EntityDef['rows'] },
  "plant": { meta: plantMeta, spec: plantSpec, rules: plantRules, rows: plantRows as unknown as EntityDef['rows'] },
  "sloc": { meta: slocMeta, spec: slocSpec, rules: slocRules, rows: slocRows as unknown as EntityDef['rows'] },
  "users": { meta: usersMeta, spec: usersSpec, rules: usersRules, rows: usersRows as unknown as EntityDef['rows'] },
  "roles": { meta: rolesMeta, spec: rolesSpec, rules: rolesRules, rows: rolesRows as unknown as EntityDef['rows'] },
  "numrange": { meta: numrangeMeta, spec: numrangeSpec, rules: numrangeRules, rows: numrangeRows as unknown as EntityDef['rows'] },
  "apmatrix": { meta: apmatrixMeta, spec: apmatrixSpec, rules: apmatrixRules, rows: apmatrixRows as unknown as EntityDef['rows'] },
  "period": { meta: periodMeta, spec: periodSpec, rules: periodRules, rows: periodRows as unknown as EntityDef['rows'] },
  "gl": { meta: glMeta, spec: glSpec, rules: glRules, rows: glRows as unknown as EntityDef['rows'] },
  "bank": { meta: bankMeta, spec: bankSpec, rules: bankRules, rows: bankRows as unknown as EntityDef['rows'] },
  "taxcode": { meta: taxcodeMeta, spec: taxcodeSpec, rules: taxcodeRules, rows: taxcodeRows as unknown as EntityDef['rows'] },
  "tdscode": { meta: tdscodeMeta, spec: tdscodeSpec, rules: tdscodeRules, rows: tdscodeRows as unknown as EntityDef['rows'] },
  "asset": { meta: assetMeta, spec: assetSpec, rules: assetRules, rows: assetRows as unknown as EntityDef['rows'] },
  "cot": { meta: cotMeta, spec: cotSpec, rules: cotRules, rows: cotRows as unknown as EntityDef['rows'] },
  "cust": { meta: custMeta, spec: custSpec, rules: custRules, rows: custRows as unknown as EntityDef['rows'] },
  "vend": { meta: vendMeta, spec: vendSpec, rules: vendRules, rows: vendRows as unknown as EntityDef['rows'] },
  "mat": { meta: matMeta, spec: matSpec, rules: matRules, rows: matRows as unknown as EntityDef['rows'] },
  "cmir": { meta: cmirMeta, spec: cmirSpec, rules: cmirRules, rows: cmirRows as unknown as EntityDef['rows'] },
  "packinst": { meta: packinstMeta, spec: packinstSpec, rules: packinstRules, rows: packinstRows as unknown as EntityDef['rows'] },
  "price": { meta: priceMeta, spec: priceSpec, rules: priceRules, rows: priceRows as unknown as EntityDef['rows'] },
  "pricechg": { meta: pricechgMeta, spec: pricechgSpec, rules: pricechgRules, rows: pricechgRows as unknown as EntityDef['rows'] },
  "credit": { meta: creditMeta, spec: creditSpec, rules: creditRules, rows: creditRows as unknown as EntityDef['rows'] },
  "sa": { meta: saMeta, spec: saSpec, rules: saRules, rows: saRows as unknown as EntityDef['rows'] },
  "sched": { meta: schedMeta, spec: schedSpec, rules: schedRules, rows: schedRows as unknown as EntityDef['rows'] },
  "schupl": { meta: schuplMeta, spec: schuplSpec, rules: schuplRules, rows: schuplRows as unknown as EntityDef['rows'] },
  "consig": { meta: consigMeta, spec: consigSpec, rules: consigRules, rows: consigRows as unknown as EntityDef['rows'] },
  "so": { meta: soMeta, spec: soSpec, rules: soRules, rows: soRows as unknown as EntityDef['rows'] },
  "scheme": { meta: schemeMeta, spec: schemeSpec, rules: schemeRules, rows: schemeRows as unknown as EntityDef['rows'] },
  "dlv": { meta: dlvMeta, spec: dlvSpec, rules: dlvRules, rows: dlvRows as unknown as EntityDef['rows'] },
  "asn": { meta: asnMeta, spec: asnSpec, rules: asnRules, rows: asnRows as unknown as EntityDef['rows'] },
  "inv": { meta: invMeta, spec: invSpec, rules: invRules, rows: invRows as unknown as EntityDef['rows'] },
  "ewb": { meta: ewbMeta, spec: ewbSpec, rules: ewbRules, rows: ewbRows as unknown as EntityDef['rows'] },
  "retord": { meta: retordMeta, spec: retordSpec, rules: retordRules, rows: retordRows as unknown as EntityDef['rows'] },
  "warranty": { meta: warrantyMeta, spec: warrantySpec, rules: warrantyRules, rows: warrantyRows as unknown as EntityDef['rows'] },
  "scrapsale": { meta: scrapsaleMeta, spec: scrapsaleSpec, rules: scrapsaleRules, rows: scrapsaleRows as unknown as EntityDef['rows'] },
  "toolbill": { meta: toolbillMeta, spec: toolbillSpec, rules: toolbillRules, rows: toolbillRows as unknown as EntityDef['rows'] },
  "jwincome": { meta: jwincomeMeta, spec: jwincomeSpec, rules: jwincomeRules, rows: jwincomeRows as unknown as EntityDef['rows'] },
  "batch": { meta: batchMeta, spec: batchSpec, rules: batchRules, rows: batchRows as unknown as EntityDef['rows'] },
  "pir": { meta: pirMeta, spec: pirSpec, rules: pirRules, rows: pirRows as unknown as EntityDef['rows'] },
  "srclist": { meta: srclistMeta, spec: srclistSpec, rules: srclistRules, rows: srclistRows as unknown as EntityDef['rows'] },
  "asl": { meta: aslMeta, spec: aslSpec, rules: aslRules, rows: aslRows as unknown as EntityDef['rows'] },
  "pr": { meta: prMeta, spec: prSpec, rules: prRules, rows: prRows as unknown as EntityDef['rows'] },
  "rfq": { meta: rfqMeta, spec: rfqSpec, rules: rfqRules, rows: rfqRows as unknown as EntityDef['rows'] },
  "vsa": { meta: vsaMeta, spec: vsaSpec, rules: vsaRules, rows: vsaRows as unknown as EntityDef['rows'] },
  "po": { meta: poMeta, spec: poSpec, rules: poRules, rows: poRows as unknown as EntityDef['rows'] },
  "grn": { meta: grnMeta, spec: grnSpec, rules: grnRules, rows: grnRows as unknown as EntityDef['rows'] },
  "gate": { meta: gateMeta, spec: gateSpec, rules: gateRules, rows: gateRows as unknown as EntityDef['rows'] },
  "wb": { meta: wbMeta, spec: wbSpec, rules: wbRules, rows: wbRows as unknown as EntityDef['rows'] },
  "stock": { meta: stockMeta, spec: stockSpec, rules: stockRules, rows: stockRows as unknown as EntityDef['rows'] },
  "mvt": { meta: mvtMeta, spec: mvtSpec, rules: mvtRules, rows: mvtRows as unknown as EntityDef['rows'] },
  "resv": { meta: resvMeta, spec: resvSpec, rules: resvRules, rows: resvRows as unknown as EntityDef['rows'] },
  "pi": { meta: piMeta, spec: piSpec, rules: piRules, rows: piRows as unknown as EntityDef['rows'] },
  "scrapstk": { meta: scrapstkMeta, spec: scrapstkSpec, rules: scrapstkRules, rows: scrapstkRows as unknown as EntityDef['rows'] },
  "consvend": { meta: consvendMeta, spec: consvendSpec, rules: consvendRules, rows: consvendRows as unknown as EntityDef['rows'] },
  "csm": { meta: csmMeta, spec: csmSpec, rules: csmRules, rows: csmRows as unknown as EntityDef['rows'] },
  "vrating": { meta: vratingMeta, spec: vratingSpec, rules: vratingRules, rows: vratingRows as unknown as EntityDef['rows'] },
  "jwpo": { meta: jwpoMeta, spec: jwpoSpec, rules: jwpoRules, rows: jwpoRows as unknown as EntityDef['rows'] },
  "jwc": { meta: jwcMeta, spec: jwcSpec, rules: jwcRules, rows: jwcRows as unknown as EntityDef['rows'] },
  "importpo": { meta: importpoMeta, spec: importpoSpec, rules: importpoRules, rows: importpoRows as unknown as EntityDef['rows'] },
  "retvend": { meta: retvendMeta, spec: retvendSpec, rules: retvendRules, rows: retvendRows as unknown as EntityDef['rows'] },
  "wc": { meta: wcMeta, spec: wcSpec, rules: wcRules, rows: wcRows as unknown as EntityDef['rows'] },
  "bom": { meta: bomMeta, spec: bomSpec, rules: bomRules, rows: bomRows as unknown as EntityDef['rows'] },
  "routing": { meta: routingMeta, spec: routingSpec, rules: routingRules, rows: routingRows as unknown as EntityDef['rows'] },
  "pver": { meta: pverMeta, spec: pverSpec, rules: pverRules, rows: pverRows as unknown as EntityDef['rows'] },
  "mrpset": { meta: mrpsetMeta, spec: mrpsetSpec, rules: mrpsetRules, rows: mrpsetRows as unknown as EntityDef['rows'] },
  "pir2": { meta: pir2Meta, spec: pir2Spec, rules: pir2Rules, rows: pir2Rows as unknown as EntityDef['rows'] },
  "sop": { meta: sopMeta, spec: sopSpec, rules: sopRules, rows: sopRows as unknown as EntityDef['rows'] },
  "plnord": { meta: plnordMeta, spec: plnordSpec, rules: plnordRules, rows: plnordRows as unknown as EntityDef['rows'] },
  "prodplan": { meta: prodplanMeta, spec: prodplanSpec, rules: prodplanRules, rows: prodplanRows as unknown as EntityDef['rows'] },
  "kanban": { meta: kanbanMeta, spec: kanbanSpec, rules: kanbanRules, rows: kanbanRows as unknown as EntityDef['rows'] },
  "prd": { meta: prdMeta, spec: prdSpec, rules: prdRules, rows: prdRows as unknown as EntityDef['rows'] },
  "conf": { meta: confMeta, spec: confSpec, rules: confRules, rows: confRows as unknown as EntityDef['rows'] },
  "rework": { meta: reworkMeta, spec: reworkSpec, rules: reworkRules, rows: reworkRows as unknown as EntityDef['rows'] },
  "scraprep": { meta: scraprepMeta, spec: scraprepSpec, rules: scraprepRules, rows: scraprepRows as unknown as EntityDef['rows'] },
  "die": { meta: dieMeta, spec: dieSpec, rules: dieRules, rows: dieRows as unknown as EntityDef['rows'] },
  "downtime": { meta: downtimeMeta, spec: downtimeSpec, rules: downtimeRules, rows: downtimeRows as unknown as EntityDef['rows'] },
  "oee": { meta: oeeMeta, spec: oeeSpec, rules: oeeRules, rows: oeeRows as unknown as EntityDef['rows'] },
  "mic": { meta: micMeta, spec: micSpec, rules: micRules, rows: micRows as unknown as EntityDef['rows'] },
  "iplan": { meta: iplanMeta, spec: iplanSpec, rules: iplanRules, rows: iplanRows as unknown as EntityDef['rows'] },
  "sampling": { meta: samplingMeta, spec: samplingSpec, rules: samplingRules, rows: samplingRows as unknown as EntityDef['rows'] },
  "defcode": { meta: defcodeMeta, spec: defcodeSpec, rules: defcodeRules, rows: defcodeRows as unknown as EntityDef['rows'] },
  "lot": { meta: lotMeta, spec: lotSpec, rules: lotRules, rows: lotRows as unknown as EntityDef['rows'] },
  "qnotif": { meta: qnotifMeta, spec: qnotifSpec, rules: qnotifRules, rows: qnotifRows as unknown as EntityDef['rows'] },
  "8d": { meta: eightDMeta, spec: eightDSpec, rules: eightDRules, rows: eightDRows as unknown as EntityDef['rows'] },
  "apqp": { meta: apqpMeta, spec: apqpSpec, rules: apqpRules, rows: apqpRows as unknown as EntityDef['rows'] },
  "ppap": { meta: ppapMeta, spec: ppapSpec, rules: ppapRules, rows: ppapRows as unknown as EntityDef['rows'] },
  "fai": { meta: faiMeta, spec: faiSpec, rules: faiRules, rows: faiRows as unknown as EntityDef['rows'] },
  "firstoff": { meta: firstoffMeta, spec: firstoffSpec, rules: firstoffRules, rows: firstoffRows as unknown as EntityDef['rows'] },
  "spc": { meta: spcMeta, spec: spcSpec, rules: spcRules, rows: spcRows as unknown as EntityDef['rows'] },
  "lpa": { meta: lpaMeta, spec: lpaSpec, rules: lpaRules, rows: lpaRows as unknown as EntityDef['rows'] },
  "pdi": { meta: pdiMeta, spec: pdiSpec, rules: pdiRules, rows: pdiRows as unknown as EntityDef['rows'] },
  "coc": { meta: cocMeta, spec: cocSpec, rules: cocRules, rows: cocRows as unknown as EntityDef['rows'] },
  "contain": { meta: containMeta, spec: containSpec, rules: containRules, rows: containRows as unknown as EntityDef['rows'] },
  "gauge": { meta: gaugeMeta, spec: gaugeSpec, rules: gaugeRules, rows: gaugeRows as unknown as EntityDef['rows'] },
  "calres": { meta: calresMeta, spec: calresSpec, rules: calresRules, rows: calresRows as unknown as EntityDef['rows'] },
  "floc": { meta: flocMeta, spec: flocSpec, rules: flocRules, rows: flocRows as unknown as EntityDef['rows'] },
  "eq": { meta: eqMeta, spec: eqSpec, rules: eqRules, rows: eqRows as unknown as EntityDef['rows'] },
  "eqbom": { meta: eqbomMeta, spec: eqbomSpec, rules: eqbomRules, rows: eqbomRows as unknown as EntityDef['rows'] },
  "mplan": { meta: mplanMeta, spec: mplanSpec, rules: mplanRules, rows: mplanRows as unknown as EntityDef['rows'] },
  "mpoint": { meta: mpointMeta, spec: mpointSpec, rules: mpointRules, rows: mpointRows as unknown as EntityDef['rows'] },
  "notif": { meta: notifMeta, spec: notifSpec, rules: notifRules, rows: notifRows as unknown as EntityDef['rows'] },
  "mo": { meta: moMeta, spec: moSpec, rules: moRules, rows: moRows as unknown as EntityDef['rows'] },
  "tpm": { meta: tpmMeta, spec: tpmSpec, rules: tpmRules, rows: tpmRows as unknown as EntityDef['rows'] },
  "amc": { meta: amcMeta, spec: amcSpec, rules: amcRules, rows: amcRows as unknown as EntityDef['rows'] },
  "extrep": { meta: extrepMeta, spec: extrepSpec, rules: extrepRules, rows: extrepRows as unknown as EntityDef['rows'] },
  "cc": { meta: ccMeta, spec: ccSpec, rules: ccRules, rows: ccRows as unknown as EntityDef['rows'] },
  "pc": { meta: pcMeta, spec: pcSpec, rules: pcRules, rows: pcRows as unknown as EntityDef['rows'] },
  "acttype": { meta: acttypeMeta, spec: acttypeSpec, rules: acttypeRules, rows: acttypeRows as unknown as EntityDef['rows'] },
  "ccbudget": { meta: ccbudgetMeta, spec: ccbudgetSpec, rules: ccbudgetRules, rows: ccbudgetRows as unknown as EntityDef['rows'] },
  "alloc": { meta: allocMeta, spec: allocSpec, rules: allocRules, rows: allocRows as unknown as EntityDef['rows'] },
  "stdcost": { meta: stdcostMeta, spec: stdcostSpec, rules: stdcostRules, rows: stdcostRows as unknown as EntityDef['rows'] },
  "quotecost": { meta: quotecostMeta, spec: quotecostSpec, rules: quotecostRules, rows: quotecostRows as unknown as EntityDef['rows'] },
  "pcc": { meta: pccMeta, spec: pccSpec, rules: pccRules, rows: pccRows as unknown as EntityDef['rows'] },
  "margin": { meta: marginMeta, spec: marginSpec, rules: marginRules, rows: marginRows as unknown as EntityDef['rows'] },
  "apinv": { meta: apinvMeta, spec: apinvSpec, rules: apinvRules, rows: apinvRows as unknown as EntityDef['rows'] },
  "dn": { meta: dnMeta, spec: dnSpec, rules: dnRules, rows: dnRows as unknown as EntityDef['rows'] },
  "advance": { meta: advanceMeta, spec: advanceSpec, rules: advanceRules, rows: advanceRows as unknown as EntityDef['rows'] },
  "payrun": { meta: payrunMeta, spec: payrunSpec, rules: payrunRules, rows: payrunRows as unknown as EntityDef['rows'] },
  "arinv": { meta: arinvMeta, spec: arinvSpec, rules: arinvRules, rows: arinvRows as unknown as EntityDef['rows'] },
  "oemded": { meta: oemdedMeta, spec: oemdedSpec, rules: oemdedRules, rows: oemdedRows as unknown as EntityDef['rows'] },
  "receipt": { meta: receiptMeta, spec: receiptSpec, rules: receiptRules, rows: receiptRows as unknown as EntityDef['rows'] },
  "treds": { meta: tredsMeta, spec: tredsSpec, rules: tredsRules, rows: tredsRows as unknown as EntityDef['rows'] },
  "jv": { meta: jvMeta, spec: jvSpec, rules: jvRules, rows: jvRows as unknown as EntityDef['rows'] },
  "bankst": { meta: bankstMeta, spec: bankstSpec, rules: bankstRules, rows: bankstRows as unknown as EntityDef['rows'] },
  "gstr1": { meta: gstr1Meta, spec: gstr1Spec, rules: gstr1Rules, rows: gstr1Rows as unknown as EntityDef['rows'] },
  "gstr2b": { meta: gstr2bMeta, spec: gstr2bSpec, rules: gstr2bRules, rows: gstr2bRows as unknown as EntityDef['rows'] },
  "itc04": { meta: itc04Meta, spec: itc04Spec, rules: itc04Rules, rows: itc04Rows as unknown as EntityDef['rows'] },
  "tds": { meta: tdsMeta, spec: tdsSpec, rules: tdsRules, rows: tdsRows as unknown as EntityDef['rows'] },
  "26as": { meta: tds26asMeta, spec: tds26asSpec, rules: tds26asRules, rows: tds26asRows as unknown as EntityDef['rows'] },
  "close": { meta: closeMeta, spec: closeSpec, rules: closeRules, rows: closeRows as unknown as EntityDef['rows'] },
  "loan": { meta: loanMeta, spec: loanSpec, rules: loanRules, rows: loanRows as unknown as EntityDef['rows'] },
  "proj": { meta: projMeta, spec: projSpec, rules: projRules, rows: projRows as unknown as EntityDef['rows'] },
  "wbs": { meta: wbsMeta, spec: wbsSpec, rules: wbsRules, rows: wbsRows as unknown as EntityDef['rows'] },
  "budsup": { meta: budsupMeta, spec: budsupSpec, rules: budsupRules, rows: budsupRows as unknown as EntityDef['rows'] },
  "tooltrial": { meta: tooltrialMeta, spec: tooltrialSpec, rules: tooltrialRules, rows: tooltrialRows as unknown as EntityDef['rows'] },
  "contact": { meta: contactMeta, spec: contactSpec, rules: contactRules, rows: contactRows as unknown as EntityDef['rows'] },
  "visit": { meta: visitMeta, spec: visitSpec, rules: visitRules, rows: visitRows as unknown as EntityDef['rows'] },
  "rfqin": { meta: rfqinMeta, spec: rfqinSpec, rules: rfqinRules, rows: rfqinRows as unknown as EntityDef['rows'] },
  "oppty": { meta: opptyMeta, spec: opptySpec, rules: opptyRules, rows: opptyRows as unknown as EntityDef['rows'] },
  "oemrating": { meta: oemratingMeta, spec: oemratingSpec, rules: oemratingRules, rows: oemratingRows as unknown as EntityDef['rows'] },
  "distlead": { meta: distleadMeta, spec: distleadSpec, rules: distleadRules, rows: distleadRows as unknown as EntityDef['rows'] },
  "claims": { meta: claimsMeta, spec: claimsSpec, rules: claimsRules, rows: claimsRows as unknown as EntityDef['rows'] },
  "intf": { meta: intfMeta, spec: intfSpec, rules: intfRules, rows: intfRows as unknown as EntityDef['rows'] },
  "upload": { meta: uploadMeta, spec: uploadSpec, rules: uploadRules, rows: uploadRows as unknown as EntityDef['rows'] },
  "alerts": { meta: alertsMeta, spec: alertsSpec, rules: alertsRules, rows: alertsRows as unknown as EntityDef['rows'] },
  "auditlog": { meta: auditlogMeta, spec: auditlogSpec, rules: auditlogRules, rows: auditlogRows as unknown as EntityDef['rows'] },
  "parked": { meta: parkedMeta, spec: parkedSpec, rules: parkedRules, rows: parkedRows as unknown as EntityDef['rows'] },
  "recurr": { meta: recurrMeta, spec: recurrSpec, rules: recurrRules, rows: recurrRows as unknown as EntityDef['rows'] },
  "cashj": { meta: cashjMeta, spec: cashjSpec, rules: cashjRules, rows: cashjRows as unknown as EntityDef['rows'] },
  "clabour": { meta: clabourMeta, spec: clabourSpec, rules: clabourRules, rows: clabourRows as unknown as EntityDef['rows'] },
  "msme": { meta: msmeMeta, spec: msmeSpec, rules: msmeRules, rows: msmeRows as unknown as EntityDef['rows'] },
  "auc": { meta: aucMeta, spec: aucSpec, rules: aucRules, rows: aucRows as unknown as EntityDef['rows'] },
  "deprun": { meta: deprunMeta, spec: deprunSpec, rules: deprunRules, rows: deprunRows as unknown as EntityDef['rows'] },
  "assettr": { meta: assettrMeta, spec: assettrSpec, rules: assettrRules, rows: assettrRows as unknown as EntityDef['rows'] },
  "einv": { meta: einvMeta, spec: einvSpec, rules: einvRules, rows: einvRows as unknown as EntityDef['rows'] },
  "rcm": { meta: rcmMeta, spec: rcmSpec, rules: rcmRules, rows: rcmRows as unknown as EntityDef['rows'] },
  "export": { meta: exportMeta, spec: exportSpec, rules: exportRules, rows: exportRows as unknown as EntityDef['rows'] },
  "fxreval": { meta: fxrevalMeta, spec: fxrevalSpec, rules: fxrevalRules, rows: fxrevalRows as unknown as EntityDef['rows'] },
  "reminder": { meta: reminderMeta, spec: reminderSpec, rules: reminderRules, rows: reminderRows as unknown as EntityDef['rows'] },
  "fs": { meta: fsMeta, spec: fsSpec, rules: fsRules, rows: fsRows as unknown as EntityDef['rows'] },
  "15ca": { meta: form15caMeta, spec: form15caSpec, rules: form15caRules, rows: form15caRows as unknown as EntityDef['rows'] },
  "wip": { meta: wipMeta, spec: wipSpec, rules: wipRules, rows: wipRows as unknown as EntityDef['rows'] },
  "ml": { meta: mlMeta, spec: mlSpec, rules: mlRules, rows: mlRows as unknown as EntityDef['rows'] },
  "cpp": { meta: cppMeta, spec: cppSpec, rules: cppRules, rows: cppRows as unknown as EntityDef['rows'] },
  "transfer": { meta: transferMeta, spec: transferSpec, rules: transferRules, rows: transferRows as unknown as EntityDef['rows'] },
  "aging": { meta: agingMeta, spec: agingSpec, rules: agingRules, rows: agingRows as unknown as EntityDef['rows'] },
  "shelf": { meta: shelfMeta, spec: shelfSpec, rules: shelfRules, rows: shelfRows as unknown as EntityDef['rows'] },
  "pochg": { meta: pochgMeta, spec: pochgSpec, rules: pochgRules, rows: pochgRows as unknown as EntityDef['rows'] },
  "jwscrap": { meta: jwscrapMeta, spec: jwscrapSpec, rules: jwscrapRules, rows: jwscrapRows as unknown as EntityDef['rows'] },
  "sesheet": { meta: sesheetMeta, spec: sesheetSpec, rules: sesheetRules, rows: sesheetRows as unknown as EntityDef['rows'] },
  "capexpo": { meta: capexpoMeta, spec: capexpoSpec, rules: capexpoRules, rows: capexpoRows as unknown as EntityDef['rows'] },
  "label": { meta: labelMeta, spec: labelSpec, rules: labelRules, rows: labelRows as unknown as EntityDef['rows'] },
  "suppinv": { meta: suppinvMeta, spec: suppinvSpec, rules: suppinvRules, rows: suppinvRows as unknown as EntityDef['rows'] },
  "shipbill": { meta: shipbillMeta, spec: shipbillSpec, rules: shipbillRules, rows: shipbillRows as unknown as EntityDef['rows'] },
  "salesreg": { meta: salesregMeta, spec: salesregSpec, rules: salesregRules, rows: salesregRows as unknown as EntityDef['rows'] },
  "backlog": { meta: backlogMeta, spec: backlogSpec, rules: backlogRules, rows: backlogRows as unknown as EntityDef['rows'] },
  "diechg": { meta: diechgMeta, spec: diechgSpec, rules: diechgRules, rows: diechgRows as unknown as EntityDef['rows'] },
  "handover": { meta: handoverMeta, spec: handoverSpec, rules: handoverRules, rows: handoverRows as unknown as EntityDef['rows'] },
  "trace": { meta: traceMeta, spec: traceSpec, rules: traceRules, rows: traceRows as unknown as EntityDef['rows'] },
  "millcert": { meta: millcertMeta, spec: millcertSpec, rules: millcertRules, rows: millcertRows as unknown as EntityDef['rows'] },
  "suppcomp": { meta: suppcompMeta, spec: suppcompSpec, rules: suppcompRules, rows: suppcompRows as unknown as EntityDef['rows'] },
  "deviation": { meta: deviationMeta, spec: deviationSpec, rules: deviationRules, rows: deviationRows as unknown as EntityDef['rows'] },
  "pfmea": { meta: pfmeaMeta, spec: pfmeaSpec, rules: pfmeaRules, rows: pfmeaRows as unknown as EntityDef['rows'] },
  "cplan": { meta: cplanMeta, spec: cplanSpec, rules: cplanRules, rows: cplanRows as unknown as EntityDef['rows'] },
  "ppm": { meta: ppmMeta, spec: ppmSpec, rules: ppmRules, rows: ppmRows as unknown as EntityDef['rows'] },
  "copq": { meta: copqMeta, spec: copqSpec, rules: copqRules, rows: copqRows as unknown as EntityDef['rows'] },
  "diehist": { meta: diehistMeta, spec: diehistSpec, rules: diehistRules, rows: diehistRows as unknown as EntityDef['rows'] },
  "spares": { meta: sparesMeta, spec: sparesSpec, rules: sparesRules, rows: sparesRows as unknown as EntityDef['rows'] },
  "pmcomp": { meta: pmcompMeta, spec: pmcompSpec, rules: pmcompRules, rows: pmcompRows as unknown as EntityDef['rows'] },
  "mttr": { meta: mttrMeta, spec: mttrSpec, rules: mttrRules, rows: mttrRows as unknown as EntityDef['rows'] },
  "projpo": { meta: projpoMeta, spec: projpoSpec, rules: projpoRules, rows: projpoRows as unknown as EntityDef['rows'] },
  "projmil": { meta: projmilMeta, spec: projmilSpec, rules: projmilRules, rows: projmilRows as unknown as EntityDef['rows'] },
  "feas": { meta: feasMeta, spec: feasSpec, rules: feasRules, rows: feasRows as unknown as EntityDef['rows'] },
  "lossrsn": { meta: lossrsnMeta, spec: lossrsnSpec, rules: lossrsnRules, rows: lossrsnRows as unknown as EntityDef['rows'] },
  "complaint": { meta: complaintMeta, spec: complaintSpec, rules: complaintRules, rows: complaintRows as unknown as EntityDef['rows'] },
}

export const ENTITY_ORDER: string[] = ["adm_co","plant","sloc","users","roles","numrange","apmatrix","period","gl","bank","taxcode","tdscode","asset","cot","cust","vend","mat","cmir","packinst","price","pricechg","credit","sa","sched","schupl","consig","so","scheme","dlv","asn","inv","ewb","retord","warranty","scrapsale","toolbill","jwincome","batch","pir","srclist","asl","pr","rfq","vsa","po","grn","gate","wb","stock","mvt","resv","pi","scrapstk","consvend","csm","vrating","jwpo","jwc","importpo","retvend","wc","bom","routing","pver","mrpset","pir2","sop","plnord","prodplan","kanban","prd","conf","rework","scraprep","die","downtime","oee","mic","iplan","sampling","defcode","lot","qnotif","8d","apqp","ppap","fai","firstoff","spc","lpa","pdi","coc","contain","gauge","calres","floc","eq","eqbom","mplan","mpoint","notif","mo","tpm","amc","extrep","cc","pc","acttype","ccbudget","alloc","stdcost","quotecost","pcc","margin","apinv","dn","advance","payrun","arinv","oemded","receipt","treds","jv","bankst","gstr1","gstr2b","itc04","tds","26as","close","loan","proj","wbs","budsup","tooltrial","contact","visit","rfqin","oppty","oemrating","distlead","claims","intf","upload","alerts","auditlog","parked","recurr","cashj","clabour","msme","auc","deprun","assettr","einv","rcm","export","fxreval","reminder","fs","15ca","wip","ml","cpp","transfer","aging","shelf","pochg","jwscrap","sesheet","capexpo","label","suppinv","shipbill","salesreg","backlog","diechg","handover","trace","millcert","suppcomp","deviation","pfmea","cplan","ppm","copq","diehist","spares","pmcomp","mttr","projpo","projmil","feas","lossrsn","complaint"]
