import { ArrowDown, ArrowRight, Box, Shield, Cloud, Monitor, Cpu, Wifi, Eye, Keyboard } from 'lucide-react'

export function ArchitectureDiagram() {
  return (
    <div className="bg-ink-900 rounded-xl p-8 border border-ink-800 overflow-x-auto">
      {/* Top Level - User */}
      <div className="flex justify-center mb-8">
        <div className="diagram-box flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-signal-500/20 flex items-center justify-center">
            <Eye className="w-5 h-5 text-signal-400" />
          </div>
          <div>
            <div className="font-semibold text-ink-100">Host Computer</div>
            <div className="text-xs text-ink-500">Target Device</div>
          </div>
        </div>
      </div>

      {/* Connection */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-col items-center">
          <div className="h-8 w-px bg-ink-700" />
          <div className="px-3 py-1 rounded bg-amber-500/20 text-amber-400 text-xs font-mono mb-2">
            USB-C Port
          </div>
          <div className="h-8 w-px bg-ink-700" />
        </div>
      </div>

      {/* USB Agent Device */}
      <div className="bg-ink-800/50 rounded-xl p-6 border-2 border-signal-500/30 max-w-3xl mx-auto mb-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-signal-500/10 text-signal-400">
            <Box className="w-5 h-5" />
            <span className="font-semibold">USB Hardware Agent</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* HID Module */}
          <div className="diagram-box text-center">
            <Keyboard className="w-6 h-6 mx-auto mb-2 text-amber-400" />
            <div className="text-sm font-medium text-ink-200">HID Module</div>
            <div className="text-xs text-ink-500 mt-1">Keyboard/Mouse Injection</div>
          </div>

          {/* Screen Capture */}
          <div className="diagram-box text-center">
            <Eye className="w-6 h-6 mx-auto mb-2 text-signal-400" />
            <div className="text-sm font-medium text-ink-200">Screen Capture</div>
            <div className="text-xs text-ink-500 mt-1">HDMI → USB Bridge</div>
          </div>

          {/* MCU */}
          <div className="diagram-box text-center">
            <Cpu className="w-6 h-6 mx-auto mb-2 text-purple-400" />
            <div className="text-sm font-medium text-ink-200">MCU Core</div>
            <div className="text-xs text-ink-500 mt-1">RP2040 / ESP32</div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-ink-700">
          <div className="flex items-center justify-center gap-2 text-ink-400">
            <Wifi className="w-4 h-4" />
            <span className="text-sm">Wireless Module (WiFi/BLE)</span>
          </div>
        </div>
      </div>

      {/* Connection to Cloud */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-col items-center">
          <div className="h-8 w-px bg-ink-700" />
          <ArrowDown className="w-4 h-4 text-ink-600" />
          <div className="h-4 w-px bg-ink-700" />
        </div>
      </div>

      {/* Cloud Layer */}
      <div className="flex justify-center gap-6">
        <div className="diagram-box flex items-center gap-3">
          <Cloud className="w-5 h-5 text-signal-400" />
          <div>
            <div className="text-sm font-medium text-ink-200">Cloud Models</div>
            <div className="text-xs text-ink-500">Claude / GPT / Gemini</div>
          </div>
        </div>
        <div className="diagram-box flex items-center gap-3">
          <Shield className="w-5 h-5 text-success" />
          <div>
            <div className="text-sm font-medium text-ink-200">Security Layer</div>
            <div className="text-xs text-ink-500">Attestation / Consent</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SignalFlowDiagram() {
  return (
    <div className="bg-ink-900 rounded-xl p-6 border border-ink-800">
      <div className="text-sm font-mono text-ink-400 mb-4">Signal Flow</div>
      
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
        {[
          { label: 'Screen', icon: Monitor },
          { label: 'HDMI Capture', icon: Eye },
          { label: 'MCU Process', icon: Cpu },
          { label: 'WiFi TX', icon: Wifi },
          { label: 'Cloud AI', icon: Cloud },
          { label: 'HID Inject', icon: Keyboard },
        ].map((item, i, arr) => (
          <div key={item.label} className="flex items-center gap-4">
            <div className="flex flex-col items-center min-w-[80px]">
              <div className="w-12 h-12 rounded-lg bg-ink-800 flex items-center justify-center mb-2">
                <item.icon className="w-5 h-5 text-signal-400" />
              </div>
              <span className="text-xs text-ink-400 text-center">{item.label}</span>
            </div>
            {i < arr.length - 1 && (
              <ArrowRight className="w-4 h-4 text-ink-600 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-ink-800">
        <div className="flex items-center gap-4 text-xs text-ink-500">
          <span>Typical latency: <strong className="text-ink-300">150-500ms</strong></span>
          <span>•</span>
          <span>Frame rate: <strong className="text-ink-300">30-60 FPS</strong></span>
          <span>•</span>
          <span>Resolution: <strong className="text-ink-300">1080p</strong></span>
        </div>
      </div>
    </div>
  )
}
