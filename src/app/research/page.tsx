import { Navigation } from '../../components/Navigation'
import { Card } from '../../components/Card'
import { StatusBadge, ConfidenceMeter } from '../../components/Status'
import { researchTopics, getTopicsByCategory } from '../../data/research'
import { BookOpen, ExternalLink, ArrowRight } from 'lucide-react'

export default function ResearchPage() {
  const categories = getTopicsByCategory()

  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="active" label="Living Knowledge Base" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Research Atlas
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Structured research on every technical topic relevant to building a USB hardware agent. 
              Each topic includes current understanding, open questions, options, and confidence levels.
            </p>
          </header>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">{researchTopics.length}</div>
              <div className="text-sm text-ink-500">Research Topics</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">{Object.keys(categories).length}</div>
              <div className="text-sm text-ink-500">Categories</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">
                {Math.round(researchTopics.reduce((a, t) => a + t.confidence, 0) / researchTopics.length)}%
              </div>
              <div className="text-sm text-ink-500">Avg Confidence</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-success">
                {researchTopics.filter(t => t.status === 'active').length}
              </div>
              <div className="text-sm text-ink-500">Active Topics</div>
            </div>
          </div>

          {/* Categories */}
          {Object.entries(categories).map(([category, topics]) => (
            <section key={category} className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-signal-400" />
                <h2 className="text-2xl font-semibold text-ink-100">{category}</h2>
                <span className="text-sm text-ink-500">({topics.length} topics)</span>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {topics.map((topic) => (
                  <article key={topic.id} id={topic.id} className="card">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-ink-100">{topic.title}</h3>
                      <StatusBadge status={topic.status} />
                    </div>
                    
                    <p className="text-ink-400 text-sm mb-4">{topic.summary}</p>
                    
                    {/* Confidence */}
                    <div className="mb-4">
                      <ConfidenceMeter value={topic.confidence} label="Confidence" />
                    </div>

                    {/* Questions */}
                    {topic.questions.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">
                          Key Questions
                        </h4>
                        <ul className="space-y-1">
                          {topic.questions.slice(0, 3).map((q, i) => (
                            <li key={i} className="text-sm text-ink-400 flex items-start gap-2">
                              <span className="text-amber-400">?</span>
                              {q}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Options */}
                    {topic.options.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">
                          Options Being Considered
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {topic.options.map((opt, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded bg-ink-800 text-ink-300">
                              {opt}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tradeoffs */}
                    <div className="mb-4 p-3 rounded-lg bg-ink-800/50 text-sm text-ink-400">
                      <strong className="text-ink-300">Tradeoffs:</strong> {topic.tradeoffs}
                    </div>

                    {/* References */}
                    {topic.references.length > 0 && (
                      <div className="pt-4 border-t border-ink-800">
                        <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">
                          References
                        </h4>
                        <div className="space-y-1">
                          {topic.references.map((ref, i) => (
                            <a
                              key={i}
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-sm text-signal-400 hover:text-signal-300"
                            >
                              {ref.title}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Last Updated */}
                    <div className="mt-4 pt-4 border-t border-ink-800 flex items-center justify-between text-xs text-ink-500">
                      <span>Updated: {topic.lastUpdated}</span>
                      <span>{topic.blockers.length} blockers</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
