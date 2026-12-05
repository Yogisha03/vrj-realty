'use client'

import { useState } from 'react'
import { 
  MapPin, Phone, Mail, Clock, Send, Loader2, Check, 
  MessageSquare, Building, Home, Star, Shield, Users,
  MapPin as MapPinIcon, Phone as PhoneIcon, Mail as MailIcon
} from 'lucide-react'
import { Tagline } from '@/app/components/Tagline'
import { cn } from '@/app/lib/utils'

const companyEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'yogishbr@gmail.com'
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`

const offices = [
  {
    name: 'Head Office - Bengaluru',
    address: 'VRJ Developers and Interiors, 2nd Floor, Prestige Towers,\nWhitefield Main Road, Whitefield,\nBengaluru - 560066, Karnataka',
    phone: '+91 80 4123 4567',
    email: 'bengaluru@vrjrealty.com',
    hours: 'Mon - Sat: 9:00 AM - 7:00 PM\nSunday: 10:00 AM - 4:00 PM',
    coordinates: { lat: 12.9698, lng: 77.7499 },
    mapsUrl: 'https://maps.app.goo.gl/example1',
  },
  {
    name: 'Branch Office - Chikkamagaluru',
    address: 'VRJ Developers and Interiors, Ground Floor, Coffee Plaza,\nM.G. Road, Chikkamagaluru - 577101,\nKarnataka',
    phone: '+91 8262 234 567',
    email: 'chikkamagaluru@vrjrealty.com',
    hours: 'Mon - Sat: 9:30 AM - 6:30 PM\nSunday: Closed',
    coordinates: { lat: 13.3161, lng: 75.7720 },
    mapsUrl: 'https://maps.app.goo.gl/example2',
  },
  {
    name: 'Corporate Office - Koramangala',
    address: 'VRJ Developers and Interiors, 3rd Floor, Jyoti Nivas College Road,\nKoramangala 5th Block,\nBengaluru - 560095, Karnataka',
    phone: '+91 80 4123 7890',
    email: 'koramangala@vrjrealty.com',
    hours: 'Mon - Fri: 10:00 AM - 6:00 PM\nSaturday: 10:00 AM - 2:00 PM',
    coordinates: { lat: 12.9352, lng: 77.6245 },
    mapsUrl: 'https://maps.app.goo.gl/example3',
  },
]

const faqs = [
  {
    question: 'How can I schedule a property viewing?',
    answer: 'You can schedule a viewing by clicking "Schedule Viewing" on any property page, calling our office, or using the WhatsApp button. Our agent will confirm within 2 hours.',
  },
  {
    question: 'Do you charge for property consultations?',
    answer: 'No, initial property consultations are completely free. We believe in providing expert guidance without any obligation.',
  },
  {
    question: 'Can you help with home loans?',
    answer: 'Yes, we have partnerships with major banks and NBFCs. Our loan advisors can help you compare rates, check eligibility, and process applications.',
  },
  {
    question: 'Do you handle property registration and legal work?',
    answer: 'Yes, we provide end-to-end support including legal verification, documentation, stamp duty calculation, and registration assistance.',
  },
  {
    question: 'What areas do you cover?',
    answer: 'We primarily cover Bengaluru (all zones) and Chikkamagaluru district. For other locations in Karnataka, please contact us.',
  },
  {
    question: 'How do I list my property with VRJ Developers and Interiors?',
    answer: 'Contact our listings team at listings@vrjrealty.com or call our office. We offer professional photography, marketing, and dedicated agent support.',
  },
]

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    propertyType: '',
    budget: '',
    timeline: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeTab, setActiveTab] = useState<'form' | 'offices' | 'faq'>('form')

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!/^[\+]?[0-9\s\-]{10,}$/.test(formData.phone)) newErrors.phone = 'Invalid phone number'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitted(true)
      setSubmitting(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', propertyType: '', budget: '', timeline: '' })
    } catch {
      setSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Message Sent Successfully!</h2>
          <p className="text-muted-foreground mb-8">
            Thank you for contacting VRJ Developers and Interiors. Our team will get back to you within 24 hours.
          </p>
          <div className="bg-background rounded-xl border border-border p-6 mb-6 text-left">
            <h3 className="font-semibold text-foreground mb-3">For Immediate Assistance</h3>
            <div className="space-y-3 text-sm">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-green-600 hover:underline">
                <MessageSquare className="w-5 h-5" />
                <span>Chat on WhatsApp: {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</span>
              </a>
              <a href={`tel:${whatsappNumber}`} className="flex items-center gap-3 text-blue-600 hover:underline">
                <PhoneIcon className="w-5 h-5" />
                <span>Call: {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</span>
              </a>
              <a href={`mailto:${companyEmail}`} className="flex items-center gap-3 text-purple-600 hover:underline">
                <MailIcon className="w-5 h-5" />
                <span>Email: {companyEmail}</span>
              </a>
            </div>
          </div>
          <button onClick={() => setSubmitted(false)} className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="minimal" className="py-12 px-4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Contact VRJ Developers and Interiors</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? Need assistance? Our team is here to help. 
              Reach out through any channel below or visit our offices.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 border-b border-border">
          <nav className="flex gap-4" aria-label="Contact tabs">
            {[
              { id: 'form', label: 'Send Message', icon: MessageSquare },
              { id: 'offices', label: 'Our Offices', icon: Building },
              { id: 'faq', label: 'FAQs', icon: Shield },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'form' | 'offices' | 'faq')}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors',
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'form' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Send Us a Message</h2>
              <p className="text-muted-foreground">Fill out the form and we'll get back to you within 24 hours.</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={cn('w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent', errors.name ? 'border-red-500' : 'border-input')}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={cn('w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent', errors.email ? 'border-red-500' : 'border-input')}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={cn('w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent', errors.phone ? 'border-red-500' : 'border-input')}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={cn('w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent', errors.subject ? 'border-red-500' : 'border-input')}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="property_viewing">Schedule Property Viewing</option>
                    <option value="buy">Buying a Property</option>
                    <option value="sell">Selling a Property</option>
                    <option value="rent">Renting a Property</option>
                    <option value="investment">Investment Advice</option>
                    <option value="home_loan">Home Loan Assistance</option>
                    <option value="legal">Legal & Documentation</option>
                    <option value="property_management">Property Management</option>
                    <option value="complaint">Complaint / Feedback</option>
                    <option value="careers">Career Opportunities</option>
                    <option value="partnership">Business Partnership</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Property Type</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => handleInputChange('propertyType', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="house">Independent House</option>
                    <option value="commercial">Commercial</option>
                    <option value="land">Land/Plot</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Budget Range</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any Budget</option>
                    <option value="under_50L">Under ₹50 Lakhs</option>
                    <option value="50L_1Cr">₹50 Lakhs - ₹1 Crore</option>
                    <option value="1Cr_2Cr">₹1 Crore - ₹2 Crores</option>
                    <option value="2Cr_5Cr">₹2 Crores - ₹5 Crores</option>
                    <option value="above_5Cr">Above ₹5 Crores</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Timeline</label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => handleInputChange('timeline', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Not Specified</option>
                    <option value="immediate">Immediate (0-30 days)</option>
                    <option value="1_3_months">1-3 Months</option>
                    <option value="3_6_months">3-6 Months</option>
                    <option value="6_12_months">6-12 Months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={5}
                  className={cn('w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent', errors.message ? 'border-red-500' : 'border-input')}
                  placeholder="Tell us about your requirements, preferred locations, or any specific questions..."
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
                <p className="text-white/80 mb-6">Get instant response on WhatsApp or call us directly.</p>
                <div className="space-y-3">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                    <MessageSquare className="w-6 h-6" />
                    <div>
                      <p className="font-medium">WhatsApp Us</p>
                      <p className="text-sm text-white/70">{whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</p>
                    </div>
                  </a>
                  <a href={`tel:${whatsappNumber}`} className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                    <Phone className="w-6 h-6" />
                    <div>
                      <p className="font-medium">Call Now</p>
                      <p className="text-sm text-white/70">Available 9 AM - 7 PM</p>
                    </div>
                  </a>
                  <a href={`mailto:${companyEmail}`} className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                    <Mail className="w-6 h-6" />
                    <div>
                      <p className="font-medium">Email Us</p>
                      <p className="text-sm text-white/70">{companyEmail}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Home, label: 'Properties Listed', value: '500+' },
                  { icon: Users, label: 'Happy Clients', value: '10,000+' },
                  { icon: Star, label: 'Average Rating', value: '4.9/5' },
                ].map((stat, index) => (
                  <div key={index} className="p-4 bg-background rounded-xl border border-border text-center">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'offices' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Our Offices</h2>
            <p className="text-muted-foreground mb-8">Visit us at any of our locations across Bengaluru and Chikkamagaluru.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {offices.map((office, index) => (
                <div key={index} className="bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all">
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Building className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{office.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{office.address}</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3 text-foreground">
                        <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                        <a href={`tel:${office.phone}`} className="hover:text-primary transition-colors">{office.phone}</a>
                      </div>
                      <div className="flex items-center gap-3 text-foreground">
                        <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                        <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">{office.email}</a>
                      </div>
                      <div className="flex items-start gap-3 text-foreground">
                        <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="whitespace-pre-line">{office.hours}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-muted/50 px-6 py-4 border-t border-border">
                    <a href={office.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                      <MapPin className="w-4 h-4" />
                      View on Google Maps
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-gradient-to-br from-primary/5 to-pink-5/5 rounded-2xl border border-primary/10">
              <h3 className="text-xl font-bold text-foreground mb-4">Can't Visit? We'll Come to You!</h3>
              <p className="text-muted-foreground mb-6">Schedule a virtual consultation or request a site visit at your convenience.</p>
              <div className="flex flex-wrap gap-4">
                <a href="/booking" className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                  Schedule Virtual Tour
                </a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-semibold hover:bg-green-500 hover:text-white transition-colors flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground mb-8">Quick answers to common questions. Can't find what you're looking for? <a href="#" className="text-primary hover:underline">Contact us</a>.</p>
            <div className="space-y-4 max-w-3xl">
              {faqs.map((faq, index) => (
                <details key={index} className="group bg-background rounded-xl border border-border overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                    <svg className={cn('w-5 h-5 text-muted-foreground transition-transform', activeFaq === index && 'rotate-180')} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-5 pb-5 text-muted-foreground animate-slide-down">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Stay Connected</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Follow us on social media for latest property updates, market insights, and exclusive offers.
          </p>
          <div className="flex items-center justify-center gap-4">
            {[
              { name: 'Facebook', icon: 'facebook', color: 'bg-blue-600' },
              { name: 'Instagram', icon: 'instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
              { name: 'LinkedIn', icon: 'linkedin', color: 'bg-blue-700' },
              { name: 'YouTube', icon: 'youtube', color: 'bg-red-600' },
            ].map((social) => (
              <a href="#" key={social.name} className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all hover:scale-110', social.color)}>
                {social.icon === 'facebook' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>}
                {social.icon === 'instagram' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>}
                {social.icon === 'linkedin' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>}
                {social.icon === 'youtube' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 7.685 0 12 0 12s0 4.315.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 16.315 24 12 24 12s0-4.315-.502-5.814z"/><path d="M10.03 17.225V6.797l8.897 5.214-8.897 5.214z"/></svg>}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

