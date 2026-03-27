import { Octagon, Wrench, TrendingUp, Eye } from 'lucide-react'

export default function Solution() {
  const actions = [
    {
      icon: Octagon,
      label: 'STOP',
      color: 'stop-red',
      bgColor: 'bg-stop-red/10',
      borderColor: 'border-l-stop-red',
      description: 'Stop spending on what\'s losing money. Immediately pause underperforming campaigns.',
    },
    {
      icon: Wrench,
      label: 'FIX',
      color: 'fix-amber',
      bgColor: 'bg-fix-amber/10',
      borderColor: 'border-l-fix-amber',
      description: 'Fix what\'s underperforming. Specific recommendations to improve ROI.',
    },
    {
      icon: TrendingUp,
      label: 'INVEST',
      color: 'invest-green',
      bgColor: 'bg-invest-green/10',
      borderColor: 'border-l-invest-green',
      description: 'Invest more in what\'s working. Scale your winners with confidence.',
    },
    {
      icon: Eye,
      label: 'OBSERVE',
      color: 'observe-gray',
      bgColor: 'bg-observe-gray/10',
      borderColor: 'border-l-observe-gray',
      description: 'Watch what needs more data. Don\'t act yet — let it mature.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">One upload. Four clear actions.</h2>
          <p className="section-subtitle mx-auto">
            Every recommendation comes with a confidence score so you know when to act
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => (
            <div
              key={index}
              className={`card border-l-4 ${action.borderColor} hover:translate-y-[-4px] transition-all duration-300`}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${action.bgColor} mb-4`}>
                <action.icon size={24} className={`text-${action.color}`} />
              </div>
              <h3 className={`text-xl font-bold font-mono text-${action.color} mb-3`}>
                {action.label}
              </h3>
              <p className="text-soft-gray text-sm leading-relaxed">
                {action.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
