import { Navigation } from '../../components/Navigation'
import { FeedList, FeedCard } from '../../components/Feed'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { feedItems, getRecentFeed } from '../../data/feed'
import { Rss, Filter, RefreshCw } from 'lucide-react'

export default function FeedPage() {
  const recent = getRecentFeed(30)

  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="active" label="Live Updates" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Intelligence Feed
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Continuously updated intelligence on AI computer-use, hardware agents, 
              competitors, regulation, and industry developments.
            </p>
          </header>

          {/* Feed Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">{feedItems.length}</div>
              <div className="text-sm text-ink-500">Total Updates</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-signal-400">{recent.length}</div>
              <div className="text-sm text-ink-500">Last 30 Days</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-error">{feedItems.filter(i => i.isBreaking).length}</div>
              <div className="text-sm text-ink-500">Breaking</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-sm text-ink-500 mb-1">Last Sync</div>
              <div className="text-sm font-mono text-ink-400">{new Date().toLocaleDateString()}</div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            <button className="btn btn-primary text-sm">
              All
            </button>
            {['technology', 'competitor', 'regulation', 'funding', 'research'].map(cat => (
              <button key={cat} className="btn btn-secondary text-sm capitalize">
                {cat}
              </button>
            ))}
          </div>

          {/* Breaking Updates */}
          {feedItems.filter(i => i.isBreaking).length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                <h2 className="text-lg font-semibold text-ink-100">Breaking Updates</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {feedItems.filter(i => i.isBreaking).map(item => (
                  <FeedCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          )}

          {/* All Updates */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Rss className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">All Updates</h2>
            </div>
            <FeedList items={feedItems} />
          </section>

          {/* Sources */}
          <section className="mt-16">
            <h2 className="text-lg font-semibold text-ink-100 mb-4">Monitored Sources</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                'arXiv CS',
                'Anthropic Blog',
                'OpenAI Blog',
                'Google AI Blog',
                'TechCrunch',
                'The Verge',
                'USB-IF',
                'FCC Daily',
              ].map((source, i) => (
                <div key={i} className="bg-ink-900/30 rounded-lg px-3 py-2 text-sm text-ink-400 border border-ink-800">
                  {source}
                </div>
              ))}
            </div>
          </section>

          {/* Update Instructions */}
          <section className="mt-12">
            <Card
              title="Update Schedule"
              description="This feed is automatically updated. Breaking news appears immediately. Regular updates are aggregated weekly."
              badge="Automated"
              badgeVariant="active"
            >
              <div className="mt-4 text-sm text-ink-500">
                <p>• Breaking news: Real-time via RSS monitoring</p>
                <p>• Competitor updates: Weekly aggregation</p>
                <p>• Research papers: Daily arXiv scan</p>
                <p>• Regulatory news: As announced</p>
              </div>
            </Card>
          </section>
        </div>
      </main>
    </div>
  )
}
