'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import PropertyCard from '@/app/components/PropertyCard'
import { Tagline } from '@/app/components/Tagline'
import { Heart, Trash2, Filter, X, Bell, Share2, ArrowRight, Check, Star, Clock } from 'lucide-react'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'

const mockFavorites = [
  {
    _id: '1',
    title: 'Luxury Villa in Whitefield',
    slug: { current: 'luxury-villa-whitefield' },
    price: 25000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield Main Road' },
    features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2, furnished: true },
    images: [{ _type: 'image', asset: { _ref: 'image-1' } }],
    status: 'available' as const,
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
    addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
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
    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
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
    addedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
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
    addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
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
    addedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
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
    addedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const sortOptions = [
  { value: 'recent', label: 'Recently Added' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Listings' },
]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(mockFavorites)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('recent')
  const [selectAll, setSelectAll] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('vrj-favorites')
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('vrj-favorites', JSON.stringify(favorites))
  }, [favorites])

  const sortedFavorites = [...favorites].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc': return a.price - b.price
      case 'price_desc': return b.price - a.price
      case 'newest': return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      default: return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
    }
  })

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.filter(p => p._id !== id))
  }

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedIds([])
    } else {
      setSelectedIds(sortedFavorites.map(p => p._id))
    }
    setSelectAll(!selectAll)
  }

  const handleBulkDelete = () => {
    setFavorites(prev => prev.filter(p => !selectedIds.includes(p._id)))
    setSelectedIds([])
    setSelectAll(false)
  }

  const handleShare = (property: typeof mockFavorites[0]) => {
    const url = `${window.location.origin}/properties/${property.slug.current}`
    const text = `Check out this property: ${property.title} - ${formatPrice(property.price, property.priceType)}`
    if (navigator.share) {
      navigator.share({ title: property.title, text, url })
    } else {
      navigator.clipboard.writeText(url)
      alert('Link copied to clipboard!')
    }
  }

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
            <Heart className="w-12 h-12 text-rose-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">No Favorites Yet</h2>
          <p className="text-muted-foreground mb-8">
            Start exploring properties and save your favorites by clicking the heart icon.
          </p>
          <Link href="/properties" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
            Browse Properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="minimal" className="py-12 px-4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
              <Heart className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Favorites</h1>
              <p className="text-muted-foreground">{favorites.length} propert{favorites.length === 1 ? 'y' : 'ies'} saved</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectAll}
              onChange={handleSelectAll}
              className="w-5 h-5 text-primary rounded border-border focus:ring-primary"
            />
            <label className="text-sm font-medium text-foreground cursor-pointer">Select All ({selectedIds.length} selected)</label>
          </div>
          <div className="flex items-center gap-3">
            {selectedIds.length > 0 && (
              <button
                onClick={handleBulkDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors text-sm flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Remove Selected
              </button>
            )}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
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
            {sortedFavorites.map((property) => (
              <div key={property._id} className="relative group">
                <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <label className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all',
                    selectedIds.includes(property._id) 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-muted-foreground hover:text-red-500'
                  )}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(property._id)}
                      onChange={() => toggleSelect(property._id)}
                      className="sr-only"
                    />
                    {selectedIds.includes(property._id) ? <Check className="w-5 h-5" /> : <Heart className="w-5 h-5 fill-current" />}
                  </label>
                  <button
                    onClick={() => handleShare(property)}
                    className="w-10 h-10 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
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
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedFavorites.map((property) => (
              <div key={property._id} className="flex items-center gap-4 group">
                <label className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer transition-all flex-shrink-0',
                  selectedIds.includes(property._id) 
                    ? 'bg-red-500 text-white' 
                    : 'bg-muted text-muted-foreground hover:bg-red-500 hover:text-white'
                )}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(property._id)}
                    onChange={() => toggleSelect(property._id)}
                    className="sr-only"
                  />
                  {selectedIds.includes(property._id) ? <Check className="w-5 h-5" /> : <Heart className="w-5 h-5 fill-current" />}
                </label>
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
                <div className="flex items-center gap-2 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleShare(property)} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setShowDeleteConfirm(property._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-background rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold text-foreground mb-2">Remove from favorites?</h3>
              <p className="text-muted-foreground mb-6">This property will be removed from your saved list.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-colors">
                  Cancel
                </button>
                <button onClick={() => { toggleFavorite(showDeleteConfirm); setShowDeleteConfirm(null) }} className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-pink-5/10 dark:from-primary/20 dark:via-gray-900 dark:to-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Take the Next Step?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule viewings for your favorite properties or get expert advice on your shortlist.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25">
              Schedule Viewings
            </Link>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-semibold text-lg hover:bg-green-500 hover:text-white transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

