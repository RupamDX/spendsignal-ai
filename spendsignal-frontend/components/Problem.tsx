import { BarChart3, Clock, TrendingDown } from 'lucide-react'

export default function Problem() {
  const stats = [
    {
      icon: BarChart3,
      value: '7+',
      label: 'Tools',
      description: 'The average marketer juggles',
    },
    {
      icon: Clock,
      value: '3+',
      label: 'Hours',
      description: 'Wasted weekly on reports',
    },
    {
      icon: TrendingDown,
      value: '73%',
      label: 'Wasted',
      description: 'Of ad spend is inefficient',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-elevated-dark/50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Marketing analytics is broken</h2>
          <p className="section-subtitle mx-auto">
            You're drowning in dashboards but starving for answers
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card text-center hover:border-signal-blue/50 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-signal-blue/10 text-signal-blue mb-4 group-hover:scale-110 transition-transform">
                <stat.icon size={28} />
              </div>
              <div className="text-5xl font-bold text-pure-light font-mono mb-2">
                {stat.value}
              </div>
              <div className="text-xl font-semibold text-signal-blue mb-2">
                {stat.label}
              </div>
              <p className="text-soft-gray">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <p className="text-center text-muted mt-12 max-w-2xl mx-auto">
          You don't need another tool to learn. You need someone to just tell you what's working and what's not.
        </p>
      </div>
    </section>
  )
}
