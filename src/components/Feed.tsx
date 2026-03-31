import { format, formatDistanceToNow, isAfter, subDays } from 'date-fns'

export interface FeedItem {
  id: string
  title: string
  summary: string
  source: string
  sourceUrl?: string
  category: 'technology' | 'competitor' | 'regulation' | 'funding' | 'research'
  date: string
  isBreaking?: boolean
}

const categoryColors = {
  technology: 'bg-signal-500/10 text-signal-400 border-signal-500/20',
  competitor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  regulation: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  funding: 'bg-success/10 text-success border-success/20',
  research: 'bg-ink-500/10 text-ink-400 border-ink-500/20',
}

export function FeedCard({ item }: { item: FeedItem }) {
  const isNew = isAfter(new Date(item.date), subDays(new Date(), 7))

  return (
    <article className="card group hover:border-signal-500/50 transition-colors">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <span className={`badge ${categoryColors[item.category]}`}>
            {item.category}
          </span>
          {item.isBreaking && (
            <span className="badge bg-error/10 text-error border border-error/20">
              Breaking
            </span>
          )}
        </div>
        <time className="text-xs font-mono text-ink-500 flex-shrink-0">
          {format(new Date(item.date), 'yyyy-MM-dd')}
        </time>
      </div>

      <h3 className="font-semibold text-ink-100 mb-2 group-hover:text-signal-400 transition-colors">
        {item.title}
      </h3>

      <p className="text-sm text-ink-400 leading-relaxed mb-4">
        {item.summary}
      </p>

      <div className="flex items-center justify-between text-xs">
        <span className="text-ink-500">Source: {item.source}</span>
        <span className="text-ink-600">
          {formatDistanceToNow(new Date(item.date), { addSuffix: true })}
        </span>
      </div>
    </article>
  )
}

export function FeedList({ items, title }: { items: FeedItem[]; title?: string }) {
  const recent = items.filter(i => isAfter(new Date(i.date), subDays(new Date(), 30)))
  const older = items.filter(i => !isAfter(new Date(i.date), subDays(new Date(), 30)))

  return (
    <div className="space-y-8">
      {title && (
        <h2 className="text-2xl font-semibold text-ink-100">{title}</h2>
      )}

      {recent.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-ink-500 uppercase tracking-wider mb-4">
            Last 30 Days
          </h3>
          <div className="grid-atlas">
            {recent.map(item => (
              <FeedCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {older.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-ink-500 uppercase tracking-wider mb-4">
            Earlier Updates
          </h3>
          <div className="grid-atlas">
            {older.map(item => (
              <FeedCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
