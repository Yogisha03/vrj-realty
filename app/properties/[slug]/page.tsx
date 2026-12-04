'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { 
  MapPin, Bed, Bath, Square, Car, Home, Building, 
  Heart, Share2, Calendar, Phone, Mail, ArrowLeft, 
  Check, Star, Tag, ExternalLink, ChevronRight,
  Video, Globe, Layers, Key, Wifi, Wind, Sun, Tree
} from 'lucide-react'
import Link from 'next/link'
import { cn, formatPrice, formatArea, getPropertyTypeLabel, getPriceTypeLabel, getStatusLabel, getStatusColor } from '@/app/lib/utils'
import { PropertySocialShare } from '@/app/components/SocialShare'
import { Chatbot } from '@/app/components/Chatbot'
import { urlFor } from '@/app/lib/sanity'
import { generatePropertyMetadata, propertySchema } from '@/app/lib/seo'
import { Metadata } from 'next'

const mockProperty = {
  _id: '1',
  title: 'Luxury Villa in Whitefield',
  slug: { current: 'luxury-villa-whitefield' },
  description: 'Experience the epitome of luxury living in this stunning 4BHK villa nestled in the heart of Whitefield. This architectural masterpiece combines contemporary design with premium finishes, offering an unparalleled lifestyle. The villa features spacious living areas with double-height ceilings, floor-to-ceiling windows that flood the interiors with natural light, and a seamless indoor-outdoor flow to the beautifully landscaped garden.\n\nThe gourmet kitchen is equipped with high-end appliances, marble countertops, and custom cabinetry. Each bedroom is a sanctuary with en-suite bathrooms featuring premium fixtures. The master suite boasts a walk-in closet and a private balcony with panoramic views.\n\nSmart home automation controls lighting, climate, security, and entertainment systems. Additional highlights include a private swimming pool, home theater, gym, wine cellar, and staff quarters. Located in a gated community with 24/7 security, clubhouse, tennis courts, and jogging tracks.',
  price: 25000000,
  priceType: 'sale' as const,
  propertyType: 'villa' as const,
  location: { 
    city: 'Bengaluru', 
    state: 'Karnataka', 
    address: 'Whitefield Main Road', 
    zipCode: '560066',
    coordinates: { lat: 12.9698, lng: 77.7499 }
  },
  features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2, furnished: true, yearBuilt: 2022 },
  amenities: [
    'Private Swimming Pool', 'Landscaped Garden', 'Home Theater', 'Gym', 'Wine Cellar',
    'Smart Home Automation', '24/7 Security', 'Clubhouse Access', 'Tennis Court',
    'Jogging Track', 'Children Play Area', 'Power Backup', 'Rainwater Harvesting',
    'Solar Panels', 'EV Charging Point', 'Staff Quarters', 'Driver Room'
  ],
  images: [
    { _type: 'image', asset: { _ref: 'image-1' }, alt: 'Villa exterior view' },
    { _type: 'image', asset: { _ref: 'image-2' }, alt: 'Living room' },
    { _type: 'image', asset: { _ref: 'image-3' }, alt: 'Kitchen' },
    { _type: 'image', asset: { _ref: 'image-4' }, alt: 'Master bedroom' },
    { _type: 'image', asset: { _ref: 'image-5' }, alt: 'Swimming pool' },
    { _type: 'image', asset: { _ref: 'image-6' }, alt: 'Garden view' },
    { _type: 'image', asset: { _ref: 'image-7' }, alt: 'Home theater' },
    { _type: 'image', asset: { _ref: 'image-8' }, alt: 'Gym' },
  ],
  videoUrl: 'https://www.youtube.com/watch?v=example',
  virtualTourUrl: 'https://example.com/virtual-tour',
  status: 'available' as const,
  featured: true,
  newArrival: false,
  publishedAt: new Date().toISOString(),
  agent: {
    name: 'Rajesh Kumar',
    slug: { current: 'rajesh-kumar' },
    title: 'Senior Real Estate Agent',
    bio: 'With over 12 years of experience in Bengaluru luxury real estate, Rajesh has helped 200+ families find their dream homes.',
    photo: { _type: 'image', asset: { _ref: 'agent-1' } },
    contact: { phone: '+91 98765 43210', email: 'rajesh@vrjrealty.com', whatsapp: '+91 98765 43210' },
    socialLinks: { linkedin: '#', instagram: '#' },
    licenseNumber: 'REA/KAR/2012/001',
    languages: ['English', 'Hindi', 'Kannada', 'Telugu'],
    specialties: ['Luxury Villas', 'High-end Apartments', 'Investment Properties'],
    experienceYears: 12,
    propertiesSold: 245,
    rating: 4.9,
    reviewsCount: 187,
  },
  category: { name: 'Luxury', slug: { current: 'luxury' } },
  offer: {
    title: 'Festival Season Offer',
    discountType: 'percentage' as const,
    discountValue: 3,
    badgeText: 'Limited Time',
    badgeColor: 'red' as const,
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  seo: {
    metaTitle: 'Luxury 4BHK Villa in Whitefield, Bengaluru - ₹2.5 Cr | VRJ Realty',
    metaDescription: 'Stunning 4BHK luxury villa in Whitefield with private pool, home theater, smart automation. 3500 sq ft, 2 parking. Schedule viewing today!',
  },
}

