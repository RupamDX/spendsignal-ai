import { Star, Quote } from 'lucide-react'

export default function Testimonial() {
  const testimonials = [
    {
      quote: "Finally. Someone just tells me what to DO. I saved $3,200 in my first month by cutting the campaigns SpendSignal flagged as STOP.",
      author: "Sarah Chen",
      role: "Marketing Manager",
      company: "E-commerce Brand",
      savings: "$3,200/mo"
    },
    {
      quote: "We were spending hours every week on reports. Now I upload our data and have actionable insights in 15 seconds. Game changer.",
      author: "Marcus Johnson",
      role: "Digital Marketing Director",
      company: "SaaS Startup",
      savings: "$8,500/mo"
    },
    {
      quote: "The confidence scores are brilliant. I know exactly when to trust the recommendation and when to wait for more data.",
      author: "Emily Rodriguez",
      role: "PPC Specialist",
      company: "Marketing Agency",
      savings: "$12,000/mo"
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">What our users say</h2>
          <p className="section-subtitle mx-auto">
            Real results from real marketers
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card relative hover:border-signal-blue/50 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 text-signal-blue/10" size={32} />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-fix-amber fill-fix-amber" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-pure-light leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-subtle-edge">
                <div>
                  <p className="text-pure-light font-semibold">{testimonial.author}</p>
                  <p className="text-muted text-sm">{testimonial.role}</p>
                  <p className="text-muted text-sm">{testimonial.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">Savings</p>
                  <p className="text-invest-green font-mono font-bold">{testimonial.savings}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-pure-light font-mono">$50M+</p>
            <p className="text-muted text-sm">Savings Identified</p>
          </div>
          <div className="w-px h-12 bg-subtle-edge hidden sm:block"></div>
          <div>
            <p className="text-3xl font-bold text-pure-light font-mono">10,000+</p>
            <p className="text-muted text-sm">Analyses Completed</p>
          </div>
          <div className="w-px h-12 bg-subtle-edge hidden sm:block"></div>
          <div>
            <p className="text-3xl font-bold text-pure-light font-mono">89%</p>
            <p className="text-muted text-sm">Avg. Confidence Score</p>
          </div>
          <div className="w-px h-12 bg-subtle-edge hidden sm:block"></div>
          <div>
            <p className="text-3xl font-bold text-pure-light font-mono">15s</p>
            <p className="text-muted text-sm">Time to Results</p>
          </div>
        </div>
      </div>
    </section>
  )
}
