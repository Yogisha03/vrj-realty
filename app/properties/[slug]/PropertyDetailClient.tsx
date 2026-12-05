'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { 
  MapPin, Bed, Bath, Square, Car, Home, Building, 
  Heart, Share2, Calendar, Phone, Mail, ArrowLeft, 
  Check, Star, Tag, ExternalLink, ChevronRight,
  Video, Globe, Layers, Key, Wifi, Wind, Sun, Trees, MessageSquare
} from 'lucide-react'
import Link from 'next/link'
import { cn, formatPrice, formatArea, getPropertyTypeLabel, getPriceTypeLabel, getStatusLabel, getStatusColor } from '@/app/lib/utils'
import { PropertySocialShare } from '@/app/components/SocialShare'
import { Chatbot } from '@/app/components/Chatbot'
import { urlFor } from '@/app/lib/sanity'
import { propertySchema } from '@/app/lib/seo'

interface PropertyDetailClientProps {
  property: any
  whatsappLink: string
}

export function PropertyDetailClient({ property, whatsappLink }: PropertyDetailClientProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const [showChatbot, setShowChatbot] = useState(true)
  const [favorite, setFavorite] = useState(false)

  const images = property.images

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
                {images.slice(0, 8).map((image: any, index: number) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={cn(
                      'relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all',
                      currentImage === index ? 'border-primary' : 'border-transparent hover:border-primary/50'
                    )}
                    aria-label={`View image ${index + 1}`}
                    aria-current={currentImage === index ? 'true' : 'false'}
                  >
                    <Image
                      src={urlFor(image as any).width(200).height(150).url()}
                      alt={image.alt || `${property.title} - Image ${index + 1}`}
                      fill
                      className="object-cover transition-transform hover:scale-105"
                      sizes="100px"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{formatArea(property.location)}</span>
                  </div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{property.title}</h1>
                  <p className="text-xl font-bold text-primary">{formatPrice(property.price, property.priceType)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <PropertySocialShare property={property} />
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Bedrooms', value: property.features.bedrooms, icon: Bed, suffix: property.features.bedrooms === 0 ? 'Studio' : 'BHK' },
                  { label: 'Bathrooms', value: property.features.bathrooms, icon: Bath, suffix: 'Bath' },
                  { label: 'Area', value: formatArea(property.features.area), icon: Square, suffix: '' },
                  { label: 'Parking', value: property.features.parking, icon: Car, suffix: property.features.parking === 1 ? 'Spot' : 'Spots' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="text-lg font-semibold text-foreground flex items-center gap-1">
                        {item.value} {item.suffix && <span className="text-sm font-normal text-muted-foreground">{item.suffix}</span>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{property.description}</p>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((amenity: any, index: number) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <amenity.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{amenity.name}</p>
                      <p className="text-sm text-muted-foreground">{amenity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Nearby Places</h2>
              <div className="space-y-3">
                {property.nearbyPlaces.map((place: any, index: number) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <place.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{place.name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />{place.distance} • {place.type}
                      </p>
                    </div>
                  </div>
                ))}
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
                  <div className="flex justify-between"><span className="text-muted-foreground">Facing</span><span className="text-foreground">North-East</span></div>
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

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Your Agent</h3>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {property.agent.photo ? (
                      <Image
                        src={urlFor(property.agent.photo as any).width(56).height(56).url()}
                        alt={property.agent.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{property.agent.name}</p>
                    <p className="text-sm text-muted-foreground">{property.agent.title}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current text-amber-500" />{property.agent.rating} ({property.agent.reviewsCount} reviews)
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href={`tel:${property.agent.contact.phone}`} className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium text-center hover:bg-green-600 transition-colors">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Call
                  </a>
                  <a href={`https://wa.me/${property.agent.contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 px-3 py-2 border border-border text-foreground rounded-lg text-sm font-medium text-center hover:border-primary hover:text-primary transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Chatbot
        propertyTitle={property.title}
        propertySlug={property.slug.current}
        companyName="VRJ Developers and Interiors"
        logo="/logo.svg"
      />
    </div>
  )
}