import Link from 'next/link'
import { 
  ArrowRight, 
  BookOpen, 
  Layers, 
  Target, 
  TrendingUp, 
  Shield, 
  Cpu,
  Clock,
  CheckCircle,
  AlertCircle,
  ExternalLink
} from 'lucide-react'
import { Navigation } from '../components/Navigation'
import { Card } from '../components/Card'
import { StatusBadge, PhaseIndicator } from '../components/Status'
import { ArchitectureDiagram, SignalFlowDiagram } from '../components/Diagram'
import { FeedCard } from '../components/Feed'
import { researchTopics, getTopicsByCategory } from '../data/research'
import { feedItems } from '../data/feed'
import { getCurrentPhase, roadmapPhases } from '../data/roadmap'

export default function Home() {
  const currentPhase = getCurrentPhase()
  const recentFeed = feedItems.slice(0, 3)

  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      
      {/* Main content */}
      <main className="lg:ml-64">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-signal-950/50 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
            {/* Status bar */}
            <div className="flex items-center gap-4 mb-8">
              <PhaseIndicator phase={currentPhase.id} />
              <StatusBadge status="active" label="Active Research" />
            </div>

            {/* Main headline */}
            <h1 className="text-display-lg text-ink-100 mb-6 max-w-4xl">
              USB Hardware Agent
              <span className="block text-signal-400">Research Atlas</span>
            </h1>
            
            <p className="text-xl text-ink-400 max-w-2xl mb-8 leading-relaxed">
              A frontier deep-tech venture exploring USB-based computer control devices. 
              A small hardware device that acts as an external AI control layer for any computer.
            </p>

            {/* Quick nav */}
            <div className="flex flex-wrap gap-4">
              <Link href="/thesis" className="btn btn-primary">
                Read the Thesis
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link href="/research" className="btn btn-outline">
                Explore Research
              </Link>
            </div>
          </div>
        </section>

        {/* What is this */}
        <section className="py-16 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-semibold text-ink-100 mb-6">
                  What is a USB Hardware Agent?
                </h2>
                <div className="space-y-4 text-ink-400">
                  <p>
                    A <strong className="text-ink-200">USB hardware agent</strong> is a small device with a single USB port. 
                    When plugged into a computer, it can:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span><strong className="text-ink-200">See</strong> the host computer's screen through HDMI capture</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span><strong className="text-ink-200">Control</strong> keyboard and mouse through HID injection</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span><strong className="text-ink-200">Think</strong> by connecting to cloud AI models</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span><strong className="text-ink-200">Isolate</strong> security between agent and host computer</span>
                    </li>
                  </ul>
                  <p className="mt-6">
                    The key innovation: <strong className="text-ink-200">zero software installation</strong> on the target computer. 
                    It appears as a standard keyboard and mouse to the host.
                  </p>
                </div>
              </div>
              
              <div>
                <ArchitectureDiagram />
              </div>
            </div>
          </div>
        </section>

        {/* Why Now */}
        <section className="py-16 bg-ink-900/50 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-ink-100 mb-8">Why Now?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                title="AI Models Are Ready"
                description="Claude, GPT-4, Gemini can now understand UI screenshots and generate appropriate actions. The AI capability gap is closed."
                badge="Capability"
                badgeVariant="active"
              />
              <Card
                title="Hardware Is Cheap"
                description="RP2040 costs $4. HDMI capture cards under $15. Total BOM under $30. The economics work."
                badge="Cost"
                badgeVariant="active"
              />
              <Card
                title="Open Reference Exists"
                description="HIDAgent from CMU provides a working reference implementation. Proves the concept is viable."
                badge="Validation"
                badgeVariant="active"
              />
            </div>
          </div>
        </section>

        {/* Key Pillars */}
        <section className="py-16 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-ink-100 mb-8">Key Research Pillars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Layers, title: 'Architecture', href: '/architecture', desc: 'System design, signal flow, and component integration' },
                { icon: BookOpen, title: 'Research Atlas', href: '/research', desc: 'Deep technical research on USB, HID, and security' },
                { icon: Target, title: 'Competitors', href: '/competitors', desc: 'Analysis of AI agents, hardware devices, and automation tools' },
                { icon: TrendingUp, title: 'Venture', href: '/venture', desc: 'Market opportunity, business models, and go-to-market' },
                { icon: Shield, title: 'Security', href: '/security', desc: 'Threat model, attestation, and compliance' },
                { icon: Cpu, title: 'Supply Chain', href: '/supply-chain', desc: 'Manufacturing, BOM, and production logistics' },
              ].map((item) => (
                <Link key={item.title} href={item.href}>
                  <div className="card group h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-signal-500/10 flex items-center justify-center group-hover:bg-signal-500/20 transition-colors">
                        <item.icon className="w-5 h-5 text-signal-400" />
                      </div>
                      <h3 className="font-semibold text-ink-100 group-hover:text-signal-400 transition-colors">
                        {item.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 ml-auto text-ink-500 group-hover:text-signal-400 transition-colors" />
                    </div>
                    <p className="text-sm text-ink-400">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Current State */}
        <section className="py-16 bg-ink-900/50 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-3 mb-8">
              <h2 className="text-2xl font-semibold text-ink-100">Current State</h2>
              <StatusBadge status="research" label="Exploration Phase" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Active Questions */}
              <div className="lg:col-span-2">
                <h3 className="text-lg font-medium text-ink-200 mb-4">Active Research Questions</h3>
                <div className="space-y-3">
                  {researchTopics.filter(t => t.status === 'active' || t.status === 'research').slice(0, 4).map(topic => (
                    <Link key={topic.id} href={`/research#${topic.id}`}>
                      <div className="card-compact flex items-center justify-between group">
                        <div>
                          <h4 className="font-medium text-ink-200 group-hover:text-signal-400 transition-colors">
                            {topic.title}
                          </h4>
                          <p className="text-xs text-ink-500 mt-1">{topic.category}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-xs text-ink-500">Confidence</div>
                            <div className="text-sm font-mono text-ink-400">{topic.confidence}%</div>
                          </div>
                          <StatusBadge status={topic.status} size="sm" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-lg font-medium text-ink-200 mb-4">Roadmap Progress</h3>
                <div className="space-y-4">
                  {roadmapPhases.slice(0, 4).map(phase => (
                    <div key={phase.id} className="flex items-center gap-3">
                      {phase.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-success" />
                      ) : phase.status === 'current' ? (
                        <Clock className="w-5 h-5 text-signal-400 animate-pulse" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-ink-600" />
                      )}
                      <div className="flex-1">
                        <div className="text-sm font-medium text-ink-200">{phase.name}</div>
                        <div className="text-xs text-ink-500">{phase.timeline}</div>
                      </div>
                    </div>
                  ))}
                  <Link href="/roadmap" className="text-sm text-signal-400 hover:text-signal-300 flex items-center gap-1">
                    View full roadmap
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Updates */}
        <section className="py-16 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-ink-100">Recent Intelligence</h2>
              <Link href="/feed" className="text-sm text-signal-400 hover:text-signal-300 flex items-center gap-1">
                View all updates
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentFeed.map(item => (
                <FeedCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Signal Flow */}
        <section className="py-16 bg-ink-900/50 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-ink-100 mb-8">Signal Flow</h2>
            <SignalFlowDiagram />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-ink-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-signal-500 to-signal-700 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-ink-200">USB Agent Atlas</span>
              </div>
              <div className="text-sm text-ink-500">
                A living research space for frontier hardware intelligence
              </div>
              <div className="text-xs text-ink-600 font-mono">
                Last updated: {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
