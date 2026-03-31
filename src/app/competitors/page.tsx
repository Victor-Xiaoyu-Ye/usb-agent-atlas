import { Navigation } from '../../components/Navigation'
import { CompetitorCard, CompetitorMatrix } from '../../components/Competitor'
import { competitors, getCompetitorsByLayer, competitorInsights } from '../../data/competitors'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { Target, Lightbulb, AlertTriangle } from 'lucide-react'

export default function CompetitorsPage() {
  const layers = getCompetitorsByLayer()

  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-display-md text-ink-100 mb-4">
              Competitor Intelligence
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Analysis of AI computer-use agents, hardware devices, and automation tools. 
              Understanding what exists, what works, and what's missing.
            </p>
          </header>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">{competitors.length}</div>
              <div className="text-sm text-ink-500">Tracked Products</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">{Object.keys(layers).length}</div>
              <div className="text-sm text-ink-500">Categories</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">3</div>
              <div className="text-sm text-ink-500">Hardware Devices</div>
            </div>
            <div className="bg-ink-900/50 rounded-lg p-4 border border-ink-800">
              <div className="text-3xl font-semibold text-ink-100">4</div>
              <div className="text-sm text-ink-500">Cloud Agents</div>
            </div>
          </div>

          {/* Capability Matrix */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Capability Matrix</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800 overflow-x-auto">
              <CompetitorMatrix competitors={competitors} />
            </div>
          </section>

          {/* By Layer */}
          {Object.entries(layers).map(([layer, comps]) => (
            <section key={layer} className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-5 h-5 text-signal-400" />
                <h2 className="text-2xl font-semibold text-ink-100 capitalize">{layer} Layer</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {comps.map((comp) => (
                  <CompetitorCard key={comp.name} competitor={comp} />
                ))}
              </div>
            </section>
          ))}

          {/* Strategic Insights */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Strategic Insights</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competitorInsights.map((insight, i) => (
                <div key={i} className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                  <h3 className="font-medium text-ink-200 mb-2">{insight.title}</h3>
                  <p className="text-sm text-ink-400">{insight.content}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What We Do Differently */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">What This Project Does Differently</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                title="Hardware Isolation"
                description="Unlike software agents, we run on separate hardware. The host computer never runs agent code."
                badge="Differentiator"
                badgeVariant="active"
              />
              <Card
                title="Zero Installation"
                description="No drivers, no apps, no permissions. Plug in and use. Works on any USB-equipped computer."
                badge="Differentiator"
                badgeVariant="active"
              />
              <Card
                title="Physical Security"
                description="Unplug to instantly revoke all access. User has physical control, not just software settings."
                badge="Differentiator"
                badgeVariant="active"
              />
            </div>
          </section>

          {/* Moats */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Moats and Non-Moats</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-ink-900/50 rounded-lg p-6 border border-ink-800">
                <h3 className="font-medium text-success mb-4">Potential Moats</h3>
                <ul className="space-y-3 text-sm text-ink-400">
                  <li className="flex items-start gap-2">
                    <span className="text-success">✓</span>
                    Hardware-software integration complexity
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-success">✓</span>
                    Trust and security reputation over time
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-success">✓</span>
                    User data and preference accumulation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-success">✓</span>
                    Manufacturing and supply chain relationships
                  </li>
                </ul>
              </div>
              <div className="bg-ink-900/50 rounded-lg p-6 border border-ink-800">
                <h3 className="font-medium text-error mb-4">Non-Moats (Easily Copied)</h3>
                <ul className="space-y-3 text-sm text-ink-400">
                  <li className="flex items-start gap-2">
                    <span className="text-error">✗</span>
                    Basic USB HID functionality
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-error">✗</span>
                    HDMI capture hardware
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-error">✗</span>
                    Cloud AI integration (Claude, GPT, Gemini available to all)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-error">✗</span>
                    Basic firmware design
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
