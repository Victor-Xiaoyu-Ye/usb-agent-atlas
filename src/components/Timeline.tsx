import { format } from 'date-fns'
import { Clock, User, Tag, GitBranch } from 'lucide-react'

export interface TimelineEvent {
  date: string
  title: string
  description: string
  status: 'completed' | 'current' | 'upcoming'
  tags?: string[]
}

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="space-y-0">
      {events.map((event, i) => (
        <div key={i} className="timeline-item">
          <div className={`timeline-dot ${
            event.status === 'completed' ? 'bg-success' :
            event.status === 'current' ? 'bg-signal-500 animate-pulse' :
            'bg-ink-500'
          }`} />
          <div className="pb-8">
            <div className="flex items-center gap-2 mb-2">
              <time className="text-xs font-mono text-ink-500">
                {format(new Date(event.date), 'MMM yyyy')}
              </time>
              <span className={`badge text-xs ${
                event.status === 'completed' ? 'badge-active' :
                event.status === 'current' ? 'badge-research' :
                'badge-archived'
              }`}>
                {event.status}
              </span>
            </div>
            <h4 className="font-semibold text-ink-100 mb-2">{event.title}</h4>
            <p className="text-sm text-ink-400">{event.description}</p>
            {event.tags && (
              <div className="flex items-center gap-2 mt-3">
                <Tag className="w-3 h-3 text-ink-500" />
                <div className="flex flex-wrap gap-1">
                  {event.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded bg-ink-800 text-ink-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function DecisionLog({ entries }: { entries: { date: string; decision: string; rationale: string; impact: string }[] }) {
  return (
    <div className="space-y-4">
      {entries.map((entry, i) => (
        <div key={i} className="card-archival">
          <div className="flex items-center gap-2 mb-2">
            <GitBranch className="w-4 h-4 text-signal-500" />
            <span className="text-xs font-mono text-ink-500">{entry.date}</span>
          </div>
          <h4 className="font-medium text-ink-200 mb-2">{entry.decision}</h4>
          <p className="text-sm text-ink-400 mb-2">
            <span className="text-ink-500">Rationale:</span> {entry.rationale}
          </p>
          <p className="text-sm text-ink-400">
            <span className="text-ink-500">Impact:</span> {entry.impact}
          </p>
        </div>
      ))}
    </div>
  )
}