const nearbyPlaces = [
  { name: 'Phoenix Marketcity', distance: '1.2 km', type: 'Shopping', icon: Building },
  { name: 'Vydehi Hospital', distance: '800 m', type: 'Healthcare', icon: Heart },
  { name: 'The International School', distance: '1.5 km', type: 'Education', icon: Building },
  { name: 'Whitefield Metro Station', distance: '2.1 km', type: 'Transport', icon: Layers },
  { name: 'ITPL Tech Park', distance: '3.5 km', type: 'Work', icon: Building },
  { name: 'Forum Shantiniketan', distance: '2.8 km', type: 'Shopping', icon: Building },
]

const interiorFeatures = [
  { name: 'Modular Kitchen', icon: Sun, description: 'Premium appliances & marble tops' },
  { name: 'Walk-in Closets', icon: Layers, description: 'In all bedrooms' },
  { name: 'Smart Lighting', icon: Wifi, description: 'App & voice controlled' },
  { name: 'Climate Control', icon: Wind, description: 'Zone-wise AC system' },
  { name: 'Video Door Phone', icon: Video, description: 'Smart security' },
  { name: 'Water Purifier', icon: Sun, description: 'RO + UV + UF' },
  { name: 'Home Automation', icon: Globe, description: 'Full smart home' },
  { name: 'Sound System', icon: Key, description: 'Multi-room audio' },
]

export const metadata: Metadata = generatePropertyMetadata(mockProperty)

