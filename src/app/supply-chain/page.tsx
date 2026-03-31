import { Navigation } from '../../components/Navigation'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'
import { Cpu, Package, Factory, Truck, AlertTriangle, CheckCircle } from 'lucide-react'

export default function SupplyChainPage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status="research" label="Buildability Analysis" />
            </div>
            <h1 className="text-display-md text-ink-100 mb-4">
              Supply Chain & Manufacturing
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Practical considerations for turning this concept into a real product: 
              components, sourcing, manufacturing, and logistics.
            </p>
          </header>

          {/* BOM Overview */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Bill of Materials (BOM)</h2>
            </div>
            
            <div className="bg-ink-900 rounded-xl border border-ink-800 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-ink-800">
                  <tr>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">Component</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">Specification</th>
                    <th className="text-right py-3 px-4 text-ink-400 font-medium">Est. Cost</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  <tr>
                    <td className="py-3 px-4 text-ink-200">MCU</td>
                    <td className="py-3 px-4 text-ink-400">RP2040 or ESP32-S3</td>
                    <td className="text-right py-3 px-4 text-ink-300">$4-5</td>
                    <td className="py-3 px-4 text-ink-400">Digikey, LCSC</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">HDMI Capture</td>
                    <td className="py-3 px-4 text-ink-400">USB Video Class device</td>
                    <td className="text-right py-3 px-4 text-ink-300">$12-18</td>
                    <td className="py-3 px-4 text-ink-400">AliExpress, OEM</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">WiFi Module</td>
                    <td className="py-3 px-4 text-ink-400">ESP8266 or built-in</td>
                    <td className="text-right py-3 px-4 text-ink-300">$2-4</td>
                    <td className="py-3 px-4 text-ink-400">LCSC</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">Secure Element</td>
                    <td className="py-3 px-4 text-ink-400">ATECC608 (optional)</td>
                    <td className="text-right py-3 px-4 text-ink-300">$1-2</td>
                    <td className="py-3 px-4 text-ink-400">Digikey</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">USB Connector</td>
                    <td className="py-3 px-4 text-ink-400">USB-C receptacle</td>
                    <td className="text-right py-3 px-4 text-ink-300">$0.50</td>
                    <td className="py-3 px-4 text-ink-400">LCSC</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">HDMI Connector</td>
                    <td className="py-3 px-4 text-ink-400">HDMI Type A receptacle</td>
                    <td className="text-right py-3 px-4 text-ink-300">$0.50</td>
                    <td className="py-3 px-4 text-ink-400">LCSC</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">PCB</td>
                    <td className="py-3 px-4 text-ink-400">4-layer, 50x30mm</td>
                    <td className="text-right py-3 px-4 text-ink-300">$1-2</td>
                    <td className="py-3 px-4 text-ink-400">JLCPCB, PCBWay</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">Enclosure</td>
                    <td className="py-3 px-4 text-ink-400">Plastic or aluminum</td>
                    <td className="text-right py-3 px-4 text-ink-300">$2-5</td>
                    <td className="py-3 px-4 text-ink-400">Custom mfg</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-ink-200">Assembly</td>
                    <td className="py-3 px-4 text-ink-400">SMT + Through-hole</td>
                    <td className="text-right py-3 px-4 text-ink-300">$3-5</td>
                    <td className="py-3 px-4 text-ink-400">Contract mfg</td>
                  </tr>
                  <tr className="bg-ink-800/50 font-semibold">
                    <td className="py-3 px-4 text-ink-100">Total BOM</td>
                    <td className="py-3 px-4 text-ink-400"></td>
                    <td className="text-right py-3 px-4 text-signal-400">$26-42</td>
                    <td className="py-3 px-4 text-ink-400"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Manufacturing Path */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Factory className="w-5 h-5 text-signal-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Manufacturing Path</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-active">v0</span>
                  <h3 className="font-medium text-ink-200">Prototyping</h3>
                </div>
                <p className="text-sm text-ink-400 mb-3">
                  Hand-assembled units using development boards and perfboard. 
                  Focus on functionality, not form factor.
                </p>
                <ul className="space-y-1 text-xs text-ink-500">
                  <li>• Raspberry Pi Pico + ESP8266</li>
                  <li>• Off-the-shelf capture card</li>
                  <li>• 3D printed enclosure</li>
                  <li>• Quantity: 5-10 units</li>
                </ul>
              </div>

              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-research">v1</span>
                  <h3 className="font-medium text-ink-200">Pilot Production</h3>
                </div>
                <p className="text-sm text-ink-400 mb-3">
                  Custom PCB design, professional assembly. 
                  Ready for developer kit sales.
                </p>
                <ul className="space-y-1 text-xs text-ink-500">
                  <li>• Custom 4-layer PCB</li>
                  <li>• JLCPCB assembly service</li>
                  <li>• Injection molded enclosure</li>
                  <li>• Quantity: 100-500 units</li>
                </ul>
              </div>

              <div className="bg-ink-900/50 rounded-lg p-5 border border-ink-800">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-archived">v2</span>
                  <h3 className="font-medium text-ink-200">Scale Production</h3>
                </div>
                <p className="text-sm text-ink-400 mb-3">
                  Contract manufacturing with full QC. 
                  Optimized for cost and reliability.
                </p>
                <ul className="space-y-1 text-xs text-ink-500">
                  <li>• Contract manufacturer</li>
                  <li>• ATE testing</li>
                  <li>• FCC/CE certification</li>
                  <li>• Quantity: 1000+ units</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Certification */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Certification Requirements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-semibold text-ink-100 mb-4">FCC Certification (US)</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>Required for all electronic devices sold in US</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>Testing at accredited lab (~$3-5K)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>Part 15 Subpart B (unintentional radiator)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>FCC ID label required on device</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h3 className="font-semibold text-ink-100 mb-4">CE Marking (EU)</h3>
                <ul className="space-y-2 text-sm text-ink-400">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>Required for sale in European Economic Area</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>EMC Directive 2014/30/EU</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>RoHS compliance required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <span>Declaration of Conformity required</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Risks */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h2 className="text-2xl font-semibold text-ink-100">Manufacturing Risks</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { risk: 'Component availability', mitigation: 'Multi-source components, maintain buffer stock' },
                { risk: 'Quality issues', mitigation: 'Clear QC specifications, ATE testing, factory audit' },
                { risk: 'Shipping delays', mitigation: 'Air freight option, multiple distribution centers' },
                { risk: 'Cost overruns', mitigation: 'Fixed-price contracts, 20% contingency budget' },
                { risk: 'Returns/defects', mitigation: 'Robust testing, clear warranty terms, repair service' },
                { risk: 'Scale mismatch', mitigation: 'Start small, validate demand before scaling' },
              ].map((item, i) => (
                <div key={i} className="bg-ink-900/30 rounded-lg p-4 border border-ink-800">
                  <div className="text-sm text-amber-400 mb-1">⚠ {item.risk}</div>
                  <div className="text-sm text-ink-400">→ {item.mitigation}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Manufacturing Timeline</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <div className="space-y-6">
                {[
                  { phase: 'PCB Design', duration: '4-6 weeks', status: 'planned' },
                  { phase: 'Prototype Build', duration: '2-3 weeks', status: 'planned' },
                  { phase: 'Design Iteration', duration: '4-6 weeks', status: 'planned' },
                  { phase: 'Pre-production', duration: '3-4 weeks', status: 'planned' },
                  { phase: 'Certification', duration: '6-8 weeks', status: 'planned' },
                  { phase: 'Production', duration: '4-6 weeks', status: 'planned' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-ink-800 flex items-center justify-center text-sm font-mono text-ink-400">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-ink-200">{item.phase}</div>
                      <div className="text-sm text-ink-500">{item.duration}</div>
                    </div>
                    <span className="badge badge-archived">{item.status}</span>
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
