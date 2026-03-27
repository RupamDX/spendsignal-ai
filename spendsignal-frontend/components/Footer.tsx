import { Linkedin, Twitter, Github } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { name: 'Features', href: '#how-it-works' },
      { name: 'Demo', href: '#demo' },
      { name: 'Pricing', href: '#' },
    ],
    company: [
      { name: 'About', href: '#about' },
      { name: 'Contact', href: '#contact' },
      { name: 'Blog', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  }

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/rupam-patra/' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/spendsignal' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/rupam1998' },
  ]

  return (
    <footer className="bg-elevated-dark border-t border-subtle-edge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center space-x-2 mb-4">
              <div className="flex space-x-1">
                <div className="w-2.5 h-2.5 rounded-full bg-stop-red"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-fix-amber"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-invest-green"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-observe-gray"></div>
              </div>
              <span className="text-pure-light font-bold text-lg">SpendSignal.ai</span>
            </a>
            <p className="text-soft-gray text-sm mb-6 max-w-xs">
              You don't get a dashboard. You get the answer. Clear marketing actions with confidence scores.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-subtle-edge flex items-center justify-center text-muted hover:text-signal-blue hover:bg-signal-blue/10 transition-all"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-pure-light font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-soft-gray hover:text-pure-light transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-pure-light font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-soft-gray hover:text-pure-light transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-pure-light font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-soft-gray hover:text-pure-light transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-subtle-edge flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm">
            © {currentYear} SpendSignal.ai. All rights reserved.
          </p>
          <p className="text-muted text-sm">
            Built with 💙 by{' '}
            <a
              href="https://linkedin.com/in/rupam-patra/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal-blue hover:text-pure-light transition-colors"
            >
              Rupam Patra
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
