import { FeedItem } from '@/components/Feed'

export const feedItems: FeedItem[] = [
  {
    id: '1',
    title: 'HIDAgent Toolkit Released by CMU',
    summary: 'Carnegie Mellon University researchers released HIDAgent, an open-source hardware/software toolkit enabling UI agents to operate any HID-compatible device through physical keyboard and mouse emulation.',
    source: 'arXiv',
    sourceUrl: 'https://arxiv.org/abs/2602.00492',
    category: 'research',
    date: '2026-01-31',
    isBreaking: true,
  },
  {
    id: '2',
    title: 'Google Gemini 2.5 Computer Use Launch',
    summary: 'Google enters the computer use arena with Gemini 2.5, offering competitive benchmarks against Claude and enabling AI agents to interact with GUI interfaces.',
    source: 'Google AI Blog',
    sourceUrl: 'https://ai.google.dev/gemini-api/docs/computer-use',
    category: 'technology',
    date: '2025-10-11',
    isBreaking: true,
  },
  {
    id: '3',
    title: 'OpenAI Operator Available to Pro Users',
    summary: 'OpenAI releases Operator, a browser-based AI agent that can perform tasks like booking restaurants and filling forms. Available only to US Pro users at $200/month.',
    source: 'OpenAI Blog',
    category: 'technology',
    date: '2025-01-24',
  },
  {
    id: '4',
    title: 'Humane AI Pin Acquisition by HP',
    summary: 'HP acquires Humane\'s assets for $116M after the AI Pin\'s commercial failure. Signals potential enterprise/PC direction for AI hardware.',
    source: 'TechCrunch',
    category: 'funding',
    date: '2025-02-20',
  },
  {
    id: '5',
    title: 'USB-IF Updates USB4 v2 Specification',
    summary: 'USB4 v2 promises 80Gbps bidirectional bandwidth, enabling new possibilities for high-bandwidth peripherals like AI devices.',
    source: 'USB-IF',
    category: 'technology',
    date: '2025-09-15',
  },
  {
    id: '6',
    title: 'EU AI Act Enforcement Begins',
    summary: 'European Union begins enforcing AI Act provisions, including requirements for AI systems that interact with users. Implications for AI agents.',
    source: 'EU Commission',
    category: 'regulation',
    date: '2025-08-01',
  },
  {
    id: '7',
    title: 'Anthropic Computer Use API General Availability',
    summary: 'Anthropic announces general availability of Computer Use API for Claude 3.5 Sonnet, with improved stability and expanded documentation.',
    source: 'Anthropic',
    category: 'technology',
    date: '2024-10-22',
  },
  {
    id: '8',
    title: 'Raspberry Pi Pico 2 Released with RP2350',
    summary: 'New Raspberry Pi Pico 2 features RP2350 chip with improved performance and security features, relevant for hardware agent prototypes.',
    source: 'Raspberry Pi',
    category: 'technology',
    date: '2024-08-08',
  },
  {
    id: '9',
    title: 'AI Hardware Market Reaches $86B',
    summary: 'Global AI hardware market size estimated at $86.79 billion in 2024, projected to reach $691 billion by 2033 according to Grand View Research.',
    source: 'Grand View Research',
    category: 'funding',
    date: '2025-03-15',
  },
]

export function getRecentFeed(days: number = 30): FeedItem[] {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  return feedItems
    .filter(item => new Date(item.date) >= cutoff)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
