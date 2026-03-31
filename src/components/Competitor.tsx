import { Competitor } from '@/data/competitors'

export function CompetitorCard({ competitor }: { competitor: Competitor }) {
  const getLayerColor = (layer: string) => {
    const colors: Record<string, string> = {
      'software': 'bg-signal-500/20 text-signal-400',
      'hardware': 'bg-amber-500/20 text-amber-400',
      'cloud': 'bg-purple-500/20 text-purple-400',
      'hybrid': 'bg-success/20 text-success',
    }
    return colors[layer] || 'bg-ink-500/20 text-ink-400'
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-ink-100">{competitor.name}</h3>
          <p className="text-sm text-ink-500">{competitor.company}</p>
        </div>
        <span className={`badge ${getLayerColor(competitor.layer)}`}>
          {competitor.layer}
        </span>
      </div>

      <p className="text-sm text-ink-400 mb-4">{competitor.description}</p>

      <div className="space-y-3 mb-4">
        <div>
          <div className="text-xs text-ink-500 mb-1">Strengths</div>
          <p className="text-sm text-success">{competitor.strengths}</p>
        </div>
        <div>
          <div className="text-xs text-ink-500 mb-1">Weaknesses</div>
          <p className="text-sm text-error">{competitor.weaknesses}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-ink-800 text-xs text-ink-500">
        <div className="flex items-center justify-between">
          <span>Pricing: {competitor.pricing}</span>
          <span>Updated: {competitor.lastUpdated}</span>
        </div>
      </div>
    </div>
  )
}

export function CompetitorMatrix({ competitors }: { competitors: Competitor[] }) {
  const capabilities = ['Screen Capture', 'HID Injection', 'Cloud AI', 'Hardware', 'Cross-Platform']
  
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink-800">
            <th className="text-left py-3 px-4 text-ink-400 font-medium">Product</th>
            {capabilities.map(cap => (
              <th key={cap} className="text-center py-3 px-4 text-ink-400 font-medium">{cap}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {competitors.map(comp => (
            <tr key={comp.name} className="border-b border-ink-800/50">
              <td className="py-3 px-4 font-medium text-ink-200">{comp.name}</td>
              {capabilities.map(cap => {
                const hasCapability = comp.capabilities?.includes(cap)
                return (
                  <td key={cap} className="text-center py-3 px-4">
                    {hasCapability ? (
                      <span className="inline-block w-5 h-5 rounded bg-success/20 text-success flex items-center justify-center text-xs">✓</span>
                    ) : (
                      <span className="inline-block w-5 h-5 rounded bg-ink-800 text-ink-600 flex items-center justify-center text-xs">—</span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
