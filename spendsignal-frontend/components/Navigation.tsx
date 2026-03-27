'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Demo', href: '#demo' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-space/80 backdrop-blur-lg border-b border-subtle-edge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2.5 h-2.5 rounded-full bg-stop-red"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-fix-amber"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-invest-green"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-observe-gray"></div>
            </div>
            <span className="text-pure-light font-bold text-xl">SpendSignal.ai</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-soft-gray hover:text-pure-light transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#demo"
              className="btn-primary text-sm"
            >
              Try Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-soft-gray hover:text-pure-light"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-subtle-edge animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-soft-gray hover:text-pure-light transition-colors px-2 py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#demo"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-center"
              >
                Try Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
