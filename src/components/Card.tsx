import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'

interface CardProps {
  title: string
  description: string
  href?: string
  external?: boolean
  badge?: string
  badgeVariant?: 'active' | 'research' | 'blocked' | 'archived'
  metadata?: {
    label: string
    value: string
  }[]
  children?: React.ReactNode
}

export function Card({
  title,
  description,
  href,
  external,
  badge,
  badgeVariant = 'active',
  metadata,
  children
}: CardProps) {
  const badgeClasses = {
    active: 'badge-active',
    research: 'badge-research',
    blocked: 'badge-blocked',
    archived: 'badge-archived',
  }

  const content = (
    <div className="card group h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-lg font-semibold text-ink-900 dark:text-ink-100 group-hover:text-signal-500 transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2 flex-shrink-0">
          {badge && (
            <span className={`badge ${badgeClasses[badgeVariant]}`}>
              {badge}
            </span>
          )}
          {href && (
            external ? (
              <ExternalLink className="w-4 h-4 text-ink-400 group-hover:text-signal-500 transition-colors" />
            ) : (
              <ArrowRight className="w-4 h-4 text-ink-400 group-hover:text-signal-500 transition-colors transform group-hover:translate-x-1" />
            )
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-ink-600 dark:text-ink-400 text-sm leading-relaxed mb-4 flex-grow">
        {description}
      </p>

      {/* Children (for additional content) */}
      {children}

      {/* Metadata */}
      {metadata && metadata.length > 0 && (
        <div className="mt-4 pt-4 border-t border-ink-200 dark:border-ink-800">
          <dl className="grid grid-cols-2 gap-2 text-xs">
            {metadata.map((item, i) => (
              <div key={i}>
                <dt className="text-ink-500">{item.label}</dt>
                <dd className="font-medium text-ink-700 dark:text-ink-300">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  )

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    ) : (
      <Link href={href} className="block">
        {content}
      </Link>
    )
  }

  return content
}

export function CardCompact({
  title,
  children,
  className = ''
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`card-compact ${className}`}>
      {title && (
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100 mb-2">
          {title}
        </h4>
      )}
      {children}
    </div>
  )
}

export function CardArchival({
  title,
  date,
  children,
}: {
  title: string
  date: string
  children: React.ReactNode
}) {
  return (
    <div className="card-archival">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-ink-800 dark:text-ink-200">{title}</h4>
        <span className="text-xs font-mono text-ink-500">{date}</span>
      </div>
      {children}
    </div>
  )
}
