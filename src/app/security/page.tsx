import { Navigation } from '../../components/Navigation'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { Shield, AlertTriangle, Lock, Eye, Key, FileText, Users } from 'lucide-react'

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="research" label="Critical Section" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Security, Safety & Compliance
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Security is not optional. This section covers the threat model, abuse risks, 
              and compliance considerations for a USB hardware agent.
            </p>
          </header>

          {/* Threat Model */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Threat Model</h2>
            </div>
            
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800 mb-6">
              <h3 className="font-medium text-ink-200 mb-4">What We Defend Against</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-ink-400 mb-2">Attacker Capabilities</h4>
                  <ul className="space-y-2 text-sm text-ink-400">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>Physical access to device</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>Malware on host computer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>Network interception (MITM)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>Supply chain compromise</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-ink-400 mb-2">What Attacker Cannot Do</h4>
                  <ul className="space-y-2 text-sm text-ink-400">
                    <li className="flex items-start gap-2">
                      <span className="text-success">✓</span>
                      <span>Access host files directly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success">✓</span>
                      <span>Install software on host</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success">✓</span>
                      <span>Bypass user consent</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success">✓</span>
                      <span>Access host network</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Abuse Risks */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Abuse Risks</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { risk: 'Malware Perception', desc: 'Device may be seen as a hacking tool (like BadUSB). Need clear branding and legitimate use cases.', severity: 'high' },
                { risk: 'Unauthorized Control', desc: 'If stolen, device could control any computer it is plugged into.', severity: 'high' },
                { risk: 'Screen Privacy', desc: 'Screenshots may contain sensitive information (passwords, personal data).', severity: 'medium' },
                { risk: 'Cloud Data Exposure', desc: 'Screenshots sent to cloud AI could be stored or leaked.', severity: 'medium' },
                { risk: 'Credential Harvesting', desc: 'Device could theoretically capture passwords typed by user.', severity: 'low' },
                { risk: 'Remote Hijacking', desc: 'If cloud AI compromised, attacker could control user\'s computer.', severity: 'low' },
              ].map((item, i) => (
                <div key={i} className={`bg-ink-900/50 rounded-lg p-5 border ${
                  item.severity === 'high' ? 'border-error/50' :
                  item.severity === 'medium' ? 'border-amber-500/50' :
                  'border-ink-700'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`badge ${
                      item.severity === 'high' ? 'badge-blocked' :
                      item.severity === 'medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'badge-archived'
                    }`}>
                      {item.severity}
                    </span>
                    <h3 className="font-medium text-ink-200">{item.risk}</h3>
                  </div>
                  <p className="text-sm text-ink-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Security Measures */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-success" />
              <h2 className="text-2xl font-semibold text-ink-100">Security Measures</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <Key className="w-5 h-5 text-signal-400" />
                  <h3 className="font-semibold text-ink-100">Cryptographic Attestation</h3>
                </div>
                <p className="text-sm text-ink-400 mb-4">
                  Device proves its identity and firmware integrity through cryptographic attestation.
                  Users can verify they have a genuine, unmodified device.
                </p>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Secure element (ATECC608) for key storage</li>
                  <li>• Signed firmware updates only</li>
                  <li>• Certificate chain to manufacturer</li>
                </ul>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-5 h-5 text-signal-400" />
                  <h3 className="font-semibold text-ink-100">User Consent Model</h3>
                </div>
                <p className="text-sm text-ink-400 mb-4">
                  Clear consent mechanism for all operations. User always knows what the device is doing.
                </p>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Physical indicator LED for activity</li>
                  <li>• User confirmation for sensitive actions</li>
                  <li>• Easy emergency stop (unplug)</li>
                </ul>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="w-5 h-5 text-signal-400" />
                  <h3 className="font-semibold text-ink-100">Audit Logging</h3>
                </div>
                <p className="text-sm text-ink-400 mb-4">
                  Complete audit trail of all actions. User can review what the agent did.
                </p>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Timestamped action log</li>
                  <li>• Screenshot archive (optional)</li>
                  <li>• Export for compliance review</li>
                </ul>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-5 h-5 text-signal-400" />
                  <h3 className="font-semibold text-ink-100">Kill Switch</h3>
                </div>
                <p className="text-sm text-ink-400 mb-4">
                  Immediate stop mechanism for emergency situations.
                </p>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li>• Physical button on device</li>
                  <li>• Unplug to immediately stop</li>
                  <li>• Software panic button</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Compliance */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Compliance Considerations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { region: 'United States', items: ['FCC Part 15', 'FCC ID certification', 'State privacy laws'] },
                { region: 'European Union', items: ['CE marking', 'EU AI Act', 'GDPR compliance'] },
                { region: 'Global', items: ['USB-IF certification', 'RoHS compliance', 'WEEE directive'] },
              ].map((item, i) => (
                <div key={i} className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                  <h3 className="font-medium text-ink-200 mb-3">{item.region}</h3>
                  <ul className="space-y-2 text-sm text-ink-400">
                    {item.items.map((it, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <FileText className="w-3 h-3 text-ink-500" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Enterprise IT */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Enterprise IT Objections</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <p className="text-ink-400 mb-6">
                Enterprise IT departments will have concerns. Here's how to address them:
              </p>
              <div className="space-y-4">
                {[
                  { objection: '"This is a hacking tool"', response: 'Position as legitimate automation tool. Provide documentation on security model. Offer enterprise certification program.' },
                  { objection: '"How do we control who uses it?"', response: 'Device registration and user authentication. Centralized management console. Audit logs for compliance.' },
                  { objection: '"What data leaves our network?"', response: 'Only screenshots sent to AI model. No file access. On-premise AI model option for high-security environments.' },
                  { objection: '"How do we revoke access?"', response: 'Device can be remotely disabled. User must re-authenticate periodically. Centralized deprovisioning.' },
                ].map((item, i) => (
                  <div key={i} className="border-b border-ink-800 pb-4 last:border-0">
                    <div className="text-sm text-error mb-2">❓ {item.objection}</div>
                    <div className="text-sm text-ink-400">✓ {item.response}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
