# USB Agent Atlas - Maintenance Guide for AI Agents

This document provides instructions for AI agents to maintain and update this website.

## Website Overview

**USB Agent Atlas** is a research atlas and living knowledge space for a frontier hardware-agent project. The website serves as:

1. A flagship thematic research site for the USB hardware-agent thesis
2. A private/public knowledge base
3. A continuously updated intelligence dashboard
4. A high-end public-facing presentation layer
5. A long-lived project memory system

## Project Structure

```
/workspace/usb-agent-atlas/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage
│   │   ├── thesis/             # Core thesis page
│   │   ├── research/           # Research atlas
│   │   ├── architecture/       # System architecture
│   │   ├── competitors/        # Competitor intelligence
│   │   ├── venture/            # Commercialization
│   │   ├── security/           # Security & compliance
│   │   ├── supply-chain/       # Manufacturing
│   │   ├── roadmap/            # Development roadmap
│   │   ├── feed/               # Intelligence feed
│   │   └── archive/            # Project memory
│   ├── components/             # React components
│   └── data/                   # Static data files
│       ├── research.ts         # Research topics
│       ├── competitors.ts      # Competitor data
│       ├── feed.ts             # Feed items
│       └── roadmap.ts          # Roadmap phases
├── public/                     # Static assets
└── package.json
```

## Update Schedule

### Daily Updates (Intelligence Feed)
- **File**: `src/data/feed.ts`
- **What to update**: Add new items to `feedItems` array
- **Sources to monitor**:
  - arXiv CS (arxiv.org/list/cs.AI/recent)
  - Anthropic Blog (anthropic.com/news)
  - OpenAI Blog (openai.com/blog)
  - Google AI Blog (ai.googleblog.com)
  - USB-IF Announcements (usb.org)
  - Tech news (TechCrunch, The Verge)

### Weekly Updates (Competitors)
- **File**: `src/data/competitors.ts`
- **What to update**: 
  - Add new competitors
  - Update pricing information
  - Add new capabilities
  - Update `lastUpdated` dates

### Monthly Updates (Research)
- **File**: `src/data/research.ts`
- **What to update**:
  - Confidence levels
  - Status changes (active → research → completed)
  - Add new findings to references
  - Update blockers and next steps

### As Needed (Roadmap)
- **File**: `src/data/roadmap.ts`
- **What to update**:
  - Phase status changes
  - Completed exit criteria
  - New open questions
  - Updated timelines

## How to Add Content

### Adding a Feed Item
```typescript
{
  id: 'unique-id',
  title: 'News Title',
  summary: 'Brief summary of the news...',
  source: 'Source Name',
  sourceUrl: 'https://source-url.com',
  category: 'technology' | 'competitor' | 'regulation' | 'funding' | 'research',
  date: 'YYYY-MM-DD',
  isBreaking: true,  // Only for major announcements
}
```

### Adding a Research Topic
```typescript
{
  id: 'topic-id',
  title: 'Topic Title',
  category: 'Category',
  summary: 'Brief summary...',
  questions: ['Question 1', 'Question 2'],
  options: ['Option A', 'Option B'],
  tradeoffs: 'Trade-off description',
  blockers: ['Blocker 1'],
  nextSteps: ['Step 1'],
  references: [{ title: 'Reference', url: 'https://...' }],
  lastUpdated: 'YYYY-MM-DD',
  confidence: 50,  // 0-100
  status: 'active' | 'research' | 'blocked' | 'archived',
}
```

### Adding a Competitor
```typescript
{
  name: 'Product Name',
  company: 'Company Name',
  layer: 'software' | 'hardware' | 'cloud' | 'hybrid',
  description: 'Description...',
  strengths: 'What they do well',
  weaknesses: 'What they lack',
  lessons: 'Strategic lessons',
  pricing: '$X/month',
  capabilities: ['Screen Capture', 'HID Injection'],
  privacy: 'Privacy model description',
  lastUpdated: 'YYYY-MM-DD',
}
```

## Content Classification Guidelines

### Breaking vs Regular Updates
- **Breaking**: New product launches, major funding, security breaches, regulatory actions
- **Regular**: Minor updates, pricing changes, feature additions

### Status Transitions
- `active` → Currently being actively researched
- `research` → Under investigation but not active work
- `blocked` → Cannot proceed due to dependencies
- `archived` → No longer relevant

### Confidence Levels
- 0-30%: Early exploration, high uncertainty
- 30-60%: Active research, some clarity
- 60-80%: Well understood, implementation possible
- 80-100%: Proven, ready for production

## Build and Deploy

```bash
# Install dependencies
npm install

# Build the site
npm run build

# Start the server
PORT=8000 node .next/standalone/server.js
```

## Key Principles

1. **Separate Facts from Inference**: Clearly label what is known vs what is speculated
2. **Preserve Citations**: Always include source links and dates
3. **No Silent Overwrites**: Preserve historical information, use versioning
4. **Maintain Timestamps**: Every piece of content should have a lastUpdated date
5. **Classify Appropriately**: Use correct categories and status labels

## Topics to Monitor

### High Priority
- HIDAgent and similar open-source projects
- Claude/GPT/Gemini computer-use APIs
- USB device security research
- AI hardware funding rounds
- Regulatory developments (EU AI Act, etc.)

### Medium Priority
- New MCU releases (RP2040 successors, ESP32 variants)
- HDMI capture technology
- WiFi/BLE developments
- Supply chain news

### Low Priority
- General AI news
- Startup ecosystem updates
- Related but not direct competitors

## Error Handling

If a page fails to build:
1. Check for TypeScript errors in components
2. Verify all imports are correct
3. Ensure data files have valid structure
4. Check Tailwind class names are valid

## Contact Information

This is an autonomous project. For questions about the website structure, refer to the design prompt in `/root/uploads/design prompt_1774947089546_1bise1.txt`.
