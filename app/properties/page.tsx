'use client'

import { useState, useEffect } from 'react'
import { PropertyCard } from '@/app/components/PropertyCard'
import { SearchFilter } from '@/app/components/SearchFilter'
import { Tagline } from '@/app/components/Tagline'
import { Filter, Grid, List, Loader2, MapPin, Building, Home, DollarSign, Bed, Bath, Square, X } from 'lucide-react'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'
import Link from 'next/link'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'

const propertyTypes = [
  { value: 'apartment', label: 'Apartment', icon: Building },
  { value: 'house', label: 'House', icon: Home },
  { value: 'villa', label: 'Villa', icon: Home },
  { value: 'commercial', label: 'Commercial', icon: Building },
  { value: 'land', label: 'Land', icon: MapPin },
]

const priceTypes = [
  { value: 'sale', label: 'For Sale' },
  { value: 'rent', label: 'For Rent' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'featured', label: 'Featured First' },
]

const mockProperties = [
  {
    _id: '1',
    title: 'Luxury Villa in Whitefield',
    slug: { current: 'luxury-villa-whitefield' },
    price: 25000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield' },
    features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-1' } }],
    status: 'available' as const,
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
    amenities: ['Pool', 'Garden', 'Gym', 'Security', 'Parking', 'Club House'],
  },
  {
    _id: '2',
    title: 'Modern Apartment in Koramangala',
    slug: { current: 'modern-apartment-koramangala' },
    price: 8500000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Koramangala' },
    features: { bedrooms: 3, bathrooms: 2, area: 1800, parking: 1, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-2' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Priya Sharma', slug: { current: 'priya-sharma' }, photo: { _type: 'image', asset: { _ref: 'agent-2' } }, title: 'Property Consultant' },
    category: { name: 'Residential', slug: { current: 'residential' } },
    amenities: ['Security', 'Parking', 'Elevator', 'Power Backup', 'Gym'],
  },
  {
    _id: '3',
    title: 'Commercial Space in MG Road',
    slug: { current: 'commercial-space-mg-road' },
    price: 150000,
    priceType: 'rent' as const,
    propertyType: 'commercial' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'MG Road' },
    features: { bedrooms: 0, bathrooms: 2, area: 2000, parking: 5, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-3' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Amit Patel', slug: { current: 'amit-patel' }, photo: { _type: 'image', asset: { _ref: 'agent-3' } }, title: 'Commercial Specialist' },
    category: { name: 'Commercial', slug: { current: 'commercial' } },
    amenities: ['Parking', 'Security', 'Power Backup', 'AC', 'Maintenance Staff'],
  },
  {
    _id: '4',
    title: 'Spacious 3BHK in Indiranagar',
    slug: { current: 'spacious-3bhk-indiranagar' },
    price: 12000000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Indiranagar' },
    features: { bedrooms: 3, bathrooms: 2, area: 2200, parking: 1, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-4' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Sunita Reddy', slug: { current: 'sunita-reddy' }, photo: { _type: 'image', asset: { _ref: 'agent-4' } }, title: 'Residential Expert' },
    category: { name: 'Residential', slug: { current: 'residential' } },
    amenities: ['Pool', 'Gym', 'Security', 'Parking', 'Club House', 'Garden'],
  },
  {
    _id: '5',
    title: 'Premium Plot in Chikkamagaluru',
    slug: { current: 'premium-plot-chikkamagaluru' },
    price: 4500000,
    priceType: 'sale' as const,
    propertyType: 'land' as const,
    location: { city: 'Chikkamagaluru', state: 'Karnataka', address: 'Malleswaram' },
    features: { bedrooms: 0, bathrooms: 0, area: 5000, parking: 0, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-5' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Kiran Shetty', slug: { current: 'kiran-shetty' }, photo: { _type: 'image', asset: { _ref: 'agent-5' } }, title: 'Land Specialist' },
    category: { name: 'Land', slug: { current: 'land' } },
    amenities: ['Water Supply', 'Electricity', 'Road Access', 'Compound Wall'],
  },
  {
    _id: '6',
    title: 'Elegant Villa in Electronic City',
    slug: { current: 'elegant-villa-electronic-city' },
    price: 18000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Electronic City' },
    features: { bedrooms: 4, bathrooms: 3, area: 3200, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-6' } }],
    status: 'available' as const,
    featured: false,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Deepak Jain', slug: { current: 'deepak-jain' }, photo: { _type: 'image', asset: { _ref: 'agent-6' } }, title: 'Villa Specialist' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
    amenities: ['Pool', 'Garden', 'Gym', 'Security', 'Parking', 'Club House', 'Home Theater'],
  },
  {
    _id: '7',
    title: 'Cozy 2BHK in HSR Layout',
    slug: { current: 'cozy-2bhk-hsr-layout' },
    price: 35000,
    priceType: 'rent' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'HSR Layout' },
    features: { bedrooms: 2, bathrooms: 2, area: 1200, parking: 1, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-7' } }],
    status: 'available' as const,
    featured: false,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Meera Nair', slug: { current: 'meera-nair' }, photo: { _type: 'image', asset: { _ref: 'agent-7' } }, title: 'Rental Specialist' },
    category: { name: 'Residential', slug: { current: 'residential' } },
    amenities: ['Security', 'Parking', 'Elevator', 'Power Backup', 'Gym'],
  },
  {
    _id: '8',
    title: 'Independent House in Jayanagar',
    slug: { current: 'independent-house-jayanagar' },
    price: 15000000,
    priceType: 'sale' as const,
    propertyType: 'house' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Jayanagar' },
    features: { bedrooms: 4, bathrooms: 3, area: 2800, parking: 2, furnished: false },
    images: [{ _type: 'image', asset: { _ref: 'image-8' } }],
    status: 'available' as const,
    featured: false,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Residential', slug: { current: 'residential' } },
    amenities: ['Garden', 'Parking', 'Security', 'Power Backup', 'Borewell'],
  },
  {
    _id: '9',
    title: 'Office Space in Whitefield',
    slug: { current: 'office-space-whitefield' },
    price: 80000,
    priceType: 'rent' as const,
    propertyType: 'commercial' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield' },
    features: { bedrooms: 0, bathrooms: 2, area: 1500, parking: 3, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-9' } }],
    status: 'available' as const,
    featured: false,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Amit Patel', slug: { current: 'amit-patel' }, photo: { _type: 'image', asset: { _ref: 'agent-3' } }, title: 'Commercial Specialist' },
    category: { name: 'Commercial', slug: { current: 'commercial' } },
    amenities: ['AC', 'Security', 'Parking', 'Power Backup', 'Elevator', 'Cafeteria'],
  },
]

const categories = [
  { _id: '1', name: 'All', slug: { current: 'all' }, count: 245 },
  { _id: '2', name: 'Apartments', slug: { current: 'apartments' }, count: 120 },
  { _id: '3', name: 'Villas', slug: { current: 'villas' }, count: 45 },
  { _id: '4', name: 'Independent Houses', slug: { current: 'houses' }, count: 38 },
  { _id: '5', name: 'Commercial', slug: { current: 'commercial' }, count: 22 },
  { _id: '6', name: 'Land/Plots', slug: { current: 'land' }, count: 20 },
]

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filteredProperties, setFilteredProperties] = useState(mockProperties)
  const [showFilters, setShowFilters] = useState(false)
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all')
  const [loading, setLoading] = useState(false)

  const updateUrl = (params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams.toString())
    Object.entries(params).forEach(([key, value]) => {
      if (value) newParams.set(key, value)
      else newParams.delete(key)
    })
    router.push(`${pathname}?${newParams.toString()}`, { scroll: false })
  }

  const handleSearch = (filters: Record<string, any>) => {
    setLoading(true)
    setTimeout(() => {
      let results = [...mockProperties]
      
      if (filters.query) {
        const query = filters.query.toLowerCase()
        results = results.filter(p => 
          p.title.toLowerCase().includes(query) ||
          p.location.city.toLowerCase().includes(query) ||
          p.location.address.toLowerCase().includes(query)
        )
      }
      if (filters.category && filters.category !== 'all') {
        results = results.filter(p => p.category?.slug.current === filters.category)
      }
      if (filters.propertyType) {
        results = results.filter(p => p.propertyType === filters.propertyType)
      }
      if (filters.priceType) {
        results = results.filter(p => p.priceType === filters.priceType)
      }
      if (filters.minPrice) {
        results = results.filter(p => p.price >= parseInt(filters.minPrice))
      }
      if (filters.maxPrice) {
        results = results.filter(p => p.price <= parseInt(filters.maxPrice))
      }
      if (filters.minBedrooms) {
        results = results.filter(p => (p.features?.bedrooms || 0) >= parseInt(filters.minBedrooms))
      }
      if (filters.city) {
        results = results.filter(p => p.location.city.toLowerCase().includes(filters.city.toLowerCase()))
      }
      if (filters.furnished) {
        results = results.filter(p => p.features?.furnished)
      }

      switch (filters.sortBy) {
        case 'price_asc':
          results.sort((a, b) => a.price - b.price)
          break
        case 'price_desc':
          results.sort((a, b) => b.price - a.price)
          break
        case 'oldest':
          results.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
          break
        case 'featured':
          results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
          break
        default:
          results.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      }

      setFilteredProperties(results)
      setLoading(false)
    }, 300)
  }

  const clearCategory = () => {
    setActiveCategory('all')
    updateUrl({ category: '' })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="minimal" className="py-12 px-4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => {
                  setActiveCategory(cat.slug.current)
                  updateUrl({ category: cat.slug.current === 'all' ? '' : cat.slug.current })
                }}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  activeCategory === cat.slug.current
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-background text-foreground hover:bg-muted border border-border'
                )}
              >
                {cat.name} <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-background rounded-2xl border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Filters</h3>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden p-1 rounded hover:bg-muted text-muted-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className={cn('space-y-4', !showFilters && 'lg:hidden')}>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Property Type</label>
                    <div className="space-y-2">
                      {propertyTypes.map((type) => (
                        <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
                          <span className="flex items-center gap-2 text-sm text-foreground">
                            <type.icon className="w-4 h-4 text-muted-foreground" />
                            {type.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Listing Type</label>
                    <div className="space-y-2">
                      {priceTypes.map((type) => (
                        <label key={type.value} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="priceType" className="w-4 h-4 text-primary focus:ring-primary" />
                          <span className="text-sm text-foreground">{type.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Price Range</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input type="number" placeholder="Min (₹)" className="px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                      <input type="number" placeholder="Max (₹)" className="px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Bedrooms</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button key={num} className="flex-1 py-2 px-3 text-sm border border-border bg-background rounded-lg hover:border-primary hover:text-primary transition-colors">
                          {num}+
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary rounded border-border focus:ring-primary" />
                      <span className="text-sm text-foreground">Furnished Only</span>
                    </label>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Sort By</label>
                    <select className="w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                      {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <button className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Apply Filters
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-2">Need Help?</h3>
                <p className="text-white/80 text-sm mb-4">Talk to our property experts for personalized recommendations.</p>
                <a href="/contact" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Contact Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></path></svg>
                </a>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {activeCategory === 'all' ? 'All Properties' : categories.find(c => c.slug.current === activeCategory)?.name || 'Properties'}
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredProperties.length} propert{filteredProperties.length === 1 ? 'y' : 'ies'} found
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select className="px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <div className="flex border border-border rounded-lg overflow-hidden">
                  <button onClick={() => setViewMode('grid')} className={cn('p-2 transition-colors', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}>
                    <Grid className="w-5 h-5" />
                  </button>
                  <button onClick={() => setViewMode('list')} className={cn('p-2 transition-colors', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted')}>
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-background rounded-2xl border border-border overflow-hidden animate-pulse">
                    <div className="aspect-[4/3] bg-muted" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                      <div className="h-3 bg-muted rounded w-1/3" />
                      <div className="h-6 bg-muted rounded w-1/4 mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="text-center py-16">
                <Home className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search criteria</p>
                <button onClick={() => { setActiveCategory('all'); updateUrl({ category: '' }) }} className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProperties.map((property) => (
                      <PropertyCard key={property._id} property={property} variant="default" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredProperties.map((property) => (
                      <PropertyCard key={property._id} property={property} variant="compact" />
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
                  <button className="w-10 h-10 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">10</button>
                  <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                    Next
                  </button>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}