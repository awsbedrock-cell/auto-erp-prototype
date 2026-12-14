// Navigation structure: module order, workbench registry (route + module + BPML area) and dashboard tiles.
export const MODULE_ORDER = ['SD', 'MM', 'PP', 'QM', 'PM', 'FI', 'CO', 'PS', 'CRM'] as const
export const MODULE_ICON: Record<string, string> = { SD: 'sd', MM: 'mm', PP: 'pp', QM: 'qm', PM: 'pm', FI: 'fi', CO: 'co', PS: 'ps', CRM: 'crm', ADM: 'adm' }

export interface Workbench { key: string; module: string; area: string }
export const WORKBENCHES: Workbench[] = [
  { key: 'overview', module: 'HOME', area: 'Alerts, KPIs and line status' },
  { key: 'approvals', module: 'HOME', area: 'Cross-module workflow' },
  { key: 'walker', module: 'GOV', area: '14 business scenarios' },
  { key: 'kpi', module: 'GOV', area: 'Business KPIs from BPML' },
  { key: 'docs', module: 'GOV', area: 'Audit trail' },
  { key: 'coverage', module: 'GOV', area: 'Traceability' },
  { key: 'rules', module: 'GOV', area: 'Rules' },
  { key: 'rbac', module: 'GOV', area: 'RBAC' },
  { key: 'gaps', module: 'GOV', area: 'RICEFW' },
  { key: 'upload', module: 'GOV', area: 'Conversion' },
  { key: 'print', module: 'GOV', area: 'Forms' },
  { key: 'schedule', module: 'SD', area: 'SD02 - OEM Sales (Scheduling Agreement)' },
  { key: 'dispatch', module: 'SD', area: 'SD04 - Delivery and Dispatch' },
  { key: 'pricerev', module: 'SD', area: 'SD05 - Billing' },
  { key: 'gate', module: 'MM', area: 'MM06 - Inventory Management' },
  { key: 'jobwork', module: 'MM', area: 'MM04 - Subcontracting / Jobwork' },
  { key: 'stock', module: 'MM', area: 'MM06 - Inventory Management' },
  { key: 'mrp', module: 'PP', area: 'PP02 - Demand and Planning' },
  { key: 'confirm', module: 'PP', area: 'PP03 - Production Execution' },
  { key: 'oee', module: 'PP', area: 'PP05 - Shop Floor Performance' },
  { key: 'dies', module: 'PP', area: 'PP04 - Tooling on Shop Floor' },
  { key: 'trace', module: 'PP', area: 'PP05 - Shop Floor Performance' },
  { key: 'incoming', module: 'QM', area: 'QM02 - Incoming Quality' },
  { key: 'ppap', module: 'QM', area: 'QM03 - New Part Development (APQP / PPAP)' },
  { key: 'd8', module: 'QM', area: 'QM06 - Customer Quality' },
  { key: 'spc', module: 'QM', area: 'QM04 - In-Process Quality' },
  { key: 'maint', module: 'PM', area: 'PM02 - Breakdown Maintenance' },
  { key: 'payrun', module: 'FI', area: 'FI02 - Accounts Payable' },
  { key: 'gstr', module: 'FI', area: 'FI07 - Taxation' },
  { key: 'oemrecon', module: 'FI', area: 'FI03 - Accounts Receivable' },
  { key: 'fin', module: 'FI', area: 'FI08 - Period End Closing' },
  { key: 'proj', module: 'PS', area: 'PS05 - Project Reports' },
  { key: 'rfq', module: 'CRM', area: 'CR02 - New Business (RFQ to Nomination)' },
]
export const GOV_MENU = ['kpi', 'walker', 'coverage', 'rules', 'rbac', 'gaps', 'upload', 'print', 'docs']
export const wbPath = (k: string) => (k === 'home' ? '/' : `/w/${k}`)
export const entityPath = (k: string) => `/e/${k}`
/** Screen target from the traceability map ('h-x' = workbench, otherwise entity key). */
export const screenPath = (t: string) => (t.startsWith('h-') ? wbPath(t.slice(2)) : entityPath(t))
export const DASHBOARD_TILES: { to: string; icon: string; label: string }[] = [
  { to: '/w/overview', icon: 'kpi', label: 'overview' }, { to: '/w/dispatch', icon: 'truck', label: 'sales' }, { to: '/w/gate', icon: 'mm', label: 'purchasing' },
  { to: '/w/mrp', icon: 'pp', label: 'production' }, { to: '/w/incoming', icon: 'qm', label: 'quality' }, { to: '/w/maint', icon: 'pm', label: 'maintenance' },
  { to: '/w/payrun', icon: 'fi', label: 'finance' }, { to: '/e/stdcost', icon: 'co', label: 'costing' }, { to: '/w/proj', icon: 'ps', label: 'projects' },
  { to: '/w/rfq', icon: 'crm', label: 'crm' }, { to: '/w/approvals', icon: 'apr', label: 'approvals' }, { to: '/w/walker', icon: 'walk', label: 'walker' },
  { to: '/w/kpi', icon: 'rule', label: 'reports' }, { to: '/w/coverage', icon: 'gov', label: 'governance' }, { to: '/w/rbac', icon: 'rbac', label: 'access' },
]
