import { useState, useEffect } from 'react'

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-ink-800 border border-ink-700 text-ink-400 hover:border-ink-600 transition-colors text-sm w-full max-w-xs"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span>Search...</span>
        <kbd className="hidden sm:inline-flex ml-auto px-1.5 py-0.5 rounded bg-ink-700 text-xs font-mono">⌘K</kbd>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-ink-950/80 backdrop-blur-sm">
          <div className="w-full max-w-xl mx-4 bg-ink-900 rounded-xl border border-ink-700 shadow-elevated overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b border-ink-800">
              <svg className="w-5 h-5 text-ink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search thesis, research, competitors..."
                className="flex-1 bg-transparent text-ink-100 placeholder-ink-500 outline-none"
                autoFocus
              />
              <kbd className="px-2 py-1 rounded bg-ink-800 text-xs text-ink-500 font-mono">ESC</kbd>
            </div>
            <div className="p-4 text-sm text-ink-500">
              {query ? `Searching for "${query}"...` : 'Type to search across all sections'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function TableOfContents({ items }: { items: { title: string; href: string; level: number }[] }) {
  return (
    <nav className="text-sm">
      <h4 className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">
        On This Page
      </h4>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i}>
            <a
              href={item.href}
              className={`block py-1 text-ink-400 hover:text-ink-100 transition-colors ${
                item.level === 2 ? 'pl-0' : 'pl-3'
              }`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
