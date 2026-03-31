export interface ResearchTopic {
  id: string
  title: string
  category: string
  summary: string
  questions: string[]
  options: string[]
  tradeoffs: string
  blockers: string[]
  nextSteps: string[]
  references: { title: string; url: string }[]
  lastUpdated: string
  confidence: number
  status: 'active' | 'research' | 'blocked' | 'archived'
}

export const researchTopics: ResearchTopic[] = [
  {
    id: 'usb-hid',
    title: 'USB HID Device Classes',
    category: 'Hardware Interface',
    summary: 'Human Interface Device (HID) class is the primary mechanism for keyboard and mouse injection. Understanding the USB HID specification is foundational to this project.',
    questions: [
      'How to implement a composite HID device (keyboard + mouse)?',
      'What are the USB descriptor requirements?',
      'How to handle host OS enumeration differences?',
    ],
    options: [
      'RP2040 with TinyUSB stack',
      'ESP32-S2/S3 with built-in USB OTG',
      'Dedicated USB controller IC (e.g., CH376)',
    ],
    tradeoffs: 'RP2040 offers best ecosystem support; ESP32-S3 adds wireless but has less mature USB stack.',
    blockers: ['Boot keyboard support on some BIOS/firmware', 'Security prompts on modern OS'],
    nextSteps: ['Prototype with RP2040 Pico', 'Test on multiple OS platforms'],
    references: [
      { title: 'USB HID Specification 1.11', url: 'https://www.usb.org/document-library/hid-class-specification-111' },
      { title: 'TinyUSB Documentation', url: 'https://docs.tinyusb.org/' },
    ],
    lastUpdated: '2026-03-30',
    confidence: 85,
    status: 'active',
  },
  {
    id: 'screen-capture',
    title: 'Screen Streaming Paths',
    category: 'Vision Pipeline',
    summary: 'Capturing screen output from the host computer is essential for visual state understanding. Multiple approaches exist with different latency and compatibility tradeoffs.',
    questions: [
      'HDMI capture vs USB-C display alternate mode?',
      'What resolution and frame rate are acceptable?',
      'How to handle HDCP-protected content?',
    ],
    options: [
      'HDMI capture card (USB 3.0) - universal compatibility',
      'USB-C Alt Mode + capture - single cable solution',
      'Software agent on host - lowest latency but requires installation',
    ],
    tradeoffs: 'Hardware capture is OS-agnostic but adds $15-30 BOM cost and 50-200ms latency. Software agent is fastest but breaks the "zero-install" promise.',
    blockers: ['HDCP handling for protected content', 'Resolution negotiation with host'],
    nextSteps: ['Benchmark HDMI capture latency', 'Test cheap capture cards from AliExpress'],
    references: [
      { title: 'Elgato Cam Link benchmarks', url: 'https://help.elgato.com/' },
      { title: 'Linux USB Video Class (UVC) drivers', url: 'https://www.kernel.org/doc/html/latest/media/usb-drivers.html' },
    ],
    lastUpdated: '2026-03-28',
    confidence: 70,
    status: 'research',
  },
  {
    id: 'wireless-arch',
    title: 'Wireless Networking Architecture',
    category: 'Connectivity',
    summary: 'The device must connect to cloud models for AI inference. WiFi is the primary path; cellular is a potential future option.',
    questions: [
      'WiFi-only vs WiFi+BLE vs Cellular?',
      'How to handle authentication and provisioning?',
      'What about offline/local fallback?',
    ],
    options: [
      'ESP32-S3 (WiFi + BLE) - integrated solution',
      'RP2040 + ESP8266/ESP32 - flexible pairing',
      'Nordic nRF91 series - cellular option',
    ],
    tradeoffs: 'ESP32-S3 offers best integration but limits MCU choice. Separate modules add complexity but preserve flexibility.',
    blockers: ['WiFi provisioning UX', 'Enterprise network compatibility'],
    nextSteps: ['Prototype with ESP32-S3', 'Research WiFi provisioning protocols'],
    references: [
      { title: 'ESP32-S3 Technical Reference', url: 'https://www.espressif.com/sites/default/files/documentation/esp32-s3_technical_reference_manual_en.pdf' },
    ],
    lastUpdated: '2026-03-25',
    confidence: 75,
    status: 'active',
  },
  {
    id: 'latency-budget',
    title: 'Latency Budget Analysis',
    category: 'Performance',
    summary: 'End-to-end latency is critical for usable interaction. Target budget: 200-500ms for a complete action loop.',
    questions: [
      'What latency is acceptable for different use cases?',
      'Where are the bottlenecks?',
      'Can we parallelize screen capture and inference?',
    ],
    options: [
      'Conservative: 500ms budget',
      'Aggressive: 200ms budget with local inference',
      'Adaptive: Varies by task complexity',
    ],
    tradeoffs: 'Lower latency requires local inference (higher BOM) or specialized cloud endpoints (higher cost). Conservative budget works with commodity hardware.',
    blockers: ['Network latency variance', 'Screen capture frame rate'],
    nextSteps: ['Measure each pipeline stage', 'Create latency dashboard'],
    references: [
      { title: 'HCI research on interaction latency', url: 'https://dl.acm.org/' },
    ],
    lastUpdated: '2026-03-20',
    confidence: 60,
    status: 'research',
  },
  {
    id: 'trust-attestation',
    title: 'Trust & Attestation',
    category: 'Security',
    summary: 'Users must trust that the hardware agent is authentic and not compromised. Cryptographic attestation is essential.',
    questions: [
      'How to prove device identity to the host?',
      'How to ensure firmware integrity?',
      'What threat model are we defending against?',
    ],
    options: [
      'Hardware secure element (ATECC608)',
      'Software-based attestation',
      'Cloud-mediated certificate chain',
    ],
    tradeoffs: 'Secure element adds $1-2 BOM cost but provides robust guarantees. Software attestation is weaker but cheaper.',
    blockers: ['Key provisioning logistics', 'Revocation mechanism'],
    nextSteps: ['Evaluate ATECC608 integration', 'Design attestation protocol'],
    references: [
      { title: 'AWS IoT Device Defender', url: 'https://aws.amazon.com/iot-device-defender/' },
      { title: 'HIDAgent security model', url: 'https://github.com/CMUBigLab/hidagent' },
    ],
    lastUpdated: '2026-03-15',
    confidence: 50,
    status: 'research',
  },
  {
    id: 'mcu-selection',
    title: 'MCU/SoC Selection',
    category: 'Hardware',
    summary: 'The choice of microcontroller determines capabilities, power consumption, and development experience.',
    questions: [
      'RP2040, ESP32-S3, or custom design?',
      'Dual-core requirement?',
      'Memory requirements for image processing?',
    ],
    options: [
      'RP2040 - $4, excellent software support, needs companion WiFi',
      'ESP32-S3 - $5, integrated WiFi, weaker USB stack',
      'STM32U5 - $8, best power efficiency, enterprise features',
    ],
    tradeoffs: 'RP2040 has best documentation and TinyUSB support. ESP32-S3 is more integrated but USB stack is less mature.',
    blockers: ['Pin count constraints for all features', 'Power budget with WiFi active'],
    nextSteps: ['Build prototypes with both RP2040 and ESP32-S3', 'Compare power consumption'],
    references: [
      { title: 'RP2040 Datasheet', url: 'https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf' },
      { title: 'ESP32-S3 Datasheet', url: 'https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf' },
    ],
    lastUpdated: '2026-03-30',
    confidence: 80,
    status: 'active',
  },
  {
    id: 'power-constraints',
    title: 'Power Constraints',
    category: 'Hardware',
    summary: 'USB ports provide limited power (500mA at 5V for USB 2.0). Power budget must account for MCU, WiFi, and capture card.',
    questions: [
      'Can we stay within 500mA USB 2.0 spec?',
      'USB-C PD negotiation for higher power?',
      'Battery fallback for always-on use?',
    ],
    options: [
      'USB 2.0 power only - challenging but universal',
      'USB-C PD (up to 100W available) - requires negotiation',
      'Internal battery - adds complexity and cost',
    ],
    tradeoffs: 'Staying within USB 2.0 limits ensures compatibility but constrains features. USB-C PD enables more capable hardware but reduces device compatibility.',
    blockers: ['WiFi peak current draw', 'Capture card power requirements'],
    nextSteps: ['Measure actual power consumption', 'Design power budget spreadsheet'],
    references: [
      { title: 'USB Power Delivery Specification', url: 'https://www.usb.org/documents/usb-power-delivery' },
    ],
    lastUpdated: '2026-03-22',
    confidence: 65,
    status: 'research',
  },
  {
    id: 'os-integration',
    title: 'OS Integration & Permissions',
    category: 'Software',
    summary: 'Different operating systems have different security models for USB devices. Understanding these is crucial for seamless user experience.',
    questions: [
      'How does each OS handle new HID devices?',
      'What prompts or warnings appear?',
      'Accessibility API access requirements?',
    ],
    options: [
      'Pure HID - works everywhere, no prompts',
      'HID + custom USB class - may require drivers',
      'Software companion app - full control but requires installation',
    ],
    tradeoffs: 'Pure HID is most portable but limits capabilities. Companion app enables richer features but adds friction.',
    blockers: ['macOS Gatekeeper warnings', 'Windows SmartScreen', 'Linux udev rules'],
    nextSteps: ['Test on macOS, Windows, Linux', 'Document OS-specific behaviors'],
    references: [
      { title: 'HIDAgent OS compatibility notes', url: 'https://github.com/CMUBigLab/hidagent' },
    ],
    lastUpdated: '2026-03-28',
    confidence: 70,
    status: 'active',
  },
]

export function getTopicsByCategory(): Record<string, ResearchTopic[]> {
  const categories: Record<string, ResearchTopic[]> = {}
  for (const topic of researchTopics) {
    if (!categories[topic.category]) {
      categories[topic.category] = []
    }
    categories[topic.category].push(topic)
  }
  return categories
}
