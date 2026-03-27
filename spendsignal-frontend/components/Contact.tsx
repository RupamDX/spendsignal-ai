'use client'

import { useState } from 'react'
import { Mail, Linkedin, Twitter, Send, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const faqs = [
    {
      question: 'How does the free demo work?',
      answer: 'Simply upload your CSV file or use our sample data. No signup required. You\'ll get a full analysis with STOP, FIX, INVEST, and OBSERVE recommendations in about 15 seconds.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely. We process your data in real-time and never store it on our servers. Your marketing data is analyzed, results are delivered, and the original file is immediately discarded.'
    },
    {
      question: 'What data sources do you support?',
      answer: 'We support CSV exports from Google Ads, Meta Ads (Facebook/Instagram), Microsoft Ads, LinkedIn Ads, and custom CSV formats. If you have a specific format, our AI will adapt.'
    },
    {
      question: 'How accurate are the recommendations?',
      answer: 'Every recommendation comes with a confidence score (0-100%). We recommend acting on high-confidence (80%+) suggestions immediately, and waiting for more data on lower scores.'
    }
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-elevated-dark/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle mx-auto">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-invest-green/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="text-invest-green" size={32} />
                </div>
                <h3 className="text-xl font-bold text-pure-light mb-2">Message Sent!</h3>
                <p className="text-soft-gray mb-6">We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-signal-blue hover:text-pure-light transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-pure-light text-sm font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-pure-light text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-pure-light text-sm font-medium mb-2">
                    Company <span className="text-muted">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="input-field"
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-pure-light text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input-field resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info & FAQ */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="card">
              <h3 className="text-lg font-bold text-pure-light mb-6">Connect With Us</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@spendsignal.ai"
                  className="flex items-center gap-4 text-soft-gray hover:text-signal-blue transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-signal-blue/10 flex items-center justify-center text-signal-blue">
                    <Mail size={20} />
                  </div>
                  hello@spendsignal.ai
                </a>
                <a
                  href="https://linkedin.com/in/rupam-patra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-soft-gray hover:text-signal-blue transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-signal-blue/10 flex items-center justify-center text-signal-blue">
                    <Linkedin size={20} />
                  </div>
                  LinkedIn
                </a>
                <a
                  href="https://twitter.com/spendsignal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-soft-gray hover:text-signal-blue transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-signal-blue/10 flex items-center justify-center text-signal-blue">
                    <Twitter size={20} />
                  </div>
                  @spendsignal
                </a>
              </div>
              
              <div className="mt-8 pt-6 border-t border-subtle-edge">
                <p className="text-muted text-sm mb-4">Want to try first?</p>
                <a href="#demo" className="btn-primary inline-flex items-center gap-2">
                  Try Free Demo
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-lg font-bold text-pure-light mb-4">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="card cursor-pointer hover:border-signal-blue/30 transition-all"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-pure-light font-medium pr-4">{faq.question}</h4>
                      {openFaq === index ? (
                        <ChevronUp size={20} className="text-signal-blue flex-shrink-0" />
                      ) : (
                        <ChevronDown size={20} className="text-muted flex-shrink-0" />
                      )}
                    </div>
                    {openFaq === index && (
                      <p className="text-soft-gray text-sm mt-4 pt-4 border-t border-subtle-edge animate-fade-in">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