export default function PropertyDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [currentImage, setCurrentImage] = useState(0)
  const [showChatbot, setShowChatbot] = useState(true)
  const [favorite, setFavorite] = useState(false)

  const property = mockProperty
  const images = property.images

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I'm interested in ${property.title} (${property.slug.current}). Could you share more details?`)}`

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertySchema(property)) }}
      />

      <nav className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-16 z-30" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4" /><Link href="/properties" className="hover:text-primary transition-colors">Properties</Link></li>
            <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4" /><Link href={`/properties/category/${property.category.slug.current}`} className="hover:text-primary transition-colors">{property.category.name}</Link></li>
            <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4" /><span className="text-foreground truncate max-w-xs">{property.title}</span></li>
          </ol>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-muted">
                {images[currentImage] && (
                  <Image
                    src={urlFor(images[currentImage] as any).width(1200).height(675).url()}
                    alt={images[currentImage].alt || property.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                )}
                <div className="absolute top-4 left-4 right-4 flex justify-between">
                  <div className="flex gap-2">
                    {property.newArrival && <span className="px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">New Arrival</span>}
                    {property.featured && <span className="px-3 py-1 bg-amber-500 text-white text-sm font-medium rounded-full">Featured</span>}
                    {property.offer && (
                      <span className={cn(
                        'px-3 py-1 text-sm font-medium rounded-full',
                        property.offer.badgeColor === 'red' && 'bg-red-500 text-white',
                        property.offer.badgeColor === 'orange' && 'bg-orange-500 text-white',
                        property.offer.badgeColor === 'green' && 'bg-green-500 text-white',
                        property.offer.badgeColor === 'blue' && 'bg-blue-500 text-white',
                        property.offer.badgeColor === 'purple' && 'bg-purple-500 text-white',
                      )}>
                        {property.offer.badgeText}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setFavorite(!favorite)}
                    className={cn(
                      'w-10 h-10 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110',
                      favorite ? 'text-red-500 fill-red-500' : 'text-muted-foreground hover:text-red-500'
                    )}
                    aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart className={cn('w-5 h-5', favorite && 'fill-current')} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className={cn(
                    'inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium',
                    getStatusColor(property.status)
                  )}>
                    {getStatusLabel(property.status)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {images.slice(0, 8).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={cn(
                      'relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all',
                      currentImage === index ? 'border-primary' : 'border-transparent hover:border-primary/50'
                    )}
                  >
                    <Image
                      src={urlFor(image as any).width(200).height(150).url()}
                      alt={image.alt || `${property.title} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                    {index === 0 && property.videoUrl && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <a href={property.videoUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                          <Video className="w-6 h-6 text-white ml-1" />
                        </a>
                      </div>
                    )}
                    {index === 1 && property.virtualTourUrl && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <a href={property.virtualTourUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                          <Globe className="w-6 h-6 text-white" />
                        </a>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-foreground">{property.title}</h1>
                    {property.featured && <Star className="w-5 h-5 text-amber-500 fill-current" />}
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {property.location.address}, {property.location.city}, {property.location.state} {property.location.zipCode && `- ${property.location.zipCode}`}
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      {getPropertyTypeLabel(property.propertyType)}
                    </span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-3xl font-bold text-primary">{formatPrice(property.price, property.priceType)}</div>
                  <div className="text-muted-foreground">{getPriceTypeLabel(property.priceType)}</div>
                </div>
              </div>

              <PropertySocialShare property={property} />

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-6 py-4 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>Call Agent</span>
                </a>
                <a href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I'd like to schedule a viewing for ${property.title}`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                  <Calendar className="w-5 h-5" />
                  <span>Schedule Viewing</span>
                </a>
                <a href={`mailto:${property.agent.contact.email}?subject=Inquiry about ${property.title}`} className="flex items-center justify-center gap-3 px-6 py-4 border-2 border-border text-foreground rounded-xl font-semibold hover:border-primary hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>Email Agent</span>
                </a>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
              <div className="prose prose-gray dark:prose-invert max-w-none whitespace-pre-wrap text-muted-foreground leading-relaxed">
                {property.description}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Property Highlights</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Bed className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                      <p className="text-xl font-bold text-foreground">{property.features.bedrooms} BHK</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Bath className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                      <p className="text-xl font-bold text-foreground">{property.features.bathrooms}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Square className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Built-up Area</p>
                      <p className="text-xl font-bold text-foreground">{formatArea(property.features.area)}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Car className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Parking</p>
                      <p className="text-xl font-bold text-foreground">{property.features.parking} Cars</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Amenities & Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Interior Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {interiorFeatures.map((feature, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-xl hover:bg-primary/5 transition-colors">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.name}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Location & Neighborhood</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {nearbyPlaces.map((place, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <place.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{place.name}</h3>
                      <p className="text-sm text-muted-foreground">{place.type} • {place.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <p className="text-sm text-primary">
                  <strong>Location Advantage:</strong> Prime Whitefield location with excellent connectivity to major IT parks, 
                  shopping malls, hospitals, schools, and the metro station. Easy access to Outer Ring Road and Whitefield Main Road.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-24 space-y-6">
              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Price Breakdown</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Price</span>
                    <span className="text-foreground font-medium">{formatPrice(property.price, property.priceType)}</span>
                  </div>
                  {property.offer && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>{property.offer.discountType === 'percentage' ? `${property.offer.discountValue}% Discount` : 'Special Offer'}</span>
                      <span>-₹{Math.round(property.price * (property.offer.discountValue / 100)).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Registration & Stamp Duty</span>
                    <span className="text-foreground font-medium">~₹{Math.round(property.price * 0.056).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Maintenance Deposit</span>
                    <span className="text-foreground font-medium">₹{property.priceType === 'rent' ? '50,000' : '2,00,000'}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between text-lg font-bold">
                    <span className="text-foreground">Estimated Total</span>
                    <span className="text-primary">
                      {formatPrice(
                        property.price + Math.round(property.price * 0.056) + (property.offer ? Math.round(property.price * (property.offer.discountValue / 100)) : 0) - (property.offer ? Math.round(property.price * (property.offer.discountValue / 100)) : 0) + (property.priceType === 'rent' ? 50000 : 200000),
                        property.priceType
                      )}
                    </span>
                  </div>
                </dl>
              </div>

              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-2">Schedule a Visit</h3>
                <p className="text-white/80 text-sm mb-4">Book a private viewing at your convenience</p>
                <a href="/booking" className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-white/90 transition-colors">
                  Book Now
                  <ArrowLeft className="w-4 h-4 -rotate-90" />
                </a>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Property Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Property ID</span><span className="text-foreground font-mono">{property._id}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Year Built</span><span className="text-foreground">{property.features.yearBuilt}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Furnishing</span><span className="text-foreground">{property.features.furnished ? 'Fully Furnished' : 'Unfurnished'}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Flooring</span><span className="text-foreground">Marble & Wooden</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Balconies</span><span className="text-foreground">3</span></div>
                  <div className="flex justify-between"><span className="text-muted-negative">Facing</span><span className="text-foreground">North-East</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Ownership</span><span className="text-foreground">Freehold</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Availability</span><span className="text-foreground">Immediate</span></div>
                </dl>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Loan Assistance</h3>
                <p className="text-sm text-muted-foreground mb-4">We partner with leading banks for quick home loan approval</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm text-foreground">Pre-approved loan check in 5 mins</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Check className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-foreground">Interest rates starting 8.5%</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <Check className="w-5 h-5 text-amber-500" />
                    <span className="text-sm text-foreground">Zero processing fee offers</span>
                  </div>
                </div>
                <a href="/loans" className="mt-4 block text-center text-sm text-primary font-medium hover:underline">Check Eligibility</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Listing Agent</h2>
          <Link href={`/agents/${property.agent.slug.current}`} className="group flex items-start gap-4 p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all">
            <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              {property.agent.photo ? (
                <Image
                  src={urlFor(property.agent.photo as any).width(80).height(80).url()}
                  alt={property.agent.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              ) : (
                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></path></svg>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{property.agent.name}</h3>
              <p className="text-sm text-muted-foreground">{property.agent.title}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-current text-amber-500" />{property.agent.rating}</span>
                <span>{property.agent.reviewsCount} reviews</span>
                <span>{property.agent.propertiesSold} properties sold</span>
                <span>{property.agent.experienceYears} yrs exp</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {property.agent.specialties?.slice(0, 3).map((spec, i) => (
                  <span key={i} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">{spec}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <a href={`tel:${property.agent.contact.phone}`} className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors text-center">
                <Phone className="w-4 h-4 inline mr-1" />
                Call
              </a>
              <a href={`https://wa.me/${property.agent.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-border text-foreground rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors text-center">
                WhatsApp
              </a>
            </div>
          </Link>
        </div>
      </div>

      <Chatbot 
        propertyTitle={property.title} 
        propertySlug={property.slug.current}
        companyName="VRJ Realty"
        logo="/logo.svg"
      />
    </div>
  )
}