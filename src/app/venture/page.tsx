import { Navigation } from '../../components/Navigation'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { TrendingUp, Users, DollarSign, Building2, Zap } from 'lucide-react'

export default function VenturePage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="research" label="Venture Analysis" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Commercialization & Venture
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Market opportunity, business model options, and go-to-market strategy for a USB hardware agent.
            </p>
          </header>

          {/* Market Size */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Market Size</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
                <div className="text-sm text-ink-500 mb-2">AI Hardware Market (2024)</div>
                <div className="text-4xl font-semibold text-ink-100">$86B</div>
                <div className="text-sm text-ink-400 mt-2">Grand View Research</div>
              </div>
              <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
                <div className="text-sm text-ink-500 mb-2">AI Agent Tools Market</div>
                <div className="text-4xl font-semibold text-ink-100">$5B+</div>
                <div className="text-sm text-ink-400 mt-2">Estimated 2025</div>
              </div>
              <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
                <div className="text-sm text-ink-500 mb-2">CAGR (2024-2033)</div>
                <div className="text-4xl font-semibold text-signal-400">26%</div>
                <div className="text-sm text-ink-400 mt-2">Annual growth</div>
              </div>
            </div>
          </section>

          {/* User Segments */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">User Segments</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { segment: 'Prosumer', desc: 'Power users who want AI assistance without giving software access', willingness: '$99-149' },
                { segment: 'Developer', desc: 'Engineers building on top of AI, need reliable computer control', willingness: '$149-199' },
                { segment: 'Enterprise', desc: 'Companies wanting controlled AI automation for employees', willingness: '$299+' },
                { segment: 'Security Research', desc: 'Red teamers and security professionals', willingness: '$199+' },
              ].map((item, i) => (
                <div key={i} className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                  <h3 className="font-medium text-ink-200 mb-2">{item.segment}</h3>
                  <p className="text-sm text-ink-400 mb-3">{item.desc}</p>
                  <div className="text-xs text-ink-500">
                    Willingness to pay: <span className="text-signal-400">{item.willingness}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Beachhead Market */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Beachhead Market Hypothesis</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <div className="flex items-start gap-4">
                <Zap className="w-8 h-8 text-amber-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-ink-100 text-lg mb-2">
                    Developer/Security Researcher Segment
                  </h3>
                  <p className="text-ink-400 mb-4">
                    Start with developers and security researchers who understand the value proposition,
                    can tolerate rough edges, and will provide valuable feedback for improvement.
                  </p>
                  <ul className="space-y-2 text-sm text-ink-400">
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Understand technical complexity
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Can contribute to open-source components
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Will evangelize to broader audience
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-success">✓</span>
                      Lower support requirements
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Business Model */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Business Model Options</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                title="Hardware Only"
                description="One-time hardware purchase. User provides their own AI API keys."
                badge="Option A"
                badgeVariant="research"
              />
              <Card
                title="Hardware + Subscription"
                description="Hardware purchase plus monthly fee for AI inference credits."
                badge="Option B"
                badgeVariant="research"
              />
              <Card
                title="Enterprise License"
                description="Volume licensing for enterprises with support and management features."
                badge="Option C"
                badgeVariant="research"
              />
            </div>
          </section>

          {/* Pricing Hypotheses */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Pricing Hypotheses</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-700">
                    <th className="text-left py-3 text-ink-400">Product</th>
                    <th className="text-right py-3 text-ink-400">Hardware</th>
                    <th className="text-right py-3 text-ink-400">Monthly</th>
                    <th className="text-right py-3 text-ink-400">AI Credits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  <tr>
                    <td className="py-3 text-ink-200">Developer Kit</td>
                    <td className="text-right text-ink-300">$149</td>
                    <td className="text-right text-ink-300">$0</td>
                    <td className="text-right text-ink-400">BYO Key</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Pro</td>
                    <td className="text-right text-ink-300">$99</td>
                    <td className="text-right text-ink-300">$19</td>
                    <td className="text-right text-ink-400">1000 ops/mo</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Enterprise</td>
                    <td className="text-right text-ink-300">$199</td>
                    <td className="text-right text-ink-300">$49</td>
                    <td className="text-right text-ink-400">Unlimited</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Go-to-Market */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Go-to-Market Strategy</h2>
            </div>
            <div className="space-y-6">
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge badge-research">Phase 1</span>
                  <h3 className="font-medium text-ink-200">Developer Kit Launch</h3>
                </div>
                <p className="text-sm text-ink-400">
                  Sell directly to developers through website. Focus on documentation, community building, 
                  and gathering feedback. Limited quantity to manage support burden.
                </p>
              </div>
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge badge-archived">Phase 2</span>
                  <h3 className="font-medium text-ink-200">Pro Version</h3>
                </div>
                <p className="text-sm text-ink-400">
                  Launch refined product for prosumers. Include subscription tier for users who don't want 
                  to manage API keys. Begin marketing beyond developer community.
                </p>
              </div>
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge badge-archived">Phase 3</span>
                  <h3 className="font-medium text-ink-200">Enterprise Push</h3>
                </div>
                <p className="text-sm text-ink-400">
                  Partner with enterprise IT vendors. Add management features for fleet control. 
                  Security certifications (SOC 2, etc.). Dedicated sales team.
                </p>
              </div>
            </div>
          </section>

          {/* Risks */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Venture Risks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-error/5 rounded-lg p-5 border border-error/20">
                <h3 className="font-medium text-error mb-3">Market Risk</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Users may not trust hardware device either</li>
                  <li>• Latency may be too high for practical use</li>
                  <li>• Cloud AI may not be reliable enough</li>
                </ul>
              </div>
              <div className="bg-error/5 rounded-lg p-5 border border-error/20">
                <h3 className="font-medium text-error mb-3">Execution Risk</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Hardware development is expensive</li>
                  <li>• Manufacturing quality issues</li>
                  <li>• Customer support burden</li>
                </ul>
              </div>
              <div className="bg-error/5 rounded-lg p-5 border border-error/20">
                <h3 className="font-medium text-error mb-3">Competitive Risk</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Apple/Microsoft may integrate AI agents</li>
                  <li>• USB-IF may create new device classes</li>
                  <li>• Open source may eat value</li>
                </ul>
              </div>
              <div className="bg-error/5 rounded-lg p-5 border border-error/20">
                <h3 className="font-medium text-error mb-3">Regulatory Risk</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• May be classified as malware/hacking tool</li>
                  <li>• Export controls on AI hardware</li>
                  <li>• Privacy regulations for screen capture</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
