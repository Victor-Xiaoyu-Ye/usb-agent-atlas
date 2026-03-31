export interface Competitor {
  name: string
  company: string
  layer: 'software' | 'hardware' | 'cloud' | 'hybrid'
  description: string
  strengths: string
  weaknesses: string
  lessons: string
  pricing: string
  capabilities: string[]
  privacy: string
  lastUpdated: string
}

export const competitors: Competitor[] = [
  {
    name: 'HIDAgent',
    company: 'Carnegie Mellon University',
    layer: 'hardware',
    description: 'Open-source hardware/software toolkit enabling UI agents to operate HID-compatible computing systems by emulating physical keyboard and mouse.',
    strengths: 'Academic rigor, cross-platform, open source, hardware cost < $30, zero software installation on target device.',
    weaknesses: 'Research prototype, no commercial support, requires assembly, latency overhead from HDMI capture.',
    lessons: 'Proves viability of hardware-based approach. USB-HID path is sound. Latency budget ~500ms acceptable for most tasks.',
    pricing: 'Free (open source), BOM <$30',
    capabilities: ['Screen Capture', 'HID Injection', 'Cross-Platform'],
    privacy: 'Can run fully local with Gemma:27b. Cloud optional.',
    lastUpdated: '2026-03-31',
  },
  {
    name: 'Claude Computer Use',
    company: 'Anthropic',
    layer: 'cloud',
    description: 'API-based computer control through Claude 3.5 Sonnet. Provides screenshot analysis and mouse/keyboard control actions.',
    strengths: 'State-of-the-art reasoning, well-documented API, no hardware needed.',
    weaknesses: 'Requires target device to run agent software, no hardware isolation, high API costs for frequent use.',
    lessons: 'Cloud models are now capable enough for general UI understanding. But software-only approach limits deployment scenarios.',
    pricing: '$3/1K input tokens, $15/1K output tokens',
    capabilities: ['Screen Capture', 'Cloud AI'],
    privacy: 'Screenshots sent to Anthropic cloud. Enterprise agreements available.',
    lastUpdated: '2026-03-30',
  },
  {
    name: 'OpenAI Operator',
    company: 'OpenAI',
    layer: 'software',
    description: 'AI assistant that can operate web browsers to complete tasks. Based on Computer-Using Agent (CUA) model.',
    strengths: 'Strong brand, integrated with ChatGPT Pro, handles web tasks well.',
    weaknesses: 'Browser-only, limited to Pro tier ($200/mo), no hardware component.',
    lessons: 'Web-only is insufficient for full computer control. Hardware isolation is valuable.',
    pricing: '$200/month (Pro tier)',
    capabilities: ['Screen Capture', 'Cloud AI'],
    privacy: 'All actions processed through OpenAI cloud.',
    lastUpdated: '2026-03-28',
  },
  {
    name: 'Gemini Computer Use',
    company: 'Google',
    layer: 'cloud',
    description: 'Google\'s implementation of computer use through Gemini 2.5 Pro. Similar to Claude\'s approach.',
    strengths: 'Excellent multimodal capabilities, strong benchmark performance, competitive pricing.',
    weaknesses: 'Same software-only limitations as Claude. Requires local agent software.',
    lessons: 'Multiple viable cloud providers exist. Avoiding vendor lock-in is important.',
    pricing: '$1.25/1M input tokens, $5/1M output tokens (Flash)',
    capabilities: ['Screen Capture', 'Cloud AI'],
    privacy: 'Data processed through Google Cloud.',
    lastUpdated: '2026-03-30',
  },
  {
    name: 'Rabbit R1',
    company: 'Rabbit Inc.',
    layer: 'hardware',
    description: 'Handheld AI device with screen and camera. Uses "Large Action Model" to perform tasks through app APIs.',
    strengths: 'Consumer-ready hardware, strong launch marketing, venture backing.',
    weaknesses: 'Not designed for computer control, limited capabilities, sold as standalone device not computer peripheral.',
    lessons: 'Hardware AI devices are fundable. But standalone vs peripheral positioning matters. R1\'s failure to deliver on promises shows execution risk.',
    pricing: '$199 device + subscription',
    capabilities: ['Cloud AI'],
    privacy: 'Camera always on device. Tasks processed through cloud.',
    lastUpdated: '2026-03-25',
  },
  {
    name: 'Humane AI Pin',
    company: 'Humane (acquired by HP)',
    layer: 'hardware',
    description: 'Wearable AI device with laser projection display. Attempted to replace smartphone functions.',
    strengths: 'Innovative form factor, strong design, ambitious vision.',
    weaknesses: 'Failed commercially, poor battery life, unreliable software, acquired for IP value.',
    lessons: 'Hardware alone is insufficient without compelling use cases. Execution quality matters as much as concept. HP acquisition suggests enterprise/PC angle.',
    pricing: '$699 + subscription (discontinued)',
    capabilities: ['Cloud AI'],
    privacy: 'Always-on microphone and camera.',
    lastUpdated: '2026-03-20',
  },
  {
    name: 'useHID',
    company: 'Open Source (jiusanzhou)',
    layer: 'software',
    description: 'Cross-platform virtual HID device library for AI agents. Rust-based with Python/Node/Go bindings.',
    strengths: 'Excellent API design, multi-language support, active development, agent-ready JSON interface.',
    weaknesses: 'Software-only, requires target device access, no hardware component.',
    lessons: 'Agent-ready APIs are valuable. Rust provides good foundation for reliability.',
    pricing: 'Free (MIT license)',
    capabilities: ['HID Injection', 'Screen Capture'],
    privacy: 'Runs locally. No external services.',
    lastUpdated: '2026-03-28',
  },
  {
    name: 'UI.Vision',
    company: 'a9t9 Software',
    layer: 'software',
    description: 'Desktop automation tool using computer vision. Browser extension and desktop app.',
    strengths: 'Mature, cross-platform, visual scripting, free tier available.',
    weaknesses: 'Not AI-native, requires installation, limited to specific automation patterns.',
    lessons: 'Visual automation has strong use cases. But needs AI integration for true agentic behavior.',
    pricing: 'Free basic, Pro from $59/year',
    capabilities: ['Screen Capture', 'HID Injection'],
    privacy: 'Runs locally.',
    lastUpdated: '2026-03-15',
  },
  {
    name: 'TeamViewer/AnyDesk',
    company: 'TeamViewer AG / AnyDesk Software',
    layer: 'software',
    description: 'Remote desktop solutions for IT support. Allow controlling remote computers.',
    strengths: 'Enterprise proven, low latency, cross-platform, well-understood security model.',
    weaknesses: 'Requires software on both ends, not AI-powered, designed for human operators.',
    lessons: 'Enterprise IT is comfortable with remote control paradigm. Security model is well understood.',
    pricing: 'Business from $59/month',
    capabilities: ['Screen Capture', 'HID Injection', 'Cross-Platform'],
    privacy: 'End-to-end encrypted.',
    lastUpdated: '2026-03-10',
  },
]

export function getCompetitorsByLayer(): Record<string, Competitor[]> {
  const layers: Record<string, Competitor[]> = {}
  for (const comp of competitors) {
    if (!layers[comp.layer]) {
      layers[comp.layer] = []
    }
    layers[comp.layer].push(comp)
  }
  return layers
}

export const competitorInsights = [
  {
    title: 'Hardware isolation is valuable',
    content: 'HIDAgent proves that hardware-based approach works and provides security benefits. Users trust a physical device more than software.',
  },
  {
    title: 'Cloud AI is ready',
    content: 'Claude, GPT-4, Gemini all have sufficient vision understanding for UI tasks. The AI capability gap is closed.',
  },
  {
    title: 'Latency matters',
    content: 'Users notice latency above 500ms. Local inference or optimized pipelines are needed for responsive interaction.',
  },
  {
    title: 'Software-only is limiting',
    content: 'All current solutions require installing software on the target. This excludes many enterprise and security-sensitive scenarios.',
  },
  {
    title: 'Consumer hardware is hard',
    content: 'Rabbit R1 and Humane Pin show that making consumer hardware is difficult. Focus on specific use cases rather than broad consumer appeal.',
  },
]
