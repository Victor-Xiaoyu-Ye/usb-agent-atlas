export interface RoadmapPhase {
  id: string
  name: string
  status: 'completed' | 'current' | 'upcoming'
  description: string
  goals: string[]
  openQuestions: string[]
  exitCriteria: string[]
  dependencies: string[]
  risks: string[]
  timeline: string
}

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'thesis',
    name: 'Thesis Formation',
    status: 'completed',
    description: 'Define the core hypothesis: a USB hardware agent can provide useful computer control with strong security properties.',
    goals: [
      'Articulate the value proposition',
      'Identify key differentiators',
      'Survey competitive landscape',
      'Define success metrics',
    ],
    openQuestions: [],
    exitCriteria: [
      'Thesis document complete',
      'Competitor analysis done',
      'Initial market hypothesis formed',
    ],
    dependencies: [],
    risks: ['Thesis may not survive contact with reality'],
    timeline: 'Completed Q1 2026',
  },
  {
    id: 'exploration',
    name: 'Technical Exploration',
    status: 'current',
    description: 'Deep-dive into enabling technologies: USB HID, screen capture, wireless communication, and cloud AI integration.',
    goals: [
      'Understand USB HID implementation',
      'Evaluate screen capture options',
      'Test cloud AI APIs for UI understanding',
      'Build proof-of-concept with existing hardware',
    ],
    openQuestions: [
      'What latency is acceptable?',
      'Which MCU is best suited?',
      'How to handle HDCP content?',
    ],
    exitCriteria: [
      'Working prototype on bench',
      'Latency budget measured',
      'MCU selection finalized',
      'Screen capture path validated',
    ],
    dependencies: ['thesis'],
    risks: [
      'Latency may be too high',
      'Power budget constraints',
      'OS compatibility issues',
    ],
    timeline: 'Q2 2026',
  },
  {
    id: 'prototype-v0',
    name: 'Prototype v0',
    status: 'upcoming',
    description: 'First integrated hardware prototype using development boards and off-the-shelf components.',
    goals: [
      'Integrate MCU, capture card, WiFi module',
      'Basic firmware for HID injection',
      'Simple API for cloud model integration',
      'Test on multiple operating systems',
    ],
    openQuestions: [
      'What enclosure to use?',
      'How to handle provisioning?',
    ],
    exitCriteria: [
      'Device boots and connects to WiFi',
      'Can capture screen at 30fps',
      'Can inject keyboard/mouse input',
      'Tested on Windows, macOS, Linux',
    ],
    dependencies: ['exploration'],
    risks: [
      'Integration complexity',
      'Power issues',
    ],
    timeline: 'Q3 2026',
  },
  {
    id: 'prototype-v1',
    name: 'Prototype v1',
    status: 'upcoming',
    description: 'Refined prototype with custom PCB, improved firmware, and user-facing software.',
    goals: [
      'Custom PCB design',
      'Robust firmware with OTA updates',
      'User configuration interface',
      'Security attestation prototype',
    ],
    openQuestions: [
      'PCB manufacturing partner?',
      'Firmware update mechanism?',
    ],
    exitCriteria: [
      'Custom PCB working',
      'OTA updates functional',
      'Security attestation demonstrated',
      'Beta testing program defined',
    ],
    dependencies: ['prototype-v0'],
    risks: [
      'PCB design errors',
      'Manufacturing delays',
    ],
    timeline: 'Q4 2026',
  },
  {
    id: 'alpha',
    name: 'Internal Alpha',
    status: 'upcoming',
    description: 'Internal testing with team members. Focus on reliability and edge cases.',
    goals: [
      'Deploy to internal testers',
      'Gather usage data',
      'Identify bugs and edge cases',
      'Refine user experience',
    ],
    openQuestions: [],
    exitCriteria: [
      '10+ internal testers',
      '99% uptime',
      'Critical bugs resolved',
      'User feedback collected',
    ],
    dependencies: ['prototype-v1'],
    risks: [
      'Unexpected use cases',
      'Reliability issues',
    ],
    timeline: 'Q1 2027',
  },
  {
    id: 'pilot',
    name: 'Trusted Pilot',
    status: 'upcoming',
    description: 'External pilot with selected partners under NDA. Focus on real-world validation.',
    goals: [
      'Deploy to external partners',
      'Validate security model',
      'Test in enterprise environments',
      'Gather pricing feedback',
    ],
    openQuestions: [
      'Who are pilot partners?',
      'What support model to offer?',
    ],
    exitCriteria: [
      '5+ external pilot users',
      'Security audit passed',
      'Enterprise IT approval',
      'Pricing validated',
    ],
    dependencies: ['alpha'],
    risks: [
      'Enterprise IT resistance',
      'Security concerns',
    ],
    timeline: 'Q2 2027',
  },
  {
    id: 'devkit',
    name: 'Developer Kit',
    status: 'upcoming',
    description: 'Public developer kit for early adopters and developers.',
    goals: [
      'Public documentation',
      'Developer API',
      'Community building',
      'Open source components',
    ],
    openQuestions: [],
    exitCriteria: [
      'Public documentation complete',
      'Developer API stable',
      'Community forum active',
      '100+ developers signed up',
    ],
    dependencies: ['pilot'],
    risks: [
      'Developer interest unclear',
      'Support burden',
    ],
    timeline: 'Q3 2027',
  },
  {
    id: 'launch',
    name: 'Commercial Launch',
    status: 'upcoming',
    description: 'Full commercial launch with sales, marketing, and support infrastructure.',
    goals: [
      'Manufacturing at scale',
      'Sales and distribution',
      'Customer support',
      'Marketing campaign',
    ],
    openQuestions: [],
    exitCriteria: [
      'Inventory available',
      'Sales channels active',
      'Support team operational',
      'First 1000 customers',
    ],
    dependencies: ['devkit'],
    risks: [
      'Manufacturing quality',
      'Market demand uncertainty',
    ],
    timeline: 'Q4 2027',
  },
]

export function getCurrentPhase(): RoadmapPhase {
  return roadmapPhases.find(p => p.status === 'current') || roadmapPhases[0]
}
