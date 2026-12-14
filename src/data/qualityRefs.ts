// Quality reference data: inspection characteristics by material type, PPAP elements, 8D steps and starter notes.
export interface CharSpec { name: string; lsl?: number; target?: number; usl?: number }
export const inspectionSpec: Record<string, CharSpec[]> = {
  RM: [{ name: 'Thickness mm', lsl: 1.17, target: 1.2, usl: 1.23 }, { name: 'Width mm', lsl: 1248, target: 1250, usl: 1252 }, { name: 'Yield MPa', lsl: 180, target: 220, usl: 280 }, { name: 'Surface (visual)' }],
  BOP: [{ name: 'Thread M8 go/no-go' }, { name: 'Height mm', lsl: 5.9, target: 6, usl: 6.1 }, { name: 'Projection dia mm', lsl: 10.8, target: 11, usl: 11.2 }],
  FG: [{ name: 'Hole Ø mm', lsl: 7.9, target: 8, usl: 8.1 }, { name: 'Coating µm', lsl: 8, target: 10, usl: 14 }, { name: 'Flatness mm', lsl: 0, target: 0.2, usl: 0.5 }],
}
export const ppapElements: string[] = ['Design records', 'Engineering change docs', 'Customer engineering approval', 'DFMEA', 'Process flow diagram', 'PFMEA', 'Control plan', 'MSA studies', 'Dimensional results', 'Material / performance tests', 'Initial process studies (Cpk)', 'Qualified lab documentation', 'Appearance approval report', 'Sample production parts', 'Master sample', 'Checking aids', 'Customer-specific requirements', 'Part submission warrant (PSW)']
export const eightDSteps: string[] = ['D1 Team', 'D2 Problem description', 'D3 Containment', 'D4 Root cause', 'D5 Corrective action', 'D6 Implement and validate', 'D7 Prevent recurrence', 'D8 Close and recognise']
export const eightDStarter: Record<string, string> = {
  1: 'Champion: Plant Head · Leader: QA Manager · Members: Production, Tool room, SQA',
  2: '{problem}. Detected at OEM line, batch traced through heat no. Is / is-not analysis done.',
  3: '100% sorting at OEM hub and our FG; green-dot certified stock for next 3 dispatches.',
  4: 'Why-why: punch wear on pierce die beyond 48k strokes; PM interval set at 50k. Escape: gauge check frequency 2 h.',
  5: 'Reduce die PM interval to 40k; add go/no-go check every 30 min; update PFMEA RPN.',
}
export const spcLimits = { lsl: 7.9, usl: 8.1, a2: 0.577, d4: 2.114, d2: 2.326, baseline: 20 }
export const scrapReasons: string[] = ['S01 Setup piece', 'S02 Split / crack', 'S03 Burr', 'S04 Dimension NG', 'S05 Weld defect', 'S06 Handling damage', 'S07 Material defect']
export const downtimeCategories: string[] = ['Breakdown', 'Die change', 'Material shortage', 'Quality hold', 'No operator', 'Power cut', 'Planned PM', 'Trial']
