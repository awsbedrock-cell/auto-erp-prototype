// THE route map — every screen of the site is listed here, in one place.
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { ENTITY_ORDER } from './data'
import { entityPath } from './config/navigation'
import { Dashboard } from './pages/Dashboard'
import { EntityPage } from './pages/EntityPage'
import { DocsPage } from './pages/ModuleBook'
import { Overview } from './pages/home/Overview'
import { Approvals } from './pages/home/Approvals'
import { Walker } from './pages/gov/Walker'
import { Kpi } from './pages/gov/Kpi'
import { DocLog } from './pages/gov/DocLog'
import { Coverage } from './pages/gov/Coverage'
import { RulesRegistry } from './pages/gov/RulesRegistry'
import { Rbac } from './pages/gov/Rbac'
import { Gaps } from './pages/gov/Gaps'
import { Upload } from './pages/gov/Upload'
import { Print } from './pages/gov/Print'
import { Schedule } from './pages/sd/Schedule'
import { Dispatch } from './pages/sd/Dispatch'
import { PriceRevision } from './pages/sd/PriceRevision'
import { Gate } from './pages/mm/Gate'
import { Jobwork } from './pages/mm/Jobwork'
import { Stock } from './pages/mm/Stock'
import { Mrp } from './pages/pp/Mrp'
import { Confirm } from './pages/pp/Confirm'
import { Oee } from './pages/pp/Oee'
import { Dies } from './pages/pp/Dies'
import { Trace } from './pages/pp/Trace'
import { Incoming } from './pages/qm/Incoming'
import { Ppap } from './pages/qm/Ppap'
import { EightD } from './pages/qm/EightD'
import { Spc } from './pages/qm/Spc'
import { Maintenance } from './pages/pm/Maintenance'
import { PaymentRun } from './pages/fi/PaymentRun'
import { Gstr } from './pages/fi/Gstr'
import { OemRecon } from './pages/fi/OemRecon'
import { Financials } from './pages/fi/Financials'
import { Projects } from './pages/ps/Projects'
import { Rfq } from './pages/crm/Rfq'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/w/overview" element={<Overview />} />
          <Route path="/w/approvals" element={<Approvals />} />
          <Route path="/w/walker" element={<Walker />} />
          <Route path="/w/kpi" element={<Kpi />} />
          <Route path="/w/docs" element={<DocLog />} />
          <Route path="/w/coverage" element={<Coverage />} />
          <Route path="/w/rules" element={<RulesRegistry />} />
          <Route path="/w/rbac" element={<Rbac />} />
          <Route path="/w/gaps" element={<Gaps />} />
          <Route path="/w/upload" element={<Upload />} />
          <Route path="/w/print" element={<Print />} />
          <Route path="/w/schedule" element={<Schedule />} />
          <Route path="/w/dispatch" element={<Dispatch />} />
          <Route path="/w/pricerev" element={<PriceRevision />} />
          <Route path="/w/gate" element={<Gate />} />
          <Route path="/w/jobwork" element={<Jobwork />} />
          <Route path="/w/stock" element={<Stock />} />
          <Route path="/w/mrp" element={<Mrp />} />
          <Route path="/w/confirm" element={<Confirm />} />
          <Route path="/w/oee" element={<Oee />} />
          <Route path="/w/dies" element={<Dies />} />
          <Route path="/w/trace" element={<Trace />} />
          <Route path="/w/incoming" element={<Incoming />} />
          <Route path="/w/ppap" element={<Ppap />} />
          <Route path="/w/d8" element={<EightD />} />
          <Route path="/w/spc" element={<Spc />} />
          <Route path="/w/maint" element={<Maintenance />} />
          <Route path="/w/payrun" element={<PaymentRun />} />
          <Route path="/w/gstr" element={<Gstr />} />
          <Route path="/w/oemrecon" element={<OemRecon />} />
          <Route path="/w/fin" element={<Financials />} />
          <Route path="/w/proj" element={<Projects />} />
          <Route path="/w/rfq" element={<Rfq />} />
          {ENTITY_ORDER.map(k => <Route key={k} path={entityPath(k)} element={<EntityPage key={k} entityKey={k} />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
