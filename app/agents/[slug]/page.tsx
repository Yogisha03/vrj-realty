'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { 
  MapPin, Phone, Mail, Star, Award, Building, Home, 
  Users, Check, Linkedin, Instagram, Facebook, Twitter,
  ArrowLeft, Calendar, MessageSquare, Send, Loader2
} from 'lucide-react'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'
import { urlFor } from '@/app/lib/sanity'
import { generateAgentMetadata, agentSchema } from '@/app/lib/seo'
import { Metadata } from 'next'

const mockAgents: Record<string, any> = {
  'rajesh-kumar': {
    _id: '1',
    name: 'Rajesh Kumar',
    slug: { current: 'rajesh-kumar' },
    title: 'Senior Real Estate Agent',
    bio: 'With over 12 years of experience in Bengaluru luxury real estate, Rajesh has helped 200+ families find their dream homes. He specializes in premium villas, high-end apartments, and investment properties across Whitefield, Koramangala, and Indiranagar. His deep market knowledge and strong negotiation skills have earned him a reputation as one of the most trusted agents in the city.',
    photo: { _type: 'image', asset: { _ref: 'agent-1' } },
    contact: { phone: '+91 98765 43210', email: 'rajesh@vrjrealty.com', whatsapp: '+91 98765 43210', officeAddress: 'VRJ Realty, Whitefield, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#', facebook: '#', twitter: '#' },
    licenseNumber: 'REA/KAR/2012/001',
    languages: ['English', 'Hindi', 'Kannada', 'Telugu'],
    specialties: ['Luxury Villas', 'High-end Apartments', 'Investment Properties', 'NRI Services', 'Pre-launch Projects'],
    experienceYears: 12,
    propertiesSold: 245,
    rating: 4.9,
    reviewsCount: 187,
    featured: true,
    active: true,
    joinedAt: '2012-03-15',
  },
  'priya-sharma': {
    _id: '2',
    name: 'Priya Sharma',
    slug: { current: 'priya-sharma' },
    title: 'Property Consultant',
    bio: 'Priya brings 8 years of expertise in residential real estate with a focus on first-time homebuyers and young professionals. Her deep knowledge of Bengaluru neighborhoods helps clients find the perfect balance of lifestyle and investment value. She is known for her patient approach and ability to simplify complex decisions.',
    photo: { _type: 'image', asset: { _ref: 'agent-2' } },
    contact: { phone: '+91 98765 43211', email: 'priya@vrjrealty.com', whatsapp: '+91 98765 43211', officeAddress: 'VRJ Realty, Koramangala, Bengaluru' },
    socialLinks: { linkedin: '#', instagram: '#', facebook: '#' },
    licenseNumber: 'REA/KAR/2016/045',
    languages: ['English', 'Hindi', 'Kannada', 'Tamil'],
    specialties: ['First-time Buyers', 'Apartments', 'Rental Properties', 'Home Loans', 'Relocation Services'],
    experienceYears: 8,
    propertiesSold: 156,
    rating: 4.8,
    reviewsCount: 134,
    featured: true,
    active: true,
    joinedAt: '2016-07-22',
  },
  'amit-patel': {
    _id: '3',
    name: 'Amit Patel',
    slug: { current: 'amit-patel' },
    title: 'Commercial Specialist',
    bio: 'Amit is our go-to expert for commercial real estate with 10 years of experience in office spaces, retail properties, and industrial land. He has facilitated deals worth 500+ crores and works closely with corporates and investors. His network includes top developers and corporate tenants.',
    photo: { _type: 'image', asset: { _ref: 'agent-3' } },
    contact: { phone: '+91 98765 43212', email: 'amit@vrjrealty.com', whatsapp: '+91 98765 43212', officeAddress: 'VRJ Realty, MG Road, Bengaluru' },
    socialLinks: { linkedin: '#', twitter: '#' },
    licenseNumber: 'REA/KAR/2014/078',
    languages: ['English', 'Hindi', 'Kannada', 'Gujarati'],
    specialties: ['Commercial Offices', 'Retail Spaces', 'Industrial Land', 'Lease Advisory', 'Investment Sales'],
    experienceYears: 10,
    propertiesSold: 89,
    rating: 4.9,
    reviewsCount: 67,
    featured: true,
    active: true,
    joinedAt: '2014-11-10',
  },
}

