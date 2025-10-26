type ChipProps = { label: string; tone?: 'warn'|'danger'|'info'|'default' }
export function Chip({ label, tone='default' }: ChipProps) {
  const map = {
    default: 'bg-slate-100 text-slate-700',
    warn: 'bg-warn/15 text-warn',
    danger: 'bg-danger/15 text-danger',
    info: 'bg-info/15 text-info'
  } as const
  return <span className={`inline-flex items-center px-2 rounded-full text-xs h-6 ${map[tone]}`}>{label}</span>
}
