import { Metadata } from 'next'
import { HeroTagline } from '@/app/components/Tagline'
import PropertyCard from '@/app/components/PropertyCard'
import { BusinessCard } from '@/app/components/BusinessCard'
import { Interior } from '@/app/components/Interior'
import { getFeaturedProperties, getNewArrivals, getCategories, getOffers } from '@/app/lib/sanity'
import { generateWebsiteMetadata } from '@/app/lib/seo'
import Link from 'next/link'
import { ArrowRight, Building, Home, Star, Tag, MapPin, TrendingUp, Award, Shield, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

export const metadata: Metadata = generateWebsiteMetadata()

const mockFeaturedProperties = [
  {
    _id: '1',
    title: 'Luxury Villa in Whitefield',
    slug: { current: 'luxury-villa-whitefield' },
    price: 25000000,
    priceTag: 'Starting from 1.5 Cr',
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield' },
    features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2 },
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
    status: 'available' as const,
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
  {
    _id: '2',
    title: 'Modern Apartment in Koramangala',
    slug: { current: 'modern-apartment-koramangala' },
    price: 8500000,
    priceTag: 'Starting from 85 L',
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Koramangala' },
    features: { bedrooms: 3, bathrooms: 2, area: 1800, parking: 1 },
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Priya Sharma', slug: { current: 'priya-sharma' }, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', title: 'Property Consultant' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '3',
    title: 'Premium Plot in Whitefield',
    slug: { current: 'premium-plot-whitefield' },
    price: 12000000,
    priceTag: 'Starting from 1.2 Cr',
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield' },
    features: { bedrooms: 0, bathrooms: 0, area: 2400, parking: 0 },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80'],
    status: 'available' as const,
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
  },
]

const mockNewArrivals = [
  {
    _id: '4',
    title: 'Spacious 3BHK in Indiranagar',
    slug: { current: 'spacious-3bhk-indiranagar' },
    price: 12000000,
    priceTag: 'Starting from 1.2 Cr',
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Indiranagar' },
    features: { bedrooms: 3, bathrooms: 2, area: 2200, parking: 1 },
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Sunita Reddy', slug: { current: 'sunita-reddy' }, photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', title: 'Residential Expert' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '5',
    title: 'Premium Plot in Chikkamagaluru',
    slug: { current: 'premium-plot-chikkamagaluru' },
    price: 4500000,
    priceTag: 'Starting from 45 L',
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Chikkamagaluru', state: 'Karnataka', address: 'Malleswaram' },
    features: { bedrooms: 0, bathrooms: 0, area: 5000, parking: 0 },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80'],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
  },
  {
    _id: '6',
    title: 'Elegant Villa in Electronic City',
    slug: { current: 'elegant-villa-electronic-city' },
    price: 18000000,
    priceTag: 'Starting from 1.8 Cr',
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Electronic City' },
    features: { bedrooms: 4, bathrooms: 3, area: 3200, parking: 2 },
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80'],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Deepak Jain', slug: { current: 'deepak-jain' }, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', title: 'Villa Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
]

const mockCategories = [
  { _id: '1', name: 'Apartments', slug: { current: 'apartments' }, icon: 'building', count: 45 },
  { _id: '2', name: 'Villas', slug: { current: 'villas' }, icon: 'home', count: 23 },
  { _id: '3', name: 'Commercial', slug: { current: 'commercial' }, icon: 'briefcase', count: 18 },
  { _id: '4', name: 'Land/Plots', slug: { current: 'land' }, icon: 'map-pin', count: 32 },
  { _id: '5', name: 'Luxury', slug: { current: 'luxury' }, icon: 'crown', count: 12 },
]

const mockOffers: Array<{
  _id: string
  title: string
  slug: { current: string }
  description: string
  discountType: 'percentage' | 'fixed' | 'service' | 'financing'
  discountValue: number
  validUntil: string
  badgeText: string
  badgeColor: 'red' | 'blue' | 'green' | 'orange' | 'purple'
  bannerImage: { _type: string; asset: { _ref: string } }
}> = [
  {
    _id: '1',
    title: 'Festival Season Offer',
    slug: { current: 'festival-season-offer' },
    description: 'Get up to 5% discount on property booking during festival season',
    discountType: 'percentage',
    discountValue: 5,
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    badgeText: 'Limited Time',
    badgeColor: 'red',
    bannerImage: { _type: 'image', asset: { _ref: 'offer-1' } },
  },
  {
    _id: '2',
    title: 'First Time Buyer Special',
    slug: { current: 'first-time-buyer-special' },
    description: 'Free legal consultation and documentation support for first-time home buyers',
    discountType: 'service',
    discountValue: 0,
    validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    badgeText: 'Exclusive',
    badgeColor: 'blue',
    bannerImage: { _type: 'image', asset: { _ref: 'offer-2' } },
  },
]

const stats = [
  { value: '500+', label: 'Properties Listed', icon: Building },
  { value: '50+', label: 'Expert Agents', icon: Users },
  { value: '15+', label: 'Years Experience', icon: Award },
  { value: '98%', label: 'Client Satisfaction', icon: Star },
]

const features = [
  { icon: Shield, title: 'Verified Listings', description: 'All properties verified by our expert team for authenticity' },
  { icon: MapPin, title: 'Prime Locations', description: 'Properties in the most sought-after areas of Bengaluru & Chikkamagaluru' },
  { icon: TrendingUp, title: 'Investment Advisory', description: 'Expert guidance for maximum ROI on your real estate investment' },
  { icon: Users, title: 'Dedicated Support', description: 'Personal relationship manager from inquiry to possession' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white to-pink-5/5 dark:from-primary/10 dark:via-gray-900 dark:to-rose-900/10" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-pink-500 to-rose-500" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New Properties Added Daily
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Find Your Perfect{' '}
              <span className="bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Dream Home
              </span>{' '}
              with VRJ Developers and Interiors
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Bengaluru & Chikkamagaluru&apos;s most trusted real estate partner. 
              Verified listings, expert guidance, and personalized service for buying, 
              selling, or renting your ideal property.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <Link
                href="/properties"
                className="group w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                Explore Properties
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                Schedule a Viewing
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>RERA Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>15+ Years Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span>10,000+ Happy Families</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-rose-500" />
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>

          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-transparent dark:from-gray-900/50" />
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Buy', href: '/properties?priceType=sale', icon: Home, gradientClass: 'from-blue-500 to-blue-600', count: '200+ Properties' },
                { label: 'Rent', href: '/properties?priceType=rent', icon: Building, gradientClass: 'from-emerald-500 to-emerald-600', count: '150+ Properties' },
                { label: 'Invest', href: '/properties?category=commercial', icon: TrendingUp, gradientClass: 'from-amber-500 to-orange-500', count: 'High ROI Options' },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="relative group p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden"
                  >
                    <div className={cn('absolute inset-0 bg-gradient-to-br', item.gradientClass, 'opacity-0 group-hover:opacity-100 transition-opacity duration-300')} />
                    <div className="relative z-10">
                      <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform', item.gradientClass)}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-white transition-colors">{item.label}</h3>
                    <p className="text-muted-foreground group-hover:text-white/80 transition-colors mt-1">{item.count}</p>
                    <div className="mt-4 flex items-center gap-2 text-primary group-hover:text-white transition-colors">
                      <span className="font-medium">View Properties</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            })}
            </div>
          </div>
        </div>

        <HeroTagline />
      </section>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const StatIcon = stat.icon
              return (
                <div key={stat.label} className="text-center p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <StatIcon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-muted-foreground mt-1">{stat.label}</div>
                </div>
              )
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const FeatureIcon = feature.icon
              return (
                <div key={feature.title} className="p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <FeatureIcon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Properties</h2>
              <p className="text-muted-foreground mt-2">Handpicked selections from our premium portfolio</p>
            </div>
            <Link
              href="/properties"
              className="hidden sm:inline-flex items-center gap-2 text-primary font-medium hover:underline flex items-center"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockFeaturedProperties.map((property) => (
              <PropertyCard
                key={property._id}
                id={property._id}
                title={property.title}
                location={`${property.location.address}, ${property.location.city}`}
                price={property.price}
                bedrooms={property.features.bedrooms}
                bathrooms={property.features.bathrooms}
                area={property.features.area}
                propertyType={property.propertyType}
                images={property.images}
                agent={undefined}
                listedDate={property.publishedAt}
                featured={property.featured}
                variant="default"
                hidePrice={true}
              />
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              View All Properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">New Arrivals</h2>
              <p className="text-muted-foreground mt-2">Fresh listings just added to our portfolio</p>
            </div>
            <Link
              href="/properties/new-arrivals"
              className="hidden sm:inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockNewArrivals.map((property) => (
              <PropertyCard
                key={property._id}
                id={property._id}
                title={property.title}
                location={`${property.location.address}, ${property.location.city}`}
                price={property.price}
                bedrooms={property.features.bedrooms}
                bathrooms={property.features.bathrooms}
                area={property.features.area}
                propertyType={property.propertyType}
                images={property.images}
                agent={undefined}
                listedDate={property.publishedAt}
                featured={property.featured}
                variant="default"
                hidePrice={true}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Property Categories</h2>
            <p className="text-muted-foreground mt-2">Explore properties by type</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {mockCategories.map((category) => (
              <Link
                key={category._id}
                href={`/properties/category/${category.slug.current}`}
                className="group p-6 text-center bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {category.icon === 'building' && <Building className="w-8 h-8 text-primary group-hover:text-white" />}
                  {category.icon === 'home' && <Home className="w-8 h-8 text-primary group-hover:text-white" />}
                  {category.icon === 'briefcase' && <Building className="w-8 h-8 text-primary group-hover:text-white" />}
                  {category.icon === 'map-pin' && <MapPin className="w-8 h-8 text-primary group-hover:text-white" />}
                  {category.icon === 'crown' && <Star className="w-8 h-8 text-primary group-hover:text-white" />}
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{category.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{category.count} properties</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-pink-5/10 dark:from-primary/20 dark:via-gray-900 dark:to-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Special Offers</h2>
            <p className="text-muted-foreground mt-2">Limited time offers on premium properties</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {mockOffers.map((offer) => (
              <div
                key={offer._id}
                className="relative p-6 lg:p-8 rounded-2xl bg-background border border-border overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    offer.badgeColor === 'red' ? 'bg-red-500 text-white' :
                    offer.badgeColor === 'blue' ? 'bg-blue-500 text-white' :
                    offer.badgeColor === 'green' ? 'bg-green-500 text-white' :
                    offer.badgeColor === 'orange' ? 'bg-orange-500 text-white' :
                    'bg-purple-500 text-white'
                  }`}>
                    {offer.badgeText}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{offer.title}</h3>
                <p className="text-muted-foreground mb-4">{offer.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-semibold text-primary">
                    {offer.discountType === 'percentage' ? `${offer.discountValue}% OFF` :
                     offer.discountType === 'fixed' ? `₹${offer.discountValue.toLocaleString()} OFF` :
                     'FREE SERVICE'}
                  </span>
                  <span className="text-muted-foreground">
                    Valid till {new Date(offer.validUntil).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <Link
                  href="/offers"
                  className="mt-6 inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Interior variant="section" />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Why Choose VRJ Developers and Interiors?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                With over 15 years of experience in Bengaluru and Chikkamagaluru real estate market, 
                we have helped thousands of families find their dream homes and investors maximize their returns.
              </p>
              <div className="space-y-4">
                {[
                  'Verified & Legal Clear Properties',
                  'Transparent Pricing - No Hidden Charges',
                  'Expert Legal & Documentation Support',
                  'Post-Sale Assistance & Property Management',
                  'Free Site Visits & Virtual Tours',
                  'Home Loan Assistance from Top Banks',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <BusinessCard variant="elegant" />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Find Your Dream Home?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our expert agents are ready to help you find the perfect property. 
            Schedule a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
            >
              Schedule Free Consultation
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-semibold text-lg hover:bg-green-500 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