const mockProperties = [
  {
    _id: '1',
    title: 'Luxury Villa in Whitefield',
    slug: { current: 'luxury-villa-whitefield' },
    price: 25000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield' },
    features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2 },
    images: [{ _type: 'image', asset: { _ref: 'image-1' } }],
    status: 'available' as const,
  },
  {
    _id: '2',
    title: 'Modern Apartment in Koramangala',
    slug: { current: 'modern-apartment-koramangala' },
    price: 8500000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Koramangala' },
    features: { bedrooms: 3, bathrooms: 2, area: 1800, parking: 1 },
    images: [{ _type: 'image', asset: { _ref: 'image-2' } }],
    status: 'available' as const,
  },
  {
    _id: '3',
    title: 'Commercial Space in MG Road',
    slug: { current: 'commercial-space-mg-road' },
    price: 150000,
    priceType: 'rent' as const,
    propertyType: 'commercial' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'MG Road' },
    features: { bedrooms: 0, bathrooms: 2, area: 2000, parking: 5 },
    images: [{ _type: 'image', asset: { _ref: 'image-3' } }],
    status: 'available' as const,
  },
  {
    _id: '4',
    title: 'Spacious 3BHK in Indiranagar',
    slug: { current: 'spacious-3bhk-indiranagar' },
    price: 12000000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Indiranagar' },
    features: { bedrooms: 3, bathrooms: 2, area: 2200, parking: 1 },
    images: [{ _type: 'image', asset: { _ref: 'image-4' } }],
    status: 'available' as const,
  },
  {
    _id: '5',
    title: 'Premium Plot in Chikkamagaluru',
    slug: { current: 'premium-plot-chikkamagaluru' },
    price: 4500000,
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Chikkamagaluru', state: 'Karnataka', address: 'Malleswaram' },
    features: { bedrooms: 0, bathrooms: 0, area: 5000, parking: 0 },
    images: [{ _type: 'image', asset: { _ref: 'image-5' } }],
    status: 'available' as const,
  },
  {
    _id: '6',
    title: 'Elegant Villa in Electronic City',
    slug: { current: 'elegant-villa-electronic-city' },
    price: 18000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Electronic City' },
    features: { bedrooms: 4, bathrooms: 3, area: 3200, parking: 2 },
    images: [{ _type: 'image', asset: { _ref: 'image-6' } }],
    status: 'available' as const,
  },
]

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const agent = mockAgents[params.slug] || mockAgents['rajesh-kumar']
  return generateAgentMetadata(agent)
}

