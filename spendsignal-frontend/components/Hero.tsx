import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-signal-blue/5 via-transparent to-transparent"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-signal-blue/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-invest-green/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-signal-blue/10 border border-signal-blue/30 rounded-full px-4 py-2 mb-8">
          <Sparkles size={16} className="text-signal-blue" />
          <span className="text-sm text-signal-blue font-medium">Results as a Service</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-pure-light mb-6 leading-tight">
          You don't get a dashboard.
          <br />
          <span className="text-signal-blue">You get the answer.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-soft-gray max-w-3xl mx-auto mb-10">
          Upload your marketing data. In 15 seconds, know exactly what to{' '}
          <span className="text-stop-red font-semibold">STOP</span>,{' '}
          <span className="text-fix-amber font-semibold">FIX</span>,{' '}
          <span className="text-invest-green font-semibold">INVEST</span> in, or{' '}
          <span className="text-observe-gray font-semibold">OBSERVE</span> — with confidence scores.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="#demo"
            className="btn-primary inline-flex items-center space-x-2 text-lg group"
          >
            <span>Try Free Demo</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#how-it-works"
            className="btn-secondary text-lg"
          >
            See How It Works
          </a>
        </div>

        {/* Trust Indicators */}
        <p className="text-muted text-sm">
          No signup required • Results in 15 seconds • Your data stays private
        </p>

        {/* Signal Icons Preview */}
        <div className="mt-16 flex justify-center items-center space-x-4">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-stop-red/10 border border-stop-red/30">
            <div className="w-3 h-3 rounded-full bg-stop-red"></div>
            <span className="text-stop-red font-mono text-sm font-medium">STOP</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-fix-amber/10 border border-fix-amber/30">
            <div className="w-3 h-3 rounded-full bg-fix-amber"></div>
            <span className="text-fix-amber font-mono text-sm font-medium">FIX</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-invest-green/10 border border-invest-green/30">
            <div className="w-3 h-3 rounded-full bg-invest-green"></div>
            <span className="text-invest-green font-mono text-sm font-medium">INVEST</span>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-observe-gray/10 border border-observe-gray/30">
            <div className="w-3 h-3 rounded-full bg-observe-gray"></div>
            <span className="text-observe-gray font-mono text-sm font-medium">OBSERVE</span>
          </div>
        </div>
      </div>
    </section>
  )
}
