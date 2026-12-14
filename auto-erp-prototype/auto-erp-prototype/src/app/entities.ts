import { entity as entity_adm_co } from "../data/adm_co"
import { entity as entity_plant } from "../data/plant"
import { entity as entity_sloc } from "../data/sloc"
import { entity as entity_users } from "../data/users"
import { entity as entity_roles } from "../data/roles"
import { entity as entity_numrange } from "../data/numrange"
import { entity as entity_apmatrix } from "../data/apmatrix"
import { entity as entity_period } from "../data/period"
import { entity as entity_gl } from "../data/gl"
import { entity as entity_bank } from "../data/bank"
import { entity as entity_taxcode } from "../data/taxcode"
import { entity as entity_tdscode } from "../data/tdscode"
import { entity as entity_asset } from "../data/asset"
import { entity as entity_cot } from "../data/cot"
import { entity as entity_cust } from "../data/cust"
import { entity as entity_vend } from "../data/vend"
import { entity as entity_mat } from "../data/mat"
import { entity as entity_cmir } from "../data/cmir"
import { entity as entity_packinst } from "../data/packinst"
import { entity as entity_price } from "../data/price"
import { entity as entity_pricechg } from "../data/pricechg"
import { entity as entity_credit } from "../data/credit"
import { entity as entity_sa } from "../data/sa"
import { entity as entity_sched } from "../data/sched"
import { entity as entity_schupl } from "../data/schupl"
import { entity as entity_consig } from "../data/consig"
import { entity as entity_so } from "../data/so"
import { entity as entity_scheme } from "../data/scheme"
import { entity as entity_dlv } from "../data/dlv"
import { entity as entity_asn } from "../data/asn"
import { entity as entity_inv } from "../data/inv"
import { entity as entity_ewb } from "../data/ewb"
import { entity as entity_retord } from "../data/retord"
import { entity as entity_warranty } from "../data/warranty"
import { entity as entity_scrapsale } from "../data/scrapsale"
import { entity as entity_toolbill } from "../data/toolbill"
import { entity as entity_jwincome } from "../data/jwincome"
import { entity as entity_batch } from "../data/batch"
import { entity as entity_pir } from "../data/pir"
import { entity as entity_srclist } from "../data/srclist"
import { entity as entity_asl } from "../data/asl"
import { entity as entity_pr } from "../data/pr"
import { entity as entity_rfq } from "../data/rfq"
import { entity as entity_vsa } from "../data/vsa"
import { entity as entity_po } from "../data/po"
import { entity as entity_grn } from "../data/grn"
import { entity as entity_gate } from "../data/gate"
import { entity as entity_wb } from "../data/wb"
import { entity as entity_stock } from "../data/stock"
import { entity as entity_mvt } from "../data/mvt"
import { entity as entity_resv } from "../data/resv"
import { entity as entity_pi } from "../data/pi"
import { entity as entity_scrapstk } from "../data/scrapstk"
import { entity as entity_consvend } from "../data/consvend"
import { entity as entity_csm } from "../data/csm"
import { entity as entity_vrating } from "../data/vrating"
import { entity as entity_jwpo } from "../data/jwpo"
import { entity as entity_jwc } from "../data/jwc"
import { entity as entity_importpo } from "../data/importpo"
import { entity as entity_retvend } from "../data/retvend"
import { entity as entity_wc } from "../data/wc"
import { entity as entity_bom } from "../data/bom"
import { entity as entity_routing } from "../data/routing"
import { entity as entity_pver } from "../data/pver"
import { entity as entity_mrpset } from "../data/mrpset"
import { entity as entity_pir2 } from "../data/pir2"
import { entity as entity_sop } from "../data/sop"
import { entity as entity_plnord } from "../data/plnord"
import { entity as entity_prodplan } from "../data/prodplan"
import { entity as entity_kanban } from "../data/kanban"
import { entity as entity_prd } from "../data/prd"
import { entity as entity_conf } from "../data/conf"
import { entity as entity_rework } from "../data/rework"
import { entity as entity_scraprep } from "../data/scraprep"
import { entity as entity_die } from "../data/die"
import { entity as entity_downtime } from "../data/downtime"
import { entity as entity_oee } from "../data/oee"
import { entity as entity_mic } from "../data/mic"
import { entity as entity_iplan } from "../data/iplan"
import { entity as entity_sampling } from "../data/sampling"
import { entity as entity_defcode } from "../data/defcode"
import { entity as entity_lot } from "../data/lot"
import { entity as entity_qnotif } from "../data/qnotif"
import { entity as entity_8d } from "../data/8d"
import { entity as entity_apqp } from "../data/apqp"
import { entity as entity_ppap } from "../data/ppap"
import { entity as entity_fai } from "../data/fai"
import { entity as entity_firstoff } from "../data/firstoff"
import { entity as entity_spc } from "../data/spc"
import { entity as entity_lpa } from "../data/lpa"
import { entity as entity_pdi } from "../data/pdi"
import { entity as entity_coc } from "../data/coc"
import { entity as entity_contain } from "../data/contain"
import { entity as entity_gauge } from "../data/gauge"
import { entity as entity_calres } from "../data/calres"
import { entity as entity_floc } from "../data/floc"
import { entity as entity_eq } from "../data/eq"
import { entity as entity_eqbom } from "../data/eqbom"
import { entity as entity_mplan } from "../data/mplan"
import { entity as entity_mpoint } from "../data/mpoint"
import { entity as entity_notif } from "../data/notif"
import { entity as entity_mo } from "../data/mo"
import { entity as entity_tpm } from "../data/tpm"
import { entity as entity_amc } from "../data/amc"
import { entity as entity_extrep } from "../data/extrep"
import { entity as entity_cc } from "../data/cc"
import { entity as entity_pc } from "../data/pc"
import { entity as entity_acttype } from "../data/acttype"
import { entity as entity_ccbudget } from "../data/ccbudget"
import { entity as entity_alloc } from "../data/alloc"
import { entity as entity_stdcost } from "../data/stdcost"
import { entity as entity_quotecost } from "../data/quotecost"
import { entity as entity_pcc } from "../data/pcc"
import { entity as entity_margin } from "../data/margin"
import { entity as entity_apinv } from "../data/apinv"
import { entity as entity_dn } from "../data/dn"
import { entity as entity_advance } from "../data/advance"
import { entity as entity_payrun } from "../data/payrun"
import { entity as entity_arinv } from "../data/arinv"
import { entity as entity_oemded } from "../data/oemded"
import { entity as entity_receipt } from "../data/receipt"
import { entity as entity_treds } from "../data/treds"
import { entity as entity_jv } from "../data/jv"
import { entity as entity_bankst } from "../data/bankst"
import { entity as entity_gstr1 } from "../data/gstr1"
import { entity as entity_gstr2b } from "../data/gstr2b"
import { entity as entity_itc04 } from "../data/itc04"
import { entity as entity_tds } from "../data/tds"
import { entity as entity_26as } from "../data/26as"
import { entity as entity_close } from "../data/close"
import { entity as entity_loan } from "../data/loan"
import { entity as entity_proj } from "../data/proj"
import { entity as entity_wbs } from "../data/wbs"
import { entity as entity_budsup } from "../data/budsup"
import { entity as entity_tooltrial } from "../data/tooltrial"
import { entity as entity_contact } from "../data/contact"
import { entity as entity_visit } from "../data/visit"
import { entity as entity_rfqin } from "../data/rfqin"
import { entity as entity_oppty } from "../data/oppty"
import { entity as entity_oemrating } from "../data/oemrating"
import { entity as entity_distlead } from "../data/distlead"
import { entity as entity_claims } from "../data/claims"
import { entity as entity_intf } from "../data/intf"
import { entity as entity_upload } from "../data/upload"
import { entity as entity_alerts } from "../data/alerts"
import { entity as entity_auditlog } from "../data/auditlog"
import { entity as entity_parked } from "../data/parked"
import { entity as entity_recurr } from "../data/recurr"
import { entity as entity_cashj } from "../data/cashj"
import { entity as entity_clabour } from "../data/clabour"
import { entity as entity_msme } from "../data/msme"
import { entity as entity_auc } from "../data/auc"
import { entity as entity_deprun } from "../data/deprun"
import { entity as entity_assettr } from "../data/assettr"
import { entity as entity_einv } from "../data/einv"
import { entity as entity_rcm } from "../data/rcm"
import { entity as entity_export } from "../data/export"
import { entity as entity_fxreval } from "../data/fxreval"
import { entity as entity_reminder } from "../data/reminder"
import { entity as entity_fs } from "../data/fs"
import { entity as entity_15ca } from "../data/15ca"
import { entity as entity_wip } from "../data/wip"
import { entity as entity_ml } from "../data/ml"
import { entity as entity_cpp } from "../data/cpp"
import { entity as entity_transfer } from "../data/transfer"
import { entity as entity_aging } from "../data/aging"
import { entity as entity_shelf } from "../data/shelf"
import { entity as entity_pochg } from "../data/pochg"
import { entity as entity_jwscrap } from "../data/jwscrap"
import { entity as entity_sesheet } from "../data/sesheet"
import { entity as entity_capexpo } from "../data/capexpo"
import { entity as entity_label } from "../data/label"
import { entity as entity_suppinv } from "../data/suppinv"
import { entity as entity_shipbill } from "../data/shipbill"
import { entity as entity_salesreg } from "../data/salesreg"
import { entity as entity_backlog } from "../data/backlog"
import { entity as entity_diechg } from "../data/diechg"
import { entity as entity_handover } from "../data/handover"
import { entity as entity_trace } from "../data/trace"
import { entity as entity_millcert } from "../data/millcert"
import { entity as entity_suppcomp } from "../data/suppcomp"
import { entity as entity_deviation } from "../data/deviation"
import { entity as entity_pfmea } from "../data/pfmea"
import { entity as entity_cplan } from "../data/cplan"
import { entity as entity_ppm } from "../data/ppm"
import { entity as entity_copq } from "../data/copq"
import { entity as entity_diehist } from "../data/diehist"
import { entity as entity_spares } from "../data/spares"
import { entity as entity_pmcomp } from "../data/pmcomp"
import { entity as entity_mttr } from "../data/mttr"
import { entity as entity_projpo } from "../data/projpo"
import { entity as entity_projmil } from "../data/projmil"
import { entity as entity_feas } from "../data/feas"
import { entity as entity_lossrsn } from "../data/lossrsn"
import { entity as entity_complaint } from "../data/complaint"
export const entities = [
  entity_adm_co,
  entity_plant,
  entity_sloc,
  entity_users,
  entity_roles,
  entity_numrange,
  entity_apmatrix,
  entity_period,
  entity_gl,
  entity_bank,
  entity_taxcode,
  entity_tdscode,
  entity_asset,
  entity_cot,
  entity_cust,
  entity_vend,
  entity_mat,
  entity_cmir,
  entity_packinst,
  entity_price,
  entity_pricechg,
  entity_credit,
  entity_sa,
  entity_sched,
  entity_schupl,
  entity_consig,
  entity_so,
  entity_scheme,
  entity_dlv,
  entity_asn,
  entity_inv,
  entity_ewb,
  entity_retord,
  entity_warranty,
  entity_scrapsale,
  entity_toolbill,
  entity_jwincome,
  entity_batch,
  entity_pir,
  entity_srclist,
  entity_asl,
  entity_pr,
  entity_rfq,
  entity_vsa,
  entity_po,
  entity_grn,
  entity_gate,
  entity_wb,
  entity_stock,
  entity_mvt,
  entity_resv,
  entity_pi,
  entity_scrapstk,
  entity_consvend,
  entity_csm,
  entity_vrating,
  entity_jwpo,
  entity_jwc,
  entity_importpo,
  entity_retvend,
  entity_wc,
  entity_bom,
  entity_routing,
  entity_pver,
  entity_mrpset,
  entity_pir2,
  entity_sop,
  entity_plnord,
  entity_prodplan,
  entity_kanban,
  entity_prd,
  entity_conf,
  entity_rework,
  entity_scraprep,
  entity_die,
  entity_downtime,
  entity_oee,
  entity_mic,
  entity_iplan,
  entity_sampling,
  entity_defcode,
  entity_lot,
  entity_qnotif,
  entity_8d,
  entity_apqp,
  entity_ppap,
  entity_fai,
  entity_firstoff,
  entity_spc,
  entity_lpa,
  entity_pdi,
  entity_coc,
  entity_contain,
  entity_gauge,
  entity_calres,
  entity_floc,
  entity_eq,
  entity_eqbom,
  entity_mplan,
  entity_mpoint,
  entity_notif,
  entity_mo,
  entity_tpm,
  entity_amc,
  entity_extrep,
  entity_cc,
  entity_pc,
  entity_acttype,
  entity_ccbudget,
  entity_alloc,
  entity_stdcost,
  entity_quotecost,
  entity_pcc,
  entity_margin,
  entity_apinv,
  entity_dn,
  entity_advance,
  entity_payrun,
  entity_arinv,
  entity_oemded,
  entity_receipt,
  entity_treds,
  entity_jv,
  entity_bankst,
  entity_gstr1,
  entity_gstr2b,
  entity_itc04,
  entity_tds,
  entity_26as,
  entity_close,
  entity_loan,
  entity_proj,
  entity_wbs,
  entity_budsup,
  entity_tooltrial,
  entity_contact,
  entity_visit,
  entity_rfqin,
  entity_oppty,
  entity_oemrating,
  entity_distlead,
  entity_claims,
  entity_intf,
  entity_upload,
  entity_alerts,
  entity_auditlog,
  entity_parked,
  entity_recurr,
  entity_cashj,
  entity_clabour,
  entity_msme,
  entity_auc,
  entity_deprun,
  entity_assettr,
  entity_einv,
  entity_rcm,
  entity_export,
  entity_fxreval,
  entity_reminder,
  entity_fs,
  entity_15ca,
  entity_wip,
  entity_ml,
  entity_cpp,
  entity_transfer,
  entity_aging,
  entity_shelf,
  entity_pochg,
  entity_jwscrap,
  entity_sesheet,
  entity_capexpo,
  entity_label,
  entity_suppinv,
  entity_shipbill,
  entity_salesreg,
  entity_backlog,
  entity_diechg,
  entity_handover,
  entity_trace,
  entity_millcert,
  entity_suppcomp,
  entity_deviation,
  entity_pfmea,
  entity_cplan,
  entity_ppm,
  entity_copq,
  entity_diehist,
  entity_spares,
  entity_pmcomp,
  entity_mttr,
  entity_projpo,
  entity_projmil,
  entity_feas,
  entity_lossrsn,
  entity_complaint
]
export { validateRecord } from "./lib/validation"
