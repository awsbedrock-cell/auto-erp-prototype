// Status chip — tone derived from the status word.
const OK = /^(Active|Released|Approved|Posted|Closed|Accepted|Paid|Completed|Matched|Cleared|OK|Pass|Yes|Valid|Done|Delivered|Won|Settled|Calibrated|Submitted|In use|Running|Nominated|Generated|Confirmed|Reconciled|Returned|Success|Filed|Issued|Final|Unrestricted|Verified|Within tolerance)$/i
const BAD = /(Blocked|Rejected|Overdue|Failed|Expired|Breakdown|Lost|Cancelled|Mismatch|Hold|Down|Fail|Critical|Not in 2B|Over limit|Scrapped|Escalated|Locked|Disputed|Out of tolerance)/i
const WARN = /(Draft|Pending|Open|Partial|Planned|In process|Parked|Due|Interim|Quality|Under|Waiting|Created|Warning|Proposed|Submitted for|Changeover|Idle|Rework|Not in books|Watch|Below|Retrying|In transit|Test)/i
export type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'mute'
export const toneOf = (v: string): Tone => (OK.test(v) ? 'ok' : BAD.test(v) ? 'bad' : WARN.test(v) ? 'warn' : 'info')
const cls: Record<Tone, string> = { ok: 'bg-ok/10 text-ok', warn: 'bg-warn/10 text-warn', bad: 'bg-bad/10 text-bad', info: 'bg-info/10 text-info', mute: 'bg-line text-subtle' }
export function Badge({ value, tone }: { value: string | number; tone?: Tone }) {
  const t = tone ?? toneOf(String(value))
  return <span className={`inline-block whitespace-nowrap rounded-pill px-2.5 py-0.5 text-xs font-medium ${cls[t]}`}>{value}</span>
}
const dot: Record<Tone, string> = { ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad', info: 'bg-info', mute: 'bg-subtle' }
export function Dot({ tone, title }: { tone: Tone; title?: string }) {
  return <span title={title} className={`inline-block h-2.5 w-2.5 rounded-full ${dot[tone]}`} />
}
export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-pill bg-peach px-2.5 py-1 text-[12.5px]">{children}</span>
}