export default function AgentDetailPage({ params }: { params: { slug: string } }) {
  const agent = mockAgents[params.slug] || mockAgents['rajesh-kumar']
  const properties = mockProperties.filter(p => p.agent?.name === agent.name).slice(0, 6)
  const whatsappNumber = agent.contact.whatsapp || process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${agent.name}, I'm interested in your services. Could we discuss my property requirements?`)}`

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agentSchema(agent)) }}
      />

      <nav className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-16 z-30" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg><Link href="/agents" className="hover:text-primary transition-colors">Our Agents</Link></li>
            <li className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg><span className="text-foreground truncate max-w-xs">{agent.name}</span></li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-background rounded-2xl border border-border overflow-hidden">
              <div className="relative aspect-[16/9]">
                {agent.photo ? (
                  <Image
                    src={urlFor(agent.photo as any).width(800).height(450).url()}
                    alt={agent.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted">
                    <svg className="w-24 h-24 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></path></svg>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-3xl font-bold">{agent.name}</h1>
                      <p className="text-lg mt-1">{agent.title}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {agent.featured && (
                        <span className="px-3 py-1 bg-amber-500 text-white text-sm font-medium rounded-full flex items-center gap-1">
                          <Star className="w-4 h-4 fill-current" />
                          Featured Agent
                        </span>
                      )}
                      <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        <Star className="w-5 h-5 fill-current text-amber-400" />
                        <span className="font-semibold">{agent.rating}</span>
                        <span className="text-white/70 text-sm">({agent.reviewsCount} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-6 border-b border-border pb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{agent.experienceYears}+</p>
                      <p className="text-sm text-muted-foreground">Years Experience</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-l border-border pl-6">
                    <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Check className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{agent.propertiesSold}+</p>
                      <p className="text-sm text-muted-foreground">Properties Sold</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-l border-border pl-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{agent.reviewsCount}+</p>
                      <p className="text-sm text-muted-foreground">Client Reviews</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-l border-border pl-6">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <Star className="w-6 h-6 fill-current text-purple-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{agent.rating}</p>
                      <p className="text-sm text-muted-foreground">Average Rating</p>
                    </div>
                  </div>
                </div>

                <div className="prose prose-gray dark:prose-invert max-w-none">
                  <h2 className="text-xl font-bold text-foreground mb-4">About {agent.name.split(' ')[0]}</h2>
                  <p className="text-muted-foreground leading-relaxed">{agent.bio}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 border-t border-border pt-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                      {agent.specialties.map((spec: string, i: number) => (
                        <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">{spec}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Languages Spoken</h3>
                    <div className="flex flex-wrap gap-2">
                      {agent.languages.map((lang: string, i: number) => (
                        <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm rounded-full">{lang}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="text-xl font-bold text-foreground mb-4">Active Listings</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {properties.map((property) => (
                      <Link key={property._id} href={`/properties/${property.slug.current}`} className="group bg-background rounded-xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all">
                        <div className="relative aspect-[4/3]">
                          {property.images[0] ? (
                            <Image
                              src={urlFor(property.images[0] as any).width(400).height(300).url()}
                              alt={property.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="(max-width: 640px) 100vw, 50vw"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-muted">
                              <Home className="w-12 h-12 text-muted-foreground/50" />
                            </div>
                          )}
                          <div className="absolute top-2 left-2 right-2 flex justify-between">
                            <span className={cn(
                              'px-2 py-1 rounded-full text-xs font-medium',
                              property.status === 'available' ? 'bg-green-500 text-white' :
                              property.status === 'pending' ? 'bg-yellow-500 text-white' : 'bg-gray-500 text-white'
                            )}>
                              {property.status}
                            </span>
                          </div>
                        </div>
                        <div className="p-3">
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">{property.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{property.location.city}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-primary">{formatPrice(property.price, property.priceType)}</span>
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">{getPropertyTypeLabel(property.propertyType)}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  {properties.length > 0 && (
                    <div className="text-center mt-6">
                      <Link href="/agents" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                        View All Listings
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                  <h3 className="font-semibold text-lg mb-2">Connect with {agent.name.split(' ')[0]}</h3>
                  <p className="text-white/80 text-sm mb-4">Get expert guidance for your property journey. Free consultation available.</p>
                  <div className="space-y-3">
                    <a href={`tel:${agent.contact.phone}`} className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                      <Phone className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-medium">Call Now</p>
                        <p className="text-sm text-white/70">{agent.contact.phone}</p>
                      </div>
                    </a>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                      <MessageSquare className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-medium">WhatsApp</p>
                        <p className="text-sm text-white/70">Instant response</p>
                      </div>
                    </a>
                    <a href={`mailto:${agent.contact.email}`} className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-4 py-3 rounded-lg transition-colors">
                      <Mail className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-white/70">{agent.contact.email}</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="bg-background rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Schedule a Meeting</h3>
                  <p className="text-sm text-muted-foreground mb-4">Book a free 30-minute consultation at your convenience.</p>
                  <Link href="/booking" className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors text-center block">
                    Book Consultation
                  </Link>
                </div>

                <div className="bg-background rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Office Location</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{agent.contact.officeAddress}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <a href="#" className="flex-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium text-center hover:bg-primary/90 transition-colors">
                      Get Directions
                    </a>
                    <a href={`https://wa.me/${agent.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 px-3 py-2 border border-border text-foreground rounded-lg text-sm font-medium text-center hover:border-primary hover:text-primary transition-colors">
                      WhatsApp Location
                    </a>
                  </div>
                </div>

                <div className="bg-background rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Credentials</h3>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">License Number</span><span className="text-foreground font-mono">{agent.licenseNumber}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">RERA Registered</span><span className="text-green-600 font-medium">Yes</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Member Since</span><span className="text-foreground">{new Date(agent.joinedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="text-green-600 font-medium">Active</span></div>
                  </dl>
                </div>

                <div className="bg-background rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4">Follow {agent.name.split(' ')[0]}</h3>
                  <div className="flex gap-3">
                    {agent.socialLinks.linkedin && (
                      <a href={agent.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {agent.socialLinks.instagram && (
                      <a href={agent.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-colors">
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                    {agent.socialLinks.facebook && (
                      <a href={agent.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors">
                        <Facebook className="w-5 h-5" />
                      </a>
                    )}
                    {agent.socialLinks.twitter && (
                      <a href={agent.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-colors">
                        <Twitter className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}