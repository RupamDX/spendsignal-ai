import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-signal-blue/10 via-transparent to-transparent"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-signal-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-invest-green/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-signal-blue/10 text-signal-blue mb-8">
          <Sparkles size={32} />
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-pure-light mb-6">
          Stop guessing.
          <br />
          <span className="text-signal-blue">Start knowing.</span>
        </h2>

        {/* Subtext */}
        <p className="text-xl text-soft-gray max-w-2xl mx-auto mb-10">
          Try SpendSignal.ai free — no signup required. Upload your data and see exactly 
          what's wasting your marketing budget in 15 seconds.
        </p>

        {/* CTA Button */}
        <a
          href="#demo"
          className="btn-primary text-lg inline-flex items-center gap-2 group"
        >
          Try Free Demo
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </a>

        {/* Trust */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted">
          <span>✓ No credit card</span>
          <span>✓ No signup</span>
          <span>✓ Results in 15 seconds</span>
          <span>✓ Data never stored</span>
        </div>
      </div>
    </section>
  )
}
