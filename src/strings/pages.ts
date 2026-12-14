// Page copy, one module per area.
import { homeText } from './pages/home'
import { govText } from './pages/gov'
import { opsText } from './pages/ops'
import { plantText } from './pages/plant'
import { finText } from './pages/fin'
export const pages = { ...homeText, ...opsText, ...plantText, ...finText, gov: govText }
