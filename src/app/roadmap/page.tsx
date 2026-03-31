import { Navigation } from '../../components/Navigation'
import { Timeline, DecisionLog } from '../../components/Timeline'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { roadmapPhases, getCurrentPhase } from '../../data/roadmap'
import { Map, ArrowRight, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export default function RoadmapPage() {
  const currentPhase = getCurrentPhase()

  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="active" label="Project Roadmap" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Development Roadmap
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Staged development plan from thesis to commercial launch. 
              Each phase has clear goals, exit criteria, and risk assessment.
            </p>
          </header>

          {/* Current Phase */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-signal-900/50 to-ink-900 rounded-xl p-6 border border-signal-500/30">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-signal-400 animate-pulse" />
                <h2 className="text-xl font-semibold text-ink-100">Current Phase: {currentPhase.name}</h2>
              </div>
              <p className="text-ink-400 mb-4">{currentPhase.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-ink-500 uppercase tracking-wider mb-3">Goals</h3>
                  <ul className="space-y-2">
                    {currentPhase.goals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-ink-300">
                        <ArrowRight className="w-4 h-4 text-signal-400 mt-0.5 flex-shrink-0" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-ink-500 uppercase tracking-wider mb-3">Exit Criteria</h3>
                  <ul className="space-y-2">
                    {currentPhase.exitCriteria.map((criteria, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-ink-400">
                        <span className="text-ink-600">□</span>
                        {criteria}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-ink-700 flex items-center gap-6 text-sm">
                <div>
                  <span className="text-ink-500">Timeline:</span>{' '}
                  <span className="text-ink-300">{currentPhase.timeline}</span>
                </div>
                <div>
                  <span className="text-ink-500">Risks:</span>{' '}
                  <span className="text-amber-400">{currentPhase.risks.length} identified</span>
                </div>
              </div>
            </div>
          </section>

          {/* All Phases */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Map className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">All Phases</h2>
            </div>
            
            <div className="space-y-6">
              {roadmapPhases.map((phase, index) => (
                <div 
                  key={phase.id}
                  className={`card ${phase.status === 'current' ? 'border-signal-500/50 bg-signal-500/5' : ''}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        phase.status === 'completed' ? 'bg-success/20' :
                        phase.status === 'current' ? 'bg-signal-500/20' :
                        'bg-ink-800'
                      }`}>
                        {phase.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-success" />
                        ) : phase.status === 'current' ? (
                          <Clock className="w-5 h-5 text-signal-400 animate-pulse" />
                        ) : (
                          <span className="text-ink-400 font-mono">{index + 1}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-ink-100">{phase.name}</h3>
                        <p className="text-sm text-ink-500">{phase.timeline}</p>
                      </div>
                    </div>
                    <StatusBadge 
                      status={phase.status === 'completed' ? 'active' : phase.status === 'current' ? 'research' : 'archived'} 
                      label={phase.status} 
                    />
                  </div>

                  <p className="text-ink-400 text-sm mb-4">{phase.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">Goals</h4>
                      <ul className="space-y-1">
                        {phase.goals.slice(0, 3).map((goal, i) => (
                          <li key={i} className="text-xs text-ink-400">• {goal}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">Exit Criteria</h4>
                      <ul className="space-y-1">
                        {phase.exitCriteria.slice(0, 3).map((criteria, i) => (
                          <li key={i} className="text-xs text-ink-400">• {criteria}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">Risks</h4>
                      <ul className="space-y-1">
                        {phase.risks.slice(0, 3).map((risk, i) => (
                          <li key={i} className="text-xs text-amber-400">⚠ {risk}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {phase.openQuestions.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-ink-800">
                      <h4 className="text-xs font-medium text-ink-500 uppercase tracking-wider mb-2">Open Questions</h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.openQuestions.map((q, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded bg-amber-500/10 text-amber-400">
                            ? {q}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Decision Log */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Decision Log</h2>
            <DecisionLog entries={[
              {
                date: '2026-03-31',
                decision: 'Use HIDAgent as primary reference implementation',
                rationale: 'CMU research provides working prototype, open source, and academic validation of concept.',
                impact: 'Accelerates prototyping phase, reduces technical risk.',
              },
              {
                date: '2026-03-28',
                decision: 'Target RP2040 as primary MCU',
                rationale: 'Best USB stack (TinyUSB), excellent documentation, low cost, large community.',
                impact: 'Easier development, but requires companion WiFi module.',
              },
              {
                date: '2026-03-25',
                decision: 'Focus on developer segment first',
                rationale: 'Developers understand technical complexity, can provide feedback, lower support burden.',
                impact: 'Narrows initial market but improves product-market fit.',
              },
            ]} />
          </section>

          {/* Key Milestones */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Key Milestones</h2>
            <Timeline events={[
              { date: '2026-01-31', title: 'HIDAgent Reference Published', description: 'CMU releases HIDAgent toolkit, validating core concept.', status: 'completed' },
              { date: '2026-03-31', title: 'Thesis Document Complete', description: 'Core thesis and competitive analysis documented.', status: 'completed' },
              { date: '2026-04-30', title: 'First Prototype', description: 'Working prototype with RP2040 and HDMI capture.', status: 'current' },
              { date: '2026-06-30', title: 'Multi-OS Testing', description: 'Validated on Windows, macOS, and Linux.', status: 'upcoming' },
              { date: '2026-09-30', title: 'Custom PCB v1', description: 'First custom PCB design complete.', status: 'upcoming' },
              { date: '2027-01-01', title: 'Developer Kit Launch', description: 'First 100 units available for developers.', status: 'upcoming' },
            ]} />
          </section>
        </div>
      </main>
    </div>
  )
}
