import { Clock, AlertCircle, CheckCircle, HelpCircle, XCircle } from 'lucide-react'

export interface StatusBadgeProps {
  status: 'active' | 'research' | 'blocked' | 'archived' | 'planned' | 'deprecated'
  label?: string
  size?: 'sm' | 'md'
}

const statusConfig = {
  active: {
    icon: CheckCircle,
    classes: 'badge-active',
    defaultLabel: 'Active',
  },
  research: {
    icon: HelpCircle,
    classes: 'badge-research',
    defaultLabel: 'Research',
  },
  blocked: {
    icon: AlertCircle,
    classes: 'badge-blocked',
    defaultLabel: 'Blocked',
  },
  archived: {
    icon: Clock,
    classes: 'badge-archived',
    defaultLabel: 'Archived',
  },
  planned: {
    icon: Clock,
    classes: 'bg-signal-500/10 text-signal-600 dark:text-signal-400 border border-signal-500/20',
    defaultLabel: 'Planned',
  },
  deprecated: {
    icon: XCircle,
    classes: 'bg-error/10 text-error border border-error/20',
    defaultLabel: 'Deprecated',
  },
}

export function StatusBadge({ status, label, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span className={`badge ${config.classes} ${size === 'md' ? 'px-3 py-1.5 text-sm' : ''}`}>
      <Icon className={`w-3 h-3 mr-1.5 ${size === 'md' ? 'w-4 h-4' : ''}`} />
      {label || config.defaultLabel}
    </span>
  )
}

export function ConfidenceMeter({ value, label }: { value: number; label?: string }) {
  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-500">{label}</span>
          <span className="font-mono text-ink-400">{value}%</span>
        </div>
      )}
      <div className="confidence-bar">
        <div
          className="confidence-fill"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export function PhaseIndicator({ phase }: { phase: string }) {
  const phases: Record<string, { color: string; label: string }> = {
    thesis: { color: 'bg-signal-500', label: 'Thesis' },
    exploration: { color: 'bg-amber-500', label: 'Exploration' },
    prototype: { color: 'bg-success', label: 'Prototype' },
    alpha: { color: 'bg-info', label: 'Alpha' },
    pilot: { color: 'bg-purple-500', label: 'Pilot' },
    launch: { color: 'bg-pink-500', label: 'Launch' },
  }

  const config = phases[phase] || phases.thesis

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${config.color} animate-pulse`} />
      <span className="text-sm font-medium text-ink-600 dark:text-ink-400">
        {config.label} Phase
      </span>
    </div>
  )
}
