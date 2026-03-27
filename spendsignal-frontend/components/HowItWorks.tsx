import { Upload, Sparkles, Download, ArrowRight } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      number: '01',
      title: 'Upload Your Data',
      description: 'CSV export from Google Ads, Meta Ads, or any marketing platform. Takes 10 seconds.',
    },
    {
      icon: Sparkles,
      number: '02',
      title: 'AI Analyzes Everything',
      description: 'Our AI processes your campaigns, keywords, and metrics to find what\'s wasting money.',
    },
    {
      icon: Download,
      number: '03',
      title: 'Get Your Action Plan',
      description: 'Receive clear STOP, FIX, INVEST, OBSERVE recommendations with confidence scores.',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-elevated-dark/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Results in 15 seconds</h2>
          <p className="section-subtitle mx-auto">
            No setup. No learning curve. Just upload and get answers.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-signal-blue via-signal-blue to-signal-blue/30"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Step Card */}
                <div className="card hover:border-signal-blue/50 transition-all duration-300">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-signal-blue text-white text-sm font-bold px-3 py-1 rounded-full font-mono">
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-signal-blue/10 text-signal-blue mb-6 mt-4">
                    <step.icon size={32} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-pure-light mb-3">
                    {step.title}
                  </h3>
                  <p className="text-soft-gray">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (Mobile) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowRight size={24} className="text-signal-blue rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="#demo" className="btn-primary inline-flex items-center space-x-2">
            <span>Try It Now — Free</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
