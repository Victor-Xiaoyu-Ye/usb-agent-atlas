import { Navigation } from '../../components/Navigation'
import { Card, CardArchival } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { Archive, GitBranch, History, FileText } from 'lucide-react'

export default function ArchivePage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="archived" label="Project Memory" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Archive & Memory
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Preserved history of the project: decisions made, directions rejected, 
              and the evolution of thinking over time.
            </p>
          </header>

          {/* Changelog */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <History className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Changelog</h2>
            </div>
            
            <div className="space-y-4">
              {[
                { date: '2026-03-31', version: 'v0.2', changes: ['Added Security section with threat model', 'Expanded competitor analysis', 'Added HIDAgent reference'] },
                { date: '2026-03-28', version: 'v0.1', changes: ['Initial thesis document', 'Research atlas structure created', 'First competitor analysis'] },
              ].map((entry, i) => (
                <div key={i} className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-signal-400">{entry.version}</span>
                    <span className="text-sm text-ink-500">{entry.date}</span>
                  </div>
                  <ul className="space-y-1">
                    {entry.changes.map((change, j) => (
                      <li key={j} className="text-sm text-ink-400 flex items-start gap-2">
                        <span className="text-ink-600">+</span>
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Rejected Directions */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <GitBranch className="w-5 h-5 text-amber-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Rejected Directions</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CardArchival title="Software-Only Approach" date="2026-03-15">
                <p className="text-sm text-ink-400">
                  Considered building only software agents. Rejected because it loses the key 
                  differentiator of hardware isolation. Already well-served by Claude Computer Use, 
                  OpenAI Operator, etc.
                </p>
              </CardArchival>
              
              <CardArchival title="Cellular Connectivity" date="2026-03-20">
                <p className="text-sm text-ink-400">
                  Considered built-in cellular (Nordic nRF91). Rejected for v1 due to added 
                  complexity, certification requirements, and recurring carrier costs. 
                  WiFi-first approach is sufficient.
                </p>
              </CardArchival>
              
              <CardArchival title="Consumer-First Strategy" date="2026-03-25">
                <p className="text-sm text-ink-400">
                  Considered targeting general consumers first. Rejected because consumer 
                  hardware is difficult (Rabbit R1, Humane Pin failures). Developer-first 
                  approach is more sustainable.
                </p>
              </CardArchival>
              
              <CardArchival title="On-Device AI" date="2026-03-28">
                <p className="text-sm text-ink-400">
                  Considered running AI model on device. Rejected because frontier models 
                  are not runnable on $30 hardware. Cloud dependency is acceptable for v1.
                </p>
              </CardArchival>
            </div>
          </section>

          {/* Unresolved Questions */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Known Unknowns</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Can we achieve sub-200ms latency?',
                'Will enterprise IT accept this device?',
                'How to handle HDCP-protected content?',
                'What is the actual market size?',
                'Can we manufacture at scale?',
                'What certifications are required for each market?',
                'How to handle multi-monitor setups?',
                'Is there demand beyond developers?',
              ].map((q, i) => (
                <div key={i} className="flex items-start gap-3 bg-ink-900/30 rounded-lg p-4 border border-ink-800">
                  <span className="text-amber-400 font-bold">?</span>
                  <span className="text-sm text-ink-400">{q}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Strategic Theses */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Big Bets / Strategic Theses</h2>
            
            <div className="space-y-4">
              {[
                { thesis: 'Hardware isolation is valuable', confidence: 80, rationale: 'Users trust physical devices more than software. Enterprise IT is comfortable with hardware security models.' },
                { thesis: 'AI capability is sufficient', confidence: 85, rationale: 'Claude, GPT-4, Gemini all demonstrate adequate UI understanding. The AI gap is closed.' },
                { thesis: 'Developers are the right first market', confidence: 75, rationale: 'Developers understand complexity, can tolerate rough edges, will provide valuable feedback.' },
                { thesis: 'BOM under $50 is achievable', confidence: 70, rationale: 'RP2040 is $4, capture card $15, WiFi $3. Total under $30 for components.' },
              ].map((item, i) => (
                <div key={i} className="card">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-ink-100">{item.thesis}</h3>
                    <span className="text-sm font-mono text-signal-400">{item.confidence}%</span>
                  </div>
                  <p className="text-sm text-ink-400">{item.rationale}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Versioned Documents */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Versioned Documents</h2>
            </div>
            
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <p className="text-ink-400 mb-4">
                All major documents are version-controlled. Historical versions are preserved 
                to track the evolution of thinking.
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-ink-400">Thesis Document</span>
                  <span className="font-mono text-ink-500">v0.2 (current)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-400">Research Atlas</span>
                  <span className="font-mono text-ink-500">v0.3 (current)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-400">Architecture Spec</span>
                  <span className="font-mono text-ink-500">v0.1 (current)</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
