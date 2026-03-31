import { Navigation } from '../../components/Navigation'
import { ArchitectureDiagram, SignalFlowDiagram } from '../../components/Diagram'
import { Card } from '../../components/Card'
import { StatusBadge } from '../../components/Status'

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navigation />
      <main className="lg:ml-64">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-display-md text-ink-100 mb-4">
              System Architecture
            </h1>
            <p className="text-xl text-ink-400 max-w-3xl">
              Deep systems architecture for the USB hardware agent, including data flow, 
              trust boundaries, and component integration.
            </p>
          </header>

          {/* High-Level Architecture */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">High-Level Architecture</h2>
            <ArchitectureDiagram />
          </section>

          {/* Signal Flow */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Signal Flow</h2>
            <SignalFlowDiagram />
          </section>

          {/* Component Details */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Component Details</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* HID Module */}
              <div className="card">
                <h3 className="text-lg font-semibold text-ink-100 mb-4">HID Module</h3>
                <p className="text-ink-400 text-sm mb-4">
                  Emulates USB Human Interface Device (keyboard and mouse) to inject input into the host computer.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Implementation</span>
                    <span className="text-ink-300">TinyUSB on RP2040</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Latency</span>
                    <span className="text-ink-300">&lt;10ms</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Modes</span>
                    <span className="text-ink-300">Keyboard + Mouse</span>
                  </div>
                </div>
              </div>

              {/* Screen Capture */}
              <div className="card">
                <h3 className="text-lg font-semibold text-ink-100 mb-4">Screen Capture</h3>
                <p className="text-ink-400 text-sm mb-4">
                  Captures host screen output through HDMI-to-USB capture card.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Resolution</span>
                    <span className="text-ink-300">1080p @ 30-60fps</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Latency</span>
                    <span className="text-ink-300">50-200ms</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Interface</span>
                    <span className="text-ink-300">UVC (USB Video Class)</span>
                  </div>
                </div>
              </div>

              {/* MCU Core */}
              <div className="card">
                <h3 className="text-lg font-semibold text-ink-100 mb-4">MCU Core</h3>
                <p className="text-ink-400 text-sm mb-4">
                  Main processor coordinating all functions. Runs firmware for HID, capture, and communication.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Primary Option</span>
                    <span className="text-ink-300">RP2040 ($4)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Alternative</span>
                    <span className="text-ink-300">ESP32-S3 ($5)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">RAM</span>
                    <span className="text-ink-300">264KB (RP2040)</span>
                  </div>
                </div>
              </div>

              {/* Wireless Module */}
              <div className="card">
                <h3 className="text-lg font-semibold text-ink-100 mb-4">Wireless Module</h3>
                <p className="text-ink-400 text-sm mb-4">
                  Connects device to cloud AI models for inference and reasoning.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">WiFi</span>
                    <span className="text-ink-300">802.11 b/g/n</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">BLE</span>
                    <span className="text-ink-300">5.0 (for setup)</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-500">Security</span>
                    <span className="text-ink-300">TLS 1.3</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Latency Budget */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Latency Budget</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-700">
                    <th className="text-left py-3 text-ink-400 font-medium">Stage</th>
                    <th className="text-right py-3 text-ink-400 font-medium">Typical</th>
                    <th className="text-right py-3 text-ink-400 font-medium">Worst Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  <tr>
                    <td className="py-3 text-ink-200">HDMI Capture</td>
                    <td className="text-right text-ink-400">50ms</td>
                    <td className="text-right text-ink-400">200ms</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Image Encoding</td>
                    <td className="text-right text-ink-400">20ms</td>
                    <td className="text-right text-ink-400">50ms</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Network Upload</td>
                    <td className="text-right text-ink-400">30ms</td>
                    <td className="text-right text-ink-400">100ms</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Cloud Inference</td>
                    <td className="text-right text-ink-400">50ms</td>
                    <td className="text-right text-ink-400">200ms</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">Response Download</td>
                    <td className="text-right text-ink-400">10ms</td>
                    <td className="text-right text-ink-400">50ms</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-ink-200">HID Injection</td>
                    <td className="text-right text-ink-400">5ms</td>
                    <td className="text-right text-ink-400">10ms</td>
                  </tr>
                  <tr className="border-t-2 border-ink-600 font-semibold">
                    <td className="py-3 text-ink-100">Total</td>
                    <td className="text-right text-signal-400">165ms</td>
                    <td className="text-right text-amber-400">610ms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Trust Boundary */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Trust Boundary Diagram</h2>
            <div className="bg-ink-900 rounded-xl p-8 border border-ink-800">
              <div className="grid grid-cols-3 gap-8">
                {/* Host Computer */}
                <div className="space-y-4">
                  <h3 className="font-medium text-ink-200 text-center">Host Computer</h3>
                  <div className="border-2 border-error/50 rounded-lg p-4 bg-error/5">
                    <div className="text-sm text-ink-400 space-y-2">
                      <div>• Untrusted environment</div>
                      <div>• No agent software</div>
                      <div>• May be compromised</div>
                    </div>
                  </div>
                </div>

                {/* USB Agent */}
                <div className="space-y-4">
                  <h3 className="font-medium text-ink-200 text-center">USB Agent Device</h3>
                  <div className="border-2 border-signal-500/50 rounded-lg p-4 bg-signal-500/5">
                    <div className="text-sm text-ink-400 space-y-2">
                      <div>• Trusted execution</div>
                      <div>• Attested firmware</div>
                      <div>• Encrypted storage</div>
                    </div>
                  </div>
                </div>

                {/* Cloud */}
                <div className="space-y-4">
                  <h3 className="font-medium text-ink-200 text-center">Cloud AI</h3>
                  <div className="border-2 border-amber-500/50 rounded-lg p-4 bg-amber-500/5">
                    <div className="text-sm text-ink-400 space-y-2">
                      <div>• Semi-trusted</div>
                      <div>• Receives screenshots</div>
                      <div>• Generates actions</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-ink-700 text-center text-sm text-ink-500">
                Data flows: Host Screen → Device → Cloud → Device → Host HID
              </div>
            </div>
          </section>

          {/* Prototype Architecture */}
          <section>
            <h2 className="text-2xl font-semibold text-ink-100 mb-6">Prototype v1 Architecture</h2>
            <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
              <h3 className="font-medium text-ink-200 mb-4">Hardware Stack (BOM ~$30)</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-400">Raspberry Pi Pico (RP2040)</span>
                  <span className="text-ink-300">$4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-400">HDMI to USB Capture Card</span>
                  <span className="text-ink-300">$15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-400">ESP8266 WiFi Module</span>
                  <span className="text-ink-300">$3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-400">CH340 USB-Serial</span>
                  <span className="text-ink-300">$2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-400">Misc (PCB, connectors, case)</span>
                  <span className="text-ink-300">$6</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t border-ink-700">
                  <span className="text-ink-200">Total BOM</span>
                  <span className="text-signal-400">~$30</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
