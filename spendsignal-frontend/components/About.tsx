import { Target, Lightbulb, Zap, Shield, Quote } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Clarity',
      description: 'No jargon, no complexity. Just clear answers you can act on.',
    },
    {
      icon: Shield,
      title: 'Transparency',
      description: 'See exactly how we reach conclusions with confidence scores.',
    },
    {
      icon: Zap,
      title: 'Action',
      description: 'Recommendations you can implement today, not next quarter.',
    },
    {
      icon: Target,
      title: 'Trust',
      description: 'Your data stays private. We process and forget.',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-elevated-dark/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">About SpendSignal.ai</h2>
          <p className="section-subtitle mx-auto">
            We're not building another analytics tool. We're delivering results.
          </p>
        </div>

        {/* Origin Story */}
        <div className="card max-w-4xl mx-auto mb-16 relative">
          <Quote className="absolute top-6 left-6 text-signal-blue/20" size={48} />
          <div className="relative z-10 pl-8">
            <p className="text-xl text-pure-light leading-relaxed mb-6">
              "I built SpendSignal because I was tired of spending hours in spreadsheets just to figure out what was wasting money. 
              Every marketer I know has the same problem — drowning in dashboards but starving for answers.
            </p>
            <p className="text-xl text-pure-light leading-relaxed mb-6">
              So I asked: what if instead of another tool to learn, we just delivered the result? 
              Upload your data, get your action plan. That's it."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-signal-blue/20 flex items-center justify-center text-signal-blue font-bold">
                RP
              </div>
              <div>
                <p className="text-pure-light font-semibold">Rupam Patra</p>
                <p className="text-muted text-sm">Founder, SpendSignal.ai</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card border-l-4 border-l-signal-blue">
            <h3 className="text-xl font-bold text-pure-light mb-3">Our Mission</h3>
            <p className="text-soft-gray">
              Deliver clear marketing actions, not more data to analyze. Every business deserves 
              to know exactly where their money is being wasted — without hiring an analyst or 
              learning another tool.
            </p>
          </div>
          <div className="card border-l-4 border-l-invest-green">
            <h3 className="text-xl font-bold text-pure-light mb-3">Our Vision</h3>
            <p className="text-soft-gray">
              A world where every marketing dollar is spent with confidence. Where businesses 
              of all sizes have access to the same insights that Fortune 500 companies pay 
              millions for.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="card text-center hover:border-signal-blue/50 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-signal-blue/10 text-signal-blue mb-4">
                <value.icon size={24} />
              </div>
              <h4 className="text-lg font-bold text-pure-light mb-2">{value.title}</h4>
              <p className="text-soft-gray text-sm">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Results as a Service */}
        <div className="text-center">
          <div className="inline-block px-6 py-3 bg-signal-blue/10 border border-signal-blue/30 rounded-full">
            <span className="text-signal-blue font-semibold">Results as a Service</span>
          </div>
          <p className="text-soft-gray mt-6 max-w-2xl mx-auto">
            SpendSignal.ai isn't a tool you learn — it's a result you receive. 
            Upload your data, get your action plan. We handle the complexity so you can focus on growing your business.
          </p>
        </div>
      </div>
    </section>
  )
}
