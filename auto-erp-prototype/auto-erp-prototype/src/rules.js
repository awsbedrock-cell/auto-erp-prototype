// ===== hand-written business rules (each traced to a BPML L5 origin) =====
// [id, module, class, title, logic, origin L5, enforced on]
const RCLASS=['numbering','field validation','status flow','completeness / maker-checker','computed / derived','cross-entity effects','ledger / settlement','time-based jobs','access','audit / versioning','referential integrity','idempotency / duplicates'];
const RULES=`R-FI-01|FI|field validation|PAN format and PAN–GSTIN consistency|Characters 3–12 of GSTIN must equal PAN; PAN must match AAAAA9999A. Save is rejected otherwise.|FI01A02-02|Vendors, Customers
R-FI-02|FI|field validation|MSME Udyam number required for MSME vendor|If MSME class is Micro/Small/Medium, Udyam no. is mandatory and vendor is flagged for 45-day tracking.|FI01A02-02|Vendors
R-FI-03|FI|completeness / maker-checker|Bank details change needs second approver|Change of vendor bank account or IFSC blocks payments to that vendor until a different user approves.|FI01A02-03|Vendors, Payment run
R-FI-04|FI|access|Blocked vendor cannot be paid or ordered|Vendor with status Blocked is excluded from payment proposal and PO creation.|FI01A02-03|PO, Payment run
R-FI-05|FI|cross-entity effects|Credit limit check on delivery|Exposure (open AR + open deliveries + this delivery) > credit limit → delivery blocked; release needs CFO.|FI01A03-02|Dispatch cockpit
R-FI-06|FI|field validation|3-way match tolerance|Invoice price vs PO price > ±1% or invoice qty > GR qty → invoice posted with payment block.|FI02A01-01|AP invoices
R-FI-07|FI|field validation|GST tax code vs place of supply|Vendor state = plant state → CGST+SGST code; otherwise IGST. Wrong combination rejected.|FI02A01-02|AP invoices
R-FI-08|FI|status flow|Blocked invoice release|Only Price/Qty/Quality block reasons; release requires Purchase (price/qty) or Quality (quality) confirmation.|FI02A01-03|AP invoices
R-FI-09|FI|computed / derived|TDS 194Q on purchases above ₹50 lakh|0.1% TDS on purchase value above ₹50 lakh per vendor per financial year, when 194Q applies.|FI07B01-01|AP invoices
R-FI-10|FI|computed / derived|TDS 194C on jobwork and freight|1% individual/HUF, 2% others on jobwork and transport bills above threshold.|FI07B01-01|AP invoices
R-FI-11|FI|time-based jobs|MSME 45-day rule (Sec 43B(h))|Micro/Small vendor bills unpaid beyond 45 days of acceptance are disallowed as expense for the year; alert at day 35, block close at day 45.|FI02C02-04|Payment run, MSME tracker
R-FI-12|FI|computed / derived|Payment priority|Payment proposal orders items: MSME due ≤ 7 days → statutory → overdue → due; cash cap applied last.|FI02C02-01|Payment run
R-FI-13|FI|completeness / maker-checker|Maker ≠ checker on payment run|The user who creates the proposal cannot approve it or release the bank file.|FI02C02-02|Payment run
R-FI-14|FI|completeness / maker-checker|Payment run approval by amount|Run > ₹50 lakh needs CFO; ≤ ₹50 lakh Finance Head.|FI02C02-02|Approvals inbox
R-FI-15|FI|idempotency / duplicates|Duplicate vendor invoice|Same vendor + vendor invoice no. + fiscal year → rejected.|FI02A01-01|AP invoices
R-FI-16|FI|ledger / settlement|Debit note on rejection|Incoming rejection at usage decision auto-creates vendor debit note (qty × PO price + GST).|FI02B01-01|Incoming inspection
R-FI-17|FI|ledger / settlement|OEM penalty pass-through|OEM line-stoppage penalty linked to a supplier 8D is recovered by debit note to that supplier.|FI02B01-02|Warranty, Debit notes
R-FI-18|FI|ledger / settlement|Advance adjustment|Tooling advance is adjusted against the toolmaker's invoice before payment; outstanding advance shown on WBS.|FI02C01-01|Advances, Projects
R-FI-19|FI|cross-entity effects|Sales invoice auto-posting|Billing posts Dr Customer / Cr Sales / Cr Output GST; COGS at goods issue.|FI03A01-01|Dispatch cockpit
R-FI-20|FI|ledger / settlement|OEM deduction matching|Payment advice lines matched to invoices; deductions matched to OEM debit notes, returns or PCRs; unmatched → dispute.|FI03B01-03|OEM receipt reconciliation
R-FI-21|FI|completeness / maker-checker|Parked JV approval|JV above ₹10 lakh is parked and posted only after Finance Head approval.|FI04A01-02|Journal vouchers
R-FI-22|FI|time-based jobs|Posting period lock|No posting dated in a closed period; only Finance Head can reopen.|FI08A01-04|All postings
R-FI-23|FI|field validation|E-invoice mandatory|IRN must be generated for every B2B tax invoice (turnover above e-invoice threshold) before printing.|FI07A01-01|Dispatch cockpit
R-FI-24|FI|time-based jobs|E-way bill validity|EWB needed when consignment value > ₹50,000; validity 1 day per 200 km (ODC 20 km); Part-B vehicle mandatory.|FI07A01-01|Dispatch cockpit
R-FI-25|FI|time-based jobs|IRN cancellation window|E-invoice can be cancelled only within 24 hours; after that a credit note is required.|FI07A01-01|E-invoice log
R-FI-26|FI|computed / derived|GSTR-2B matching|ITC claimed only for invoices in 2B; mismatch > ₹100 flagged; 'not in 2B' ITC held as at-risk.|FI07A01-02|GSTR-2B reconciliation
R-FI-27|FI|time-based jobs|Jobwork 1-year rule (ITC-04)|Inputs not returned from jobworker within 1 year (capital goods 3 years) are treated as supply; GST payable.|FI07A01-03|Jobwork register
R-FI-28|FI|computed / derived|TCS on scrap sale|TCS 1% u/s 206C(1) on scrap sale value including GST.|FI03A02-02|Scrap sales
R-FI-29|FI|computed / derived|Depreciation – two books|Companies Act SLM and Income Tax WDV run in parallel areas.|FI06A02-01|Depreciation runs
R-FI-30|FI|time-based jobs|Export realisation in 9 months|Export proceeds must be realised within 9 months of shipment; reminder at 6 months.|FI03C01-04|Export realisation
R-FI-31|FI|ledger / settlement|GR/IR clearing at month end|Open GR/IR older than 60 days reported; provisions booked for GR without invoice.|FI08A01-01|Month-end close
R-FI-32|FI|computed / derived|Interest on delayed payment|Distributor overdue > 30 days charged 18% p.a. on reminder level 3.|FI03D01-04|Dunning
R-CO-01|CO|computed / derived|Standard cost roll-up|Std cost = RM (BOM qty × std price incl. scrap) + Σ(activity qty × planned rate) + overhead %.|CO03A01-01|Standard costs, RFQ costing
R-CO-02|CO|status flow|Costing run mark and release|Cost estimate must be Marked before Release; release only in the first period of the month.|CO03A01-02|Standard costs
R-CO-03|CO|computed / derived|RFQ piece price build-up|Piece price = (gross wt × RM rate − scrap wt × scrap rate) + conversion + overhead + profit + packing + freight + tool amortisation.|CO03A01-03|RFQ costing
R-CO-04|CO|ledger / settlement|Variance settlement|Order variance split into price, quantity, resource-usage, scrap and lot-size; settled to P&L at month end.|CO04A01-04|Order costs
R-CO-05|CO|computed / derived|WIP valuation|Released but not delivered orders at month end valued at actual cost and posted as WIP.|CO04A01-03|WIP
R-MM-01|MM|field validation|Material type controls views|FG/SFG need MRP and costing views; RM needs purchasing and batch; SPR needs plant maintenance view.|MM01A01-01|Material master
R-MM-02|MM|computed / derived|UoM conversion|Coil bought in KG; blank issued in NOS using net weight (1 blank = 0.45 kg).|MM01A01-02|Material master, BOM
R-MM-03|MM|field validation|Batch with heat number mandatory for steel|RM steel GR cannot be posted without heat no. and coil no.; heat no. carried to all child batches.|MM01A01-03|Gate → GRN
R-MM-04|MM|cross-entity effects|Quota split|MRP-generated PRs are split between vendors as per source-list quota.|MM01A02-02|MRP cockpit
R-MM-05|MM|access|No PO without approved supplier|PO for production material to a vendor without Approved PPAP / ASL status is blocked.|MM01A02-03|Purchase orders
R-MM-06|MM|computed / derived|RFQ L1 selection|Lowest landed cost (price + freight + payment-term cost) is marked L1; non-L1 award needs justification.|MM02A01-02|RFQ
R-MM-07|MM|completeness / maker-checker|PO release strategy|< ₹5 L Purchase Head; ₹5 L–₹50 L Plant Head; > ₹50 L CFO.|MM02A02-03|Approvals inbox
R-MM-08|MM|computed / derived|Steel-linked price revision|New price = base price + (new index − base index) × gross weight; back-dated GRs get rate-difference invoices.|MM02A03-01|PO amendments
R-MM-09|MM|completeness / maker-checker|Capex PO needs budget|Capex PO cannot exceed available WBS budget (budget − commitment).|MM03A01-03|Capex POs, Projects
R-MM-10|MM|cross-entity effects|Jobwork challan with components|Subcontract PO components move to vendor stock (541) on challan; consumed (543) on receipt.|MM04A01-02|Jobwork register
R-MM-11|MM|computed / derived|Jobwork reconciliation|Sent = received + scrap allowed + balance; excess process loss beyond allowance is debited.|MM04A01-04|Jobwork register
R-MM-12|MM|computed / derived|Landed cost on import|Landed cost = CIF × FX + BCD + SWS + clearing + freight; IGST is credit, not cost.|MM05A01-01|Import shipments
R-MM-13|MM|field validation|Gate entry before GRN|GRN cannot be posted without an open gate entry for that vehicle.|MM06A01-01|Gate → GRN
R-MM-14|MM|field validation|Weighbridge tolerance|Net weight vs challan weight variance > ±0.5% → GRN on actual weight and auto debit for shortage.|MM06A01-02|Gate → GRN
R-MM-15|MM|status flow|GR to quality stock|GR of inspection-relevant material goes to Quality stock; only usage decision moves it to Unrestricted.|MM06A01-03|Gate → GRN, Incoming inspection
R-MM-16|MM|idempotency / duplicates|One GRN per challan|Same vendor + challan no. cannot be received twice.|MM06A01-03|Gate → GRN
R-MM-17|MM|computed / derived|Over-delivery tolerance|GR qty may exceed PO open qty by max 2% (steel coil), 0% others.|MM06A01-03|Gate → GRN
R-MM-18|MM|cross-entity effects|Backflush at confirmation|Components are issued automatically on operation confirmation = confirmed qty × BOM qty × (1 + scrap %).|MM06B01-02|Production confirmation
R-MM-19|MM|field validation|No negative stock|Issue or backflush that would make unrestricted stock negative is rejected (shortage shown).|MM06B01-02|Production confirmation
R-MM-20|MM|time-based jobs|FIFO and shelf life|Issue proposes oldest batch first; expired batch is blocked from issue.|MM06D01-03|Stock overview
R-MM-21|MM|ledger / settlement|Transfer between plants needs e-way bill|Inter-state stock transfer is a taxable supply (GSTIN to GSTIN) with tax invoice and e-way bill.|MM06B01-03|Stock transfers
R-MM-22|MM|completeness / maker-checker|Physical inventory difference approval|Difference > ₹5,000 needs Plant Head approval before posting.|MM06D01-01|Physical inventory
R-MM-23|MM|computed / derived|Non-moving stock flag|No issue for 180 days → flagged non-moving; 365 days → provision proposal.|MM06E01-01|Stock overview
R-MM-24|MM|computed / derived|Vendor rating|Overall = 40% quality (PPM) + 30% delivery + 20% price + 10% response; grade A ≥ 85, B ≥ 70.|MM06E01-02|Vendor rating
R-SD-01|SD|field validation|CMIR must exist|Delivery / invoice for OEM requires customer part number mapping for that material.|SD01A01-02|Scheduling agreements
R-SD-02|SD|field validation|Packing instruction drives bins|Delivery qty is rounded to full bins as per packing instruction; part-bin needs override.|SD01A01-03|Dispatch cockpit
R-SD-03|SD|time-based jobs|Price validity|Billing takes the price valid on the delivery date; no valid price → billing blocked.|SD01A02-01|Price conditions
R-SD-04|SD|completeness / maker-checker|Price change approval|Any change in PR00 needs approval; decrease > 2% or retro date needs CFO.|SD01A02-03|Price change requests
R-SD-05|SD|completeness / maker-checker|Credit block release|Credit-blocked delivery can be released only by CFO; release logged with reason.|SD01A02-04|Approvals inbox
R-SD-06|SD|computed / derived|Cumulative quantity reconciliation|Open qty = cum. scheduled − cum. dispatched; OEM cum. received differences flagged as in-transit or dispute.|SD02A01-03|Schedule board
R-SD-07|SD|cross-entity effects|Schedule upload diff|New release compared line by line; increase > 20% in firm zone → PPC alert; decrease in firm zone → OEM confirmation.|SD02A01-02|Schedule board
R-SD-08|SD|field validation|Delivery within firm zone|Dispatch against forecast lines needs Sales Head override.|SD02A01-03|Schedule board
R-SD-09|SD|ledger / settlement|Consignment self-billing|OEM consumption report triggers invoice; hub stock reconciled weekly; variance > 0.5% investigated.|SD02A02-03|Consignment
R-SD-10|SD|access|Supply blocked until PPAP|No delivery for a customer part whose PPAP is not Approved or Interim (with validity).|QM03A01-03|Dispatch cockpit
R-SD-11|SD|status flow|Dispatch blocked until PDI|PGI not allowed until the PDI lot of that delivery is Passed.|SD04A01-03|Dispatch cockpit
R-SD-12|SD|completeness / maker-checker|Retro price approval|Back-dated price revision approval required before supplementary invoices are created.|SD05A01-03|Price revision
R-SD-13|SD|cross-entity effects|PGI posts stock and COGS|PGI reduces FG stock (601), posts COGS, updates cum. dispatched, triggers billing.|SD04A01-04|Dispatch cockpit
R-SD-14|SD|cross-entity effects|ASN at gate-out|ASN sent to OEM portal / EDI DESADV within 30 min of gate-out with invoice, qty, bins and vehicle.|SD04A01-05|Dispatch cockpit
R-SD-15|SD|field validation|Vehicle and LR mandatory at gate-out|Gate-out needs vehicle no. (format check) and LR no.; EWB Part-B updated.|SD04A01-04|Dispatch cockpit
R-SD-16|SD|computed / derived|Supplementary invoice calculation|For each invoice since effective date: (new rate − old rate) × billed qty; negative → credit note.|SD05A01-03|Price revision
R-SD-17|SD|field validation|Export under LUT|Export invoice at 0% IGST only with valid LUT number for the FY; otherwise IGST paid for refund.|SD05A01-04|Export documents
R-SD-18|SD|completeness / maker-checker|Free-of-charge sample approval|Sample order value > ₹10,000 needs Sales Head approval.|SD03A01-03|Approvals inbox
R-SD-19|SD|computed / derived|Scheme slab accrual|Aftermarket scheme discount accrued monthly on slab achieved; settled by credit note at period end.|SD03A01-04|Schemes
R-SD-20|SD|status flow|Return inspection decision|Return order goods go to Quality; decision Rework / Scrap / Return-to-stock / Debit vendor before credit note.|SD06A01-02|Return orders
R-SD-21|SD|ledger / settlement|Warranty recovery from supplier|Accepted OEM warranty claim linked to a supplier cause is recovered by debit note.|SD06A01-04|Warranty claims
R-SD-22|SD|computed / derived|Scrap sale by weighbridge|Scrap invoice qty = weighbridge net weight; rate from approved scrap rate list; TCS 1%.|SD07A01-01|Scrap sales
R-SD-23|SD|computed / derived|OTIF|On-time in-full = deliveries on/before schedule date with full qty ÷ all schedule lines due.|SD08A01-01|Schedule board, KPIs
R-SD-27|SD|completeness / maker-checker|Credit note approval|Credit note > ₹25,000 needs Sales Head; > ₹5 L CFO.|SD05A01-05|Approvals inbox
R-SD-31|SD|completeness / maker-checker|Scrap sale approval|Scrap sale > ₹2 L needs Plant Head approval of rate and buyer.|SD07A01-01|Approvals inbox
R-PP-01|PP|field validation|BOM scrap %|Component scrap % applied in MRP and backflush; > 10% needs Engineering approval.|PP01A01-01|BOM
R-PP-02|PP|field validation|Routing standard time|Cycle time and setup time mandatory; cost centre and activity types derived from work centre.|PP01A01-03|Routing
R-PP-03|PP|computed / derived|MRP net requirement|Net = gross (schedules + forecast) − stock − open receipts + safety stock; lot size applied; lead time offset.|PP02A01-03|MRP cockpit
R-PP-04|PP|time-based jobs|MRP exceptions|Start date in past, reschedule-in, below safety stock and no source of supply raised as exceptions.|PP02A01-03|MRP cockpit
R-PP-05|PP|computed / derived|Capacity load|Load % = Σ(order qty × cycle time + setup) ÷ available hours; > 100% flagged red.|PP02A01-02|S&OP, MRP cockpit
R-PP-06|PP|status flow|Production order status|Created → Released → Partly confirmed → Confirmed → TECO; no confirmation before release.|PP03A01-01|Production orders
R-PP-07|PP|access|First-off before run|Operation confirmation blocked until first-off is Approved by QA for that order and shift.|QM04A01-01|Production confirmation
R-PP-08|PP|field validation|Scrap needs reason code|Scrap qty > 0 requires reason code; scrap > 2% of good qty flags for review.|PP03C01-02|Production confirmation
R-PP-09|PP|cross-entity effects|Confirmation posts GR and activities|Final op confirmation posts FG GR (101) with batch and machine/labour hours to the order.|PP03A01-04|Production confirmation
R-PP-10|PP|cross-entity effects|Die strokes update|Each confirmation adds strokes = good + scrap qty × strokes per part to the die.|PP04A01-02|Production confirmation, Die board
R-PP-11|PP|time-based jobs|Die PM due|Strokes since PM ≥ 90% of interval → warning; ≥ 100% → die locked, maintenance order created.|PP04A01-02|Die board
R-PP-12|PP|computed / derived|OEE|OEE = availability × performance × quality; availability = (planned − downtime) ÷ planned.|PP05A01-02|OEE board
R-PP-13|PP|field validation|Downtime reason mandatory|Stoppages > 5 minutes need a reason category; breakdown creates maintenance notification.|PP05A01-01|OEE board, Maintenance
R-PP-14|PP|referential integrity|Batch genealogy|Every FG batch links to the SFG batch, RM batch, heat no., order and delivery.|PP05B01-02|Traceability
R-QM-01|QM|computed / derived|AQL sample size|Sample size and Ac/Re from lot size and AQL (ISO 2859-1 normal, level II).|QM01A01-02|Incoming inspection
R-QM-02|QM|field validation|Results within spec|Each quantitative result checked against LSL/USL; out-of-spec counts as defect.|QM02A01-02|Incoming inspection
R-QM-03|QM|field validation|Mill TC check|Chemistry and mechanical values on the mill certificate must be within grade spec; heat no. must match batch.|QM02A01-02|Incoming inspection
R-QM-04|QM|status flow|Usage decision moves stock|Accept → Unrestricted; Reject → Blocked + return + debit note; Deviation → needs approval.|QM02A01-03|Incoming inspection
R-QM-08|QM|completeness / maker-checker|Deviation approval|Accept-with-deviation needs Quality Head; customer-related characteristics also need customer consent.|QM02A01-03|Approvals inbox
R-QM-05|QM|status flow|PPAP 18 elements|PSW can be submitted only when all 18 elements are complete; interim approval has an expiry date.|QM03A01-02|PPAP tracker
R-QM-06|QM|computed / derived|SPC capability|Cp = (USL − LSL) ÷ 6σ; Cpk = min(USL − x̄, x̄ − LSL) ÷ 3σ; Cpk < 1.33 for special characteristics → alert.|QM04A01-02|SPC
R-QM-07|QM|time-based jobs|SPC run rules|7 points on one side of centre line or a point beyond control limits → out-of-control, reaction plan.|QM04A01-02|SPC
R-QM-09|QM|status flow|8D step order|D1 → D8 in sequence; D3 containment within 24 h; D8 closure needs effectiveness evidence.|QM06A01-03|8D workspace
R-QM-10|QM|time-based jobs|8D closure target|8D overdue after 21 days escalates to Plant Head.|QM06A01-03|8D workspace
R-QM-11|QM|computed / derived|PPM|PPM = rejected qty ÷ supplied qty × 1,000,000 per partner per month.|QM06A01-04|PPM report, KPIs
R-QM-12|QM|access|Overdue gauge cannot be used|Gauge past calibration due date is blocked from result recording.|QM07A01-03|Incoming inspection, Gauges
R-QM-13|QM|time-based jobs|Calibration due alert|Alert 7 days before due date; status Overdue after due.|QM07A01-03|Gauges
R-PM-01|PM|cross-entity effects|Breakdown notification from line|Breakdown downtime > 15 min creates notification and sets work centre status to Breakdown.|PM02A01-01|Maintenance board
R-PM-02|PM|ledger / settlement|Maintenance cost settlement|Order costs (spares + labour + external) settle to the equipment cost centre at month end.|PM02A01-04|Maintenance orders
R-PM-03|PM|time-based jobs|Preventive plan scheduling|Plans call orders by date or counter (strokes / running hours) with call horizon 80%.|PM03A01-01|Maintenance plans
R-PM-04|PM|computed / derived|MTTR / MTBF|MTTR = breakdown hours ÷ breakdowns; MTBF = running hours ÷ breakdowns.|PM06A01-01|Maintenance board
R-PM-05|PM|cross-entity effects|Die maintenance by stroke count|Die PM order created automatically when stroke counter reaches PM interval.|PM04A01-01|Die board
R-PS-01|PS|completeness / maker-checker|Budget release|Commitments on WBS blocked beyond released budget (availability control at 100%, warning at 90%).|PS02A01-02|Projects
R-PS-02|PS|ledger / settlement|Tool settlement|Own tools settle to asset (AUC → final asset) at PPAP; customer-funded tools settle to billing.|PS04A01-01|Projects
R-PS-03|PS|completeness / maker-checker|Supplementary budget approval|Any budget supplement needs CFO approval with reason.|PS02A01-03|Approvals inbox
R-PS-04|PS|computed / derived|Budget vs commitment vs actual vs advance|Available = budget − commitment − actual (not on commitment); advance shown separately.|PS05A01-01|Projects
R-CR-01|CRM|status flow|RFQ stage gates|Received → Feasibility → Costing → Quoted → Negotiation → Nominated / Lost; quote not before feasibility sign-off.|CR02A01-02|RFQ pipeline
R-CR-02|CRM|cross-entity effects|Nomination creates project|Nomination / LOI creates NPD project, APQP milestones and draft scheduling agreement.|CR02A01-04|RFQ pipeline
R-CR-03|CRM|field validation|Loss reason mandatory|RFQ moved to Lost needs loss reason and competitor price if known.|CR02A01-05|RFQ pipeline`.split('\n').map(l=>{const[id,m,c,t,logic,o,where]=l.split('|');return{id,m,c,t,logic,o,where}});
