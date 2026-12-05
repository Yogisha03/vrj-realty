import Image from 'next/image'
import Link from 'next/link'
import { 
  MapPin, Phone, Mail, Star, Award, Building, Home, 
  Users, Check, ArrowLeft, Calendar, MessageSquare, Send, Loader2
} from 'lucide-react'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel, getStatusColor, getStatusLabel } from '@/app/lib/utils'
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
    contact: { phone: '+91 98765 43210', email: 'rajesh@vrjrealty.com', whatsapp: '+91 98765 43210', officeAddress: 'VRJ Developers and Interiors, Whitefield, Bengaluru' },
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
    contact: { phone: '+91 98765 43211', email: 'priya@vrjrealty.com', whatsapp: '+91 98765 43211', officeAddress: 'VRJ Developers and Interiors, Koramangala, Bengaluru' },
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
    contact: { phone: '+91 98765 43212', email: 'amit@vrjrealty.com', whatsapp: '+91 98765 43212', officeAddress: 'VRJ Developers and Interiors, MG Road, Bengaluru' },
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
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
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
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Priya Sharma', slug: { current: 'priya-sharma' }, photo: { _type: 'image', asset: { _ref: 'agent-2' } }, title: 'Property Consultant' },
    category: { name: 'Residential', slug: { current: 'residential' } },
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
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Amit Patel', slug: { current: 'amit-patel' }, photo: { _type: 'image', asset: { _ref: 'agent-3' } }, title: 'Commercial Specialist' },
    category: { name: 'Commercial', slug: { current: 'commercial' } },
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
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Sunita Reddy', slug: { current: 'sunita-reddy' }, photo: { _type: 'image', asset: { _ref: 'agent-4' } }, title: 'Residential Expert' },
    category: { name: 'Residential', slug: { current: 'residential' } },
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
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: { _type: 'image', asset: { _ref: 'agent-5' } }, title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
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
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Deepak Jain', slug: { current: 'deepak-jain' }, photo: { _type: 'image', asset: { _ref: 'agent-6' } }, title: 'Villa Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
]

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
                    <svg className="w-24 h-24 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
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
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{agent.name}</h3>
                  <p className="text-sm text-muted-foreground">{agent.title}</p>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground border-t border-border pt-3">
                  <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" />{agent.experienceYears} yrs</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{agent.propertiesSold} sold</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {agent.specialties.slice(0, 3).map((spec: string, i: number) => (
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

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">About {agent.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{agent.bio}</p>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <a href={`tel:${agent.contact.phone}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <Phone className="w-5 h-5" />
                      <span>{agent.contact.phone}</span>
                    </a>
                    <a href={`mailto:${agent.contact.email}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="w-5 h-5" />
                      <span>{agent.contact.email}</span>
                    </a>
                    <a href={`https://wa.me/${agent.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <MessageSquare className="w-5 h-5" />
                      <span>WhatsApp</span>
                    </a>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-5 h-5" />
                      <span>{agent.contact.officeAddress}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {agent.specialties.map((spec: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">{spec}</span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {agent.languages.map((lang: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">{lang}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">Listings by {agent.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <Link key={property._id} href={`/properties/${property.slug.current}`} className="group">
                    <div className="bg-background rounded-xl border border-border overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        {property.images?.[0] && (
                          <Image
                            src={urlFor(property.images[0] as any).width(400).height(300).url()}
                            alt={(property.images[0] as any).alt || property.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        )}
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className={cn('px-2 py-1 text-xs font-medium rounded-full', getStatusColor(property.status))}>
                            {getStatusLabel(property.status)}
                          </span>
                          <span className="px-2 py-1 bg-muted/80 backdrop-blur-sm text-xs font-medium rounded-full">
                            {getPropertyTypeLabel(property.propertyType)}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">{property.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{property.location.city}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">{formatPrice(property.price, property.priceType)}</span>
                          <span className="text-sm text-muted-foreground">{getPropertyTypeLabel(property.propertyType)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-background rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">Contact {agent.name}</h3>
              <div className="space-y-3">
                <a href={`tel:${agent.contact.phone}`} className="flex items-center gap-3 w-full px-4 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-center">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a href={`https://wa.me/${agent.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full px-4 py-3 border border-border text-foreground rounded-lg font-medium hover:border-primary hover:text-primary transition-colors text-center">
                  <MessageSquare className="w-5 h-5" />
                  WhatsApp
                </a>
                <a href={`mailto:${agent.contact.email}`} className="flex items-center gap-3 w-full px-4 py-3 border border-border text-foreground rounded-lg font-medium hover:border-primary hover:text-primary transition-colors text-center">
                  <Mail className="w-5 h-5" />
                  Email
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-2">Schedule a Meeting</h3>
              <p className="text-white/80 text-sm mb-4">Book a free consultation with {agent.name}</p>
              <a href="/booking" className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-white/90 transition-colors">
                Book Now
                <ArrowLeft className="w-4 h-4 -rotate-90" />
              </a>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">Follow {agent.name.split(' ')[0]}</h3>
              <div className="flex gap-3">
                {agent.socialLinks?.linkedin && (
                  <a href={agent.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                )}
                {agent.socialLinks?.instagram && (
                  <a href={agent.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </a>
                )}
                {agent.socialLinks?.facebook && (
                  <a href={agent.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                )}
                {agent.socialLinks?.twitter && (
                  <a href={agent.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}