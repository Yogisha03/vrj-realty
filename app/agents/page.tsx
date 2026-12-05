'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Star, MapPin, Phone, Mail, 
  Award, Building, Home, Users, Check, ArrowRight,
  Filter, X, Search
} from 'lucide-react'
import { cn, formatPrice } from '@/app/lib/utils'
import { urlFor } from '@/app/lib/sanity'
import { Tagline } from '@/app/components/Tagline'

const mockAgents = [
  {
    _id: '1',
    name: 'Rajesh Kumar',
    slug: { current: 'rajesh-kumar' },
    title: 'Senior Real Estate Agent',
    bio: 'With over 12 years of experience in Bengaluru luxury real estate, Rajesh has helped 200+ families find their dream homes. Specializes in premium villas, high-end apartments, and investment properties across Whitefield, Koramangala, and Indiranagar.',
    photo: { _type: 'image', asset: { _ref: 'agent-1' } },
    contact: { phone: '+91 98765 43210', email: 'rajesh@vrjrealty.com', whatsapp: '+91 98765 43210', officeAddress: 'VRJ Developers and Interiors, Whitefield, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#', facebook: '#' },
    licenseNumber: 'REA/KAR/2012/001',
    languages: ['English', 'Hindi', 'Kannada', 'Telugu'],
    specialties: ['Luxury Villas', 'High-end Apartments', 'Investment Properties', 'NRI Services'],
    experienceYears: 12,
    propertiesSold: 245,
    rating: 4.9,
    reviewsCount: 187,
    featured: true,
    active: true,
    joinedAt: '2012-03-15',
  },
  {
    _id: '2',
    name: 'Priya Sharma',
    slug: { current: 'priya-sharma' },
    title: 'Property Consultant',
    bio: 'Priya brings 8 years of expertise in residential real estate with a focus on first-time homebuyers and young professionals. Her deep knowledge of Bengaluru neighborhoods helps clients find the perfect balance of lifestyle and investment value.',
    photo: { _type: 'image', asset: { _ref: 'agent-2' } },
    contact: { phone: '+91 98765 43211', email: 'priya@vrjrealty.com', whatsapp: '+91 98765 43211', officeAddress: 'VRJ Developers and Interiors, Koramangala, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#' },
    licenseNumber: 'REA/KAR/2016/045',
    languages: ['English', 'Hindi', 'Kannada', 'Tamil'],
    specialties: ['First-time Buyers', 'Apartments', 'Rental Properties', 'Home Loans'],
    experienceYears: 8,
    propertiesSold: 156,
    rating: 4.8,
    reviewsCount: 134,
    featured: true,
    active: true,
    joinedAt: '2016-07-22',
  },
  {
    _id: '3',
    name: 'Amit Patel',
    slug: { current: 'amit-patel' },
    title: 'Commercial Specialist',
    bio: 'Amit is our go-to expert for commercial real estate with 10 years of experience in office spaces, retail properties, and industrial land. He has facilitated deals worth 500+ crores and works closely with corporates and investors.',
    photo: { _type: 'image', asset: { _ref: 'agent-3' } },
    contact: { phone: '+91 98765 43212', email: 'amit@vrjrealty.com', whatsapp: '+91 98765 43212', officeAddress: 'VRJ Developers and Interiors, MG Road, Bengaluru' },
    socialLinks: { linkedin: '#', twitter: '#' },
    licenseNumber: 'REA/KAR/2014/078',
    languages: ['English', 'Hindi', 'Kannada', 'Gujarati'],
    specialties: ['Commercial Offices', 'Retail Spaces', 'Industrial Land', 'Lease Advisory'],
    experienceYears: 10,
    propertiesSold: 89,
    rating: 4.9,
    reviewsCount: 67,
    featured: true,
    active: true,
    joinedAt: '2014-11-10',
  },
  {
    _id: '4',
    name: 'Sunita Reddy',
    slug: { current: 'sunita-reddy' },
    title: 'Residential Expert',
    bio: 'Sunita has 7 years of experience helping families find their perfect home in Bengaluru. Her warm approach and attention to detail make the home buying journey smooth and enjoyable. Specializes in East and South Bangalore.',
    photo: { _type: 'image', asset: { _ref: 'agent-4' } },
    contact: { phone: '+91 98765 43213', email: 'sunita@vrjrealty.com', whatsapp: '+91 98765 43213', officeAddress: 'VRJ Developers and Interiors, Indiranagar, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#', facebook: '#' },
    licenseNumber: 'REA/KAR/2017/123',
    languages: ['English', 'Hindi', 'Kannada', 'Telugu', 'Tamil'],
    specialties: ['Family Homes', 'Apartments', 'Villas', 'Relocation Services'],
    experienceYears: 7,
    propertiesSold: 112,
    rating: 4.7,
    reviewsCount: 98,
    featured: false,
    active: true,
    joinedAt: '2017-05-18',
  },
  {
    _id: '5',
    name: 'Kiran Shetty',
    slug: { current: 'kiran-shetty' },
    title: 'Land & Plot Specialist',
    bio: 'Kiran specializes in land acquisitions, plotted developments, and investment plots across Bengaluru and Chikkamagaluru. With 9 years of experience, he has deep knowledge of zoning regulations, approvals, and future growth corridors.',
    photo: { _type: 'image', asset: { _ref: 'agent-5' } },
    contact: { phone: '+91 98765 43214', email: 'kiran@vrjrealty.com', whatsapp: '+91 98765 43214', officeAddress: 'VRJ Developers and Interiors, Chikkamagaluru Branch' },
    socialLinks: { linkedin: '#' },
    licenseNumber: 'REA/KAR/2015/056',
    languages: ['English', 'Hindi', 'Kannada', 'Tulu'],
    specialties: ['Land/Plots', 'Agricultural Land', 'Layout Developments', 'Legal Due Diligence'],
    experienceYears: 9,
    propertiesSold: 78,
    rating: 4.8,
    reviewsCount: 54,
    featured: true,
    active: true,
    joinedAt: '2015-09-30',
  },
  {
    _id: '6',
    name: 'Deepak Jain',
    slug: { current: 'deepak-jain' },
    title: 'Villa Specialist',
    bio: 'Deepak focuses exclusively on luxury villas and independent houses in premium locations. His 6 years of experience and network of developers give clients exclusive access to off-market and pre-launch villa projects.',
    photo: { _type: 'image', asset: { _ref: 'agent-6' } },
    contact: { phone: '+91 98765 43215', email: 'deepak@vrjrealty.com', whatsapp: '+91 98765 43215', officeAddress: 'VRJ Developers and Interiors, Electronic City, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#' },
    licenseNumber: 'REA/KAR/2018/089',
    languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
    specialties: ['Luxury Villas', 'Independent Houses', 'Pre-launch Projects', 'Custom Homes'],
    experienceYears: 6,
    propertiesSold: 67,
    rating: 4.9,
    reviewsCount: 45,
    featured: false,
    active: true,
    joinedAt: '2018-02-14',
  },
  {
    _id: '7',
    name: 'Meera Nair',
    slug: { current: 'meera-nair' },
    title: 'Rental Specialist',
    bio: 'Meera is our rental expert with 5 years of experience helping tenants find their ideal rental homes and landlords find reliable tenants. She manages a portfolio of 200+ rental properties across Bengaluru.',
    photo: { _type: 'image', asset: { _ref: 'agent-7' } },
    contact: { phone: '+91 98765 43216', email: 'meera@vrjrealty.com', whatsapp: '+91 98765 43216', officeAddress: 'VRJ Developers and Interiors, HSR Layout, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#' },
    licenseNumber: 'REA/KAR/2019/134',
    languages: ['English', 'Hindi', 'Kannada', 'Malayalam'],
    specialties: ['Rental Properties', 'Tenant Placement', 'Lease Management', 'Property Management'],
    experienceYears: 5,
    propertiesSold: 234,
    rating: 4.6,
    reviewsCount: 156,
    featured: false,
    active: true,
    joinedAt: '2019-08-20',
  },
  {
    _id: '8',
    name: 'Arjun Singh',
    slug: { current: 'arjun-singh' },
    title: 'Investment Advisor',
    bio: 'Arjun combines real estate expertise with financial planning to help clients build wealth through property investment. 11 years of experience in market analysis, portfolio building, and exit strategies for HNIs and NRIs.',
    photo: { _type: 'image', asset: { _ref: 'agent-8' } },
    contact: { phone: '+91 98765 43217', email: 'arjun@vrjrealty.com', whatsapp: '+91 98765 43217', officeAddress: 'VRJ Developers and Interiors, Whitefield, Bengaluru' },
    socialLinks: { linkedin: '#', twitter: '#' },
    licenseNumber: 'REA/KAR/2013/067',
    languages: ['English', 'Hindi', 'Kannada', 'Punjabi'],
    specialties: ['Investment Properties', 'Portfolio Management', 'NRI Investments', 'Market Analysis'],
    experienceYears: 11,
    propertiesSold: 134,
    rating: 4.9,
    reviewsCount: 89,
    featured: true,
    active: true,
    joinedAt: '2013-06-05',
  },
]

const specialties = [
  'All',
  'Luxury Villas',
  'Apartments',
  'Commercial',
  'Land/Plots',
  'Rental',
  'Investment',
  'First-time Buyers',
]

export default function AgentsPage() {
  const [activeSpecialty, setActiveSpecialty] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAgents = mockAgents.filter(agent => {
    const matchesSpecialty = activeSpecialty === 'All' || agent.specialties.some(s => s.toLowerCase().includes(activeSpecialty.toLowerCase()))
    const matchesSearch = searchQuery === '' || 
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesSpecialty && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="hero" className="py-16 px-4 max-w-5xl mx-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Filter by Specialty</h3>
                <div className="space-y-2">
                  {specialties.map((spec) => (
                    <label key={spec} className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all',
                      activeSpecialty === spec
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    )}>
                      <input
                        type="radio"
                        name="specialty"
                        checked={activeSpecialty === spec}
                        onChange={() => setActiveSpecialty(spec)}
                        className={cn(
                          'w-4 h-4 accent-primary',
                          activeSpecialty === spec && 'text-primary-foreground'
                        )}
                      />
                      <span className="text-sm font-medium">{spec}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-2">Join Our Team</h3>
                <p className="text-white/80 text-sm mb-4">Are you a passionate real estate professional looking to grow?</p>
                <a href="/careers" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Opportunities
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Why Our Agents?</h3>
                <ul className="space-y-3 text-sm">
                  {[
                    { icon: Check, text: 'RERA Certified Professionals' },
                    { icon: Check, text: '15+ Years Average Experience' },
                    { icon: Check, text: 'Verified Track Records' },
                    { icon: Check, text: 'Multilingual Support' },
                    { icon: Check, text: 'Dedicated Relationship Manager' },
                    { icon: Check, text: 'Post-Sale Support' },
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <item.icon className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Our Expert Agents</h2>
                <p className="text-muted-foreground mt-1">{filteredAgents.length} agents ready to help you</p>
              </div>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search agents..."
                  className="w-full pl-10 pr-4 py-2.5 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAgents.map((agent) => (
                <Link
                  key={agent._id}
                  href={`/agents/${agent.slug.current}`}
                  className="group bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {agent.photo ? (
                      <Image
                        src={urlFor(agent.photo as any).width(400).height(300).url()}
                        alt={agent.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <svg className="w-16 h-16 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 right-3 flex justify-between">
                      {agent.featured && (
                        <span className="px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-white/90 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                        <span className="text-xs font-medium">{agent.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{agent.name}</h3>
                      <p className="text-sm text-muted-foreground">{agent.title}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground border-t border-border pt-3">
                      <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" />{agent.experienceYears} yrs</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{agent.propertiesSold} sold</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {agent.specialties.slice(0, 3).map((spec, i) => (
                        <span key={i} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">{spec}</span>
                      ))}
                      {agent.specialties.length > 3 && (
                        <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full">+{agent.specialties.length - 3} more</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-border">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">Contact Agent</p>
                        <p className="text-xs text-muted-foreground truncate">{agent.contact.phone}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredAgents.length === 0 && (
              <div className="text-center py-16">
                <Filter className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No agents found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search</p>
                <button onClick={() => { setActiveSpecialty('All'); setSearchQuery('') }} className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Why Choose VRJ Developers and Interiors Agents?</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Our agents are more than just property consultants - they are your trusted partners in one of life's most important decisions.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Verified Credentials', description: 'All agents are RERA registered with verified licenses and track records. We conduct thorough background checks.' },
              { icon: Users, title: 'Dedicated Support', description: 'Each client gets a dedicated agent who understands their needs and provides personalized service throughout the journey.' },
              { icon: Home, title: 'Local Expertise', description: 'Deep knowledge of Bengaluru and Chikkamagaluru neighborhoods, market trends, upcoming developments, and investment potential.' },
              { icon: Building, title: 'End-to-End Service', description: 'From property search to legal documentation, home loans, registration, and post-sale support - we handle it all.' },
              { icon: Star, title: 'Proven Results', description: 'Our agents have collectively closed 1000+ transactions with 98% client satisfaction rate and numerous 5-star reviews.' },
              { icon: MapPin, title: 'Multilingual Team', description: 'Speak your language - English, Hindi, Kannada, Tamil, Telugu, Malayalam, Gujarati, Marathi, Punjabi, and Tulu.' },
            ].map((item, index) => (
              <div key={index} className="p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-pink-5/10 dark:from-primary/20 dark:via-gray-900 dark:to-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Connect with an Expert?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a free consultation with our top agents. No obligation, just expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/contact" className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25">
              Schedule Free Consultation
            </a>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-semibold text-lg hover:bg-green-500 hover:text-white transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

