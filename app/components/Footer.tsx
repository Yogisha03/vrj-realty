import Link from 'next/link'
import { Building, MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter, ArrowRight, Home, Star, Tag, User, Mail as MailIcon, Phone as PhoneIcon, MapPin as MapPinIcon } from 'lucide-react'
import { cn } from '@/app/lib/utils'

const companyEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'yogishbr@gmail.com'
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'New Arrivals', href: '/properties/new-arrivals' },
    { name: 'Special Offers', href: '/offers' },
    { name: 'Our Agents', href: '/agents' },
    { name: 'Contact Us', href: '/contact' },
  ],
  propertyTypes: [
    { name: 'Apartments', href: '/properties?type=apartment' },
    { name: 'Houses', href: '/properties?type=house' },
    { name: 'Villas', href: '/properties?type=villa' },
    { name: 'Commercial', href: '/properties?type=commercial' },
    { name: 'Land/Plots', href: '/properties?type=land' },
  ],
  services: [
    { name: 'Property Valuation', href: '/valuation' },
    { name: 'Legal Assistance', href: '/legal' },
    { name: 'Home Loans', href: '/loans' },
    { name: 'Property Management', href: '/management' },
    { name: 'Virtual Tours', href: '/virtual-tours' },
  ],
  support: [
    { name: 'FAQs', href: '/faq' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Sitemap', href: '/sitemap' },
  ],
}

const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
  { name: 'Twitter', href: '#', icon: Twitter },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2" aria-label="VRJ Realty Home">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Building className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-2xl text-foreground">VRJ Realty</span>
            </Link>
            <p className="text-sm font-medium bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent tracking-wider">
              Your dream is our Goal
            </p>
            <p className="text-muted-foreground text-base leading-relaxed max-w-xs">
              Your trusted partner in real estate. We help you find your dream home, 
              investment property, or commercial space with expert guidance and personalized service.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg',
                  'font-medium hover:bg-green-600 transition-colors text-sm'
                )}
              >
                <PhoneIcon className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href={`mailto:${companyEmail}`}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 border border-border text-foreground rounded-lg',
                  'font-medium hover:bg-muted transition-colors text-sm'
                )}
              >
                <MailIcon className="w-4 h-4" />
                Email Us
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Property Types</h3>
            <nav aria-label="Property types">
              <ul className="space-y-3">
                {footerLinks.propertyTypes.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Our Services</h3>
            <nav aria-label="Services">
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Contact Information</h3>
              <dl className="space-y-3 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-medium text-foreground">Head Office</dt>
                    <dd>Bengaluru, Karnataka</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-medium text-foreground">Branch Office</dt>
                    <dd>Chikkamagaluru, Karnataka</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 flex-shrink-0" />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MailIcon className="w-5 h-5 flex-shrink-0" />
                  <a href={`mailto:${companyEmail}`} className="hover:text-primary transition-colors">
                    {companyEmail}
                  </a>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Follow Us</h3>
              <p className="text-muted-foreground">Stay updated with latest properties and offers</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'w-10 h-10 rounded-full border border-border flex items-center justify-center',
                      'text-muted-foreground hover:text-primary hover:border-primary transition-colors'
                    )}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Newsletter</h3>
              <p className="text-muted-foreground">Subscribe to get latest property updates and exclusive offers</p>
              <form className="flex gap-2" action="/api/newsletter" method="POST">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} VRJ Realty. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}