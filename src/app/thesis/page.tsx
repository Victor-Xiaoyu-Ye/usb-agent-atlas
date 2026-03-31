import { Navigation } from '../../components/Navigation'
import { Card } from '../../components/Card'
import { StatusBadge, ConfidenceMeter } from '../../components/Status'

export default function ThesisPage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="active" label="Core Thesis" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              The USB Hardware Agent Thesis
            </h1>
            <p className="text-xl text-ink-400">
              A small USB device can act as an external AI control layer for any computer,
              providing useful automation while maintaining strong security properties.
            </p>
          </header>

          {/* Core Idea */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">The Core Idea</h2>
            <div className="prose-content">
              <p className="text-ink-300 leading-relaxed mb-6">
                Current AI computer-use agents (Claude Computer Use, OpenAI Operator, Gemini Computer Use) 
                all require <strong className="text-ink-100">software installation</strong> on the target computer. 
                This creates several problems:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-ink-300">
                  <span className="text-error">✗</span>
                  <span>Enterprise IT departments block unknown software</span>
                </li>
                <li className="flex items-start gap-3 text-ink-300">
                  <span className="text-error">✗</span>
                  <span>Security-conscious users don't want AI agents installed locally</span>
                </li>
                <li className="flex items-start gap-3 text-ink-300">
                  <span className="text-error">✗</span>
                  <span>Cross-platform support requires different agents for each OS</span>
                </li>
                <li className="flex items-start gap-3 text-ink-300">
                  <span className="text-error">✗</span>
                  <span>Users can't "bring their own agent" to shared or locked-down computers</span>
                </li>
              </ul>
              <p className="text-ink-300 leading-relaxed">
                A <strong className="text-ink-100">USB hardware agent</strong> solves these problems by 
                being physically separate from the host computer. It appears as a standard keyboard/mouse 
                to the host, while connecting wirelessly to cloud AI for reasoning.
              </p>
            </div>
          </section>

          {/* System Boundary */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">System Boundary</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <h3 className="font-medium text-ink-200 mb-4">What the Device CAN Do:</h3>
              <ul className="space-y-2 text-ink-400 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span>
                  See the host screen through HDMI capture (with consent)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span>
                  Inject keyboard and mouse input through HID
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span>
                  Connect to cloud AI models for reasoning
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span>
                  Operate any HID-compatible device (PC, Mac, Linux, some mobile)
                </li>
              </ul>
              
              <h3 className="font-medium text-ink-200 mb-4">What the Device CANNOT Do:</h3>
              <ul className="space-y-2 text-ink-400">
                <li className="flex items-center gap-2">
                  <span className="text-error">✗</span>
                  Access host file system directly
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-error">✗</span>
                  Install software on the host
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-error">✗</span>
                  Access host network or peripherals
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-error">✗</span>
                  Bypass OS security prompts or authentication
                </li>
              </ul>
            </div>
          </section>

          {/* Why Hardware */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Why Hardware + USB?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card
                title="Physical Security Boundary"
                description="The agent runs on separate hardware. Even if compromised, it can only send keyboard/mouse input—not access files or network."
                badge="Security"
                badgeVariant="active"
              />
              <Card
                title="Zero Software Installation"
                description="No drivers, no agents, no permissions dialogs. The host sees only a keyboard and mouse."
                badge="UX"
                badgeVariant="active"
              />
              <Card
                title="Cross-Platform Universal"
                description="Works on any computer with USB. Windows, Mac, Linux, even some tablets and phones."
                badge="Compatibility"
                badgeVariant="active"
              />
              <Card
                title="Bring Your Own Agent"
                description="Plug into any computer and use your AI assistant. Hotels, libraries, shared workstations."
                badge="Portability"
                badgeVariant="active"
              />
            </div>
          </section>

          {/* Alternative Approaches */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Why Not Alternatives?</h2>
            <div className="space-y-6">
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <h3 className="font-medium text-ink-200 mb-2">Why Not Pure Software?</h3>
                <p className="text-ink-400 text-sm">
                  Software agents require installation and trust. They can access files, network, and system resources. 
                  Enterprise IT often blocks them. Hardware provides a natural security boundary.
                </p>
              </div>
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <h3 className="font-medium text-ink-200 mb-2">Why Not Browser Automation?</h3>
                <p className="text-ink-400 text-sm">
                  Browser automation (Selenium, Playwright) only works within browsers. It can't control native apps, 
                  system settings, or handle OS-level interactions. USB HID works everywhere.
                </p>
              </div>
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <h3 className="font-medium text-ink-200 mb-2">Why Not Local-Only?</h3>
                <p className="text-ink-400 text-sm">
                  Local-only agents need powerful hardware and can't leverage frontier models. Cloud AI provides 
                  better reasoning at the cost of latency. Hybrid approach offers best of both.
                </p>
              </div>
            </div>
          </section>

          {/* Human in the Loop */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Human-in-the-Loop</h2>
            <div className="prose-content">
              <p className="text-ink-300 leading-relaxed mb-4">
                The device should support both <strong className="text-ink-100">autonomous execution</strong> and 
                <strong className="text-ink-100"> human confirmation</strong> modes:
              </p>
              <ul className="space-y-3 text-ink-400">
                <li className="flex items-start gap-2">
                  <span className="text-signal-400 font-bold">→</span>
                  <span><strong className="text-ink-200">Autonomous:</strong> Agent performs actions immediately. Good for low-risk tasks like web browsing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-signal-400 font-bold">→</span>
                  <span><strong className="text-ink-200">Confirmation:</strong> Agent proposes actions, user approves. Required for destructive operations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-signal-400 font-bold">→</span>
                  <span><strong className="text-ink-200">Supervised:</strong> Agent asks for permission before each action. Most cautious mode.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Design Principles */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Design Principles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { principle: 'Zero Trust Host', desc: 'The device never trusts the host computer. All sensitive operations happen on-device or in the cloud.' },
                { principle: 'Explicit Consent', desc: 'Screen capture requires physical connection. User can unplug to immediately stop all access.' },
                { principle: 'Graceful Degradation', desc: 'If cloud is unavailable, fall back to local inference or read-only mode.' },
                { principle: 'Audit Everything', desc: 'All actions are logged with timestamps. User can review what the agent did.' },
                { principle: 'Minimal Capability', desc: 'Only provide the minimum capabilities needed. No file access, no network access to host.' },
                { principle: 'Fail Safe', desc: 'If something goes wrong, the device should stop rather than cause harm.' },
              ].map((item, i) => (
                <div key={i} className="bg-ink-900/30 rounded-lg p-4 border border-ink-800">
                  <h4 className="font-medium text-ink-200 mb-1">{item.principle}</h4>
                  <p className="text-sm text-ink-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Open Questions */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Open Questions</h2>
            <div className="space-y-4">
              {[
                'How to handle HDCP-protected content on screen?',
                'What latency is acceptable for responsive interaction?',
                'How to provision WiFi credentials securely?',
                'Should there be a companion mobile app?',
                'How to handle multi-monitor setups?',
              ].map((q, i) => (
                <div key={i} className="flex items-center gap-3 text-ink-400">
                  <span className="text-amber-400">?</span>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
