'use client'

import { useState } from 'react'
import Link from 'next/link'
import PropertyCard from '@/app/components/PropertyCard'
import { Tagline } from '@/app/components/Tagline'
import { Sparkles, Calendar, Star, ArrowRight, Filter, X } from 'lucide-react'
import { cn, formatPrice } from '@/app/lib/utils'

const mockNewArrivals = [
  {
    _id: '1',
    title: 'Ultra Luxury Penthouse in UB City',
    slug: { current: 'ultra-luxury-penthouse-ub-city' },
    price: 45000000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'UB City, Vittal Mallya Road' },
    features: { bedrooms: 4, bathrooms: 4, area: 5500, parking: 3, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-1' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
  {
    _id: '2',
    title: 'Smart 2BHK in Sarjapur Road',
    slug: { current: 'smart-2bhk-sarjapur-road' },
    price: 7200000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Sarjapur Road' },
    features: { bedrooms: 2, bathrooms: 2, area: 1350, parking: 1, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-new-2' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Priya Sharma', slug: { current: 'priya-sharma' }, photo: { _type: 'image', asset: { _ref: 'agent-2' } }, title: 'Property Consultant' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '3',
    title: 'Sprawling Villa in Chikkamagaluru Estate',
    slug: { current: 'sprawling-villa-chikkamagaluru-estate' },
    price: 12500000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Chikkamagaluru', state: 'Karnataka', address: 'Coffee Estate, Chikkamagaluru' },
    features: { bedrooms: 4, bathrooms: 3, area: 4200, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-3' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: { _type: 'image', asset: { _ref: 'agent-5' } }, title: 'Land Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
  {
    _id: '4',
    title: 'Modern Office Space in Embassy Tech Village',
    slug: { current: 'modern-office-space-embassy-tech-village' },
    price: 180000,
    priceType: 'rent' as const,
    propertyType: 'commercial' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Embassy Tech Village, Devarabeesanahalli' },
    features: { bedrooms: 0, bathrooms: 3, area: 3500, parking: 8, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-4' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Amit Patel', slug: { current: 'amit-patel' }, photo: { _type: 'image', asset: { _ref: 'agent-3' } }, title: 'Commercial Specialist' },
    category: { name: 'Commercial', slug: { current: 'commercial' } },
  },
  {
    _id: '5',
    title: 'Premium Residential Plot in Devanahalli',
    slug: { current: 'premium-residential-plot-devanahalli' },
    price: 3800000,
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Devanahalli, Near Airport' },
    features: { bedrooms: 0, bathrooms: 0, area: 2400, parking: 0, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-new-5' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: { _type: 'image', asset: { _ref: 'agent-5' } }, title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
  },
  {
    _id: '6',
    title: 'Designer 3BHK in Indiranagar',
    slug: { current: 'designer-3bhk-indiranagar' },
    price: 14500000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Indiranagar 100 Feet Road' },
    features: { bedrooms: 3, bathrooms: 3, area: 2400, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-6' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Sunita Reddy', slug: { current: 'sunita-reddy' }, photo: { _type: 'image', asset: { _ref: 'agent-4' } }, title: 'Residential Expert' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '7',
    title: 'Luxury Rental Villa in Whitefield',
    slug: { current: 'luxury-rental-villa-whitefield' },
    price: 250000,
    priceType: 'rent' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield, Near ITPL' },
    features: { bedrooms: 4, bathrooms: 3, area: 3800, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-7' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Meera Nair', slug: { current: 'meera-nair' }, photo: { _type: 'image', asset: { _ref: 'agent-7' } }, title: 'Rental Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
  {
    _id: '8',
    title: 'Independent House in JP Nagar',
    slug: { current: 'independent-house-jp-nagar' },
    price: 16500000,
    priceType: 'sale' as const,
    propertyType: 'house' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'JP Nagar 8th Phase' },
    features: { bedrooms: 4, bathrooms: 3, area: 3000, parking: 2, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-new-8' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Deepak Jain', slug: { current: 'deepak-jain' }, photo: { _type: 'image', asset: { _ref: 'agent-6' } }, title: 'Villa Specialist' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '9',
    title: 'Retail Space in Phoenix Marketcity Mall',
    slug: { current: 'retail-space-phoenix-mall' },
    price: 350000,
    priceType: 'rent' as const,
    propertyType: 'commercial' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Phoenix Marketcity, Whitefield' },
    features: { bedrooms: 0, bathrooms: 2, area: 1200, parking: 0, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-new-9' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Amit Patel', slug: { current: 'amit-patel' }, photo: { _type: 'image', asset: { _ref: 'agent-3' } }, title: 'Commercial Specialist' },
    category: { name: 'Commercial', slug: { current: 'commercial' } },
  },
  {
    _id: '10',
    title: 'Farmhouse Plot in Chikkamagaluru Hills',
    slug: { current: 'farmhouse-plot-chikkamagaluru-hills' },
    price: 5500000,
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Chikkamagaluru', state: 'Karnataka', address: 'Mullayanagiri Foothills' },
    features: { bedrooms: 0, bathrooms: 0, area: 10000, parking: 0, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-new-10' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: { _type: 'image', asset: { _ref: 'agent-5' } }, title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
  },
  {
    _id: '11',
    title: 'Service Apartment in Koramangala',
    slug: { current: 'service-apartment-koramangala' },
    price: 85000,
    priceType: 'rent' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Koramangala 4th Block' },
    features: { bedrooms: 2, bathrooms: 2, area: 1100, parking: 1, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-11' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Meera Nair', slug: { current: 'meera-nair' }, photo: { _type: 'image', asset: { _ref: 'agent-7' } }, title: 'Rental Specialist' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
  {
    _id: '12',
    title: 'Villa in Prestige Golfshire',
    slug: { current: 'villa-prestige-golfshire' },
    price: 28000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Prestige Golfshire, Nandi Hills Road' },
    features: { bedrooms: 5, bathrooms: 4, area: 4800, parking: 3, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-new-12' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    agent: { name: 'Deepak Jain', slug: { current: 'deepak-jain' }, photo: { _type: 'image', asset: { _ref: 'agent-6' } }, title: 'Villa Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
]

const stats = [
  { value: '12', label: 'New This Week', icon: Sparkles },
  { value: '8', label: 'Ready to Move', icon: Calendar },
  { value: '4', label: 'Under Construction', icon: Star },
  { value: '3', label: 'Exclusive Pre-Launch', icon: Sparkles },
]

export default function NewArrivalsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')

  const sortedProperties = [...mockNewArrivals].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc': return a.price - b.price
      case 'price_desc': return b.price - a.price
      case 'oldest': return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
      default: return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    }
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <Tagline variant="inline" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Fresh Listings Just Arrived</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Be the first to discover the latest properties added to our portfolio. 
            New homes, investment opportunities, and rental listings updated daily.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="p-4 bg-background rounded-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">All New Arrivals</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {sortedProperties.length} propert{filteredProperties.length === 1 ? 'y' : 'ies'} added recently
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
            <div className="flex border border-border rounded-lg overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              </button>
              <button onClick={() => setViewMode('list')} className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProperties.map((property) => (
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
                images={property.images.map(img => img.asset._ref)}
                agent={{
                  name: property.agent.name,
                  photo: property.agent.photo.asset._ref,
                  phone: '+91 98765 43210',
                  email: 'agent@vrjrealty.com'
                }}
                listedDate={property.publishedAt}
                featured={property.featured}
                variant="default"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedProperties.map((property) => (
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
                images={property.images.map(img => img.asset._ref)}
                agent={{
                  name: property.agent.name,
                  photo: property.agent.photo.asset._ref,
                  phone: '+91 98765 43210',
                  email: 'agent@vrjrealty.com'
                }}
                listedDate={property.publishedAt}
                featured={property.featured}
                variant="compact"
              />
            ))}
          </div>
        )}

        <div className="flex items-center justify-center gap-2 mt-10">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors disabled:opacity-50" disabled>
            Previous
          </button>
          <button className="w-10 h-10 rounded-lg bg-primary text-primary-foreground font-medium">1</button>
          <button className="w-10 h-10 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">2</button>
          <button className="w-10 h-10 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">3</button>
          <span className="px-2 text-muted-foreground">...</span>
          <button className="w-10 h-10 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">5</button>
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            Next
          </button>
        </div>
      </div>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-pink-5/10 dark:from-primary/20 dark:via-gray-900 dark:to-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Never Miss a New Listing</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get instant notifications when new properties matching your criteria are listed.
          </p>
          <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-input bg-background rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
            <button type="submit" className="w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all">
              Subscribe for Alerts
            </button>
          </form>
          <p className="text-sm text-muted-foreground mt-4">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  )
}

const filteredProperties = mockNewArrivals

