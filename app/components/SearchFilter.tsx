'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, X, SlidersHorizontal, ChevronDown, MapPin, Home, Building, DollarSign, Bed, Bath, Square, Tag } from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'

interface SearchFilterProps {
  categories: { _id: string; name: string; slug: { current: string } }[]
  onSearch: (filters: Record<string, any>) => void
  initialFilters?: Record<string, any>
}

export function SearchFilter({ categories, onSearch, initialFilters = {} }: SearchFilterProps) {
  const [expanded, setExpanded] = useState(false)
  const [filters, setFilters] = useState<Record<string, any>>({
    query: '',
    category: '',
    propertyType: '',
    priceType: '',
    minPrice: '',
    maxPrice: '',
    minBedrooms: '',
    maxBedrooms: '',
    minBathrooms: '',
    maxBathrooms: '',
    minArea: '',
    maxArea: '',
    city: '',
    state: '',
    amenities: [],
    furnished: false,
    sortBy: 'newest',
    ...initialFilters,
  })
  const [showAdvanced, setShowAdvanced] = useState(false)

  useEffect(() => {
    const debounce = setTimeout(() => {
      onSearch(filters)
    }, 300)
    return () => clearTimeout(debounce)
  }, [filters, onSearch])

  const handleChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      query: '',
      category: '',
      propertyType: '',
      priceType: '',
      minPrice: '',
      maxPrice: '',
      minBedrooms: '',
      maxBedrooms: '',
      minBathrooms: '',
      maxBathrooms: '',
      minArea: '',
      maxArea: '',
      city: '',
      state: '',
      amenities: [],
      furnished: false,
      sortBy: 'newest',
    })
  }

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === 'sortBy') return false
    if (key === 'amenities') return value.length > 0
    if (typeof value === 'boolean') return value
    return value !== ''
  })

  const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'villa', label: 'Villa' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'land', label: 'Land' },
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

  const commonAmenities = [
    'Parking', 'Garden', 'Pool', 'Gym', 'Security', 'Elevator',
    'Balcony', 'Terrace', 'Storage', 'AC', 'Heating', 'Furnished',
    'Modular Kitchen', 'Wardrobes', 'Power Backup', 'Water Supply',
    'Maintenance Staff', 'Club House', 'Play Area', 'Jogging Track'
  ]

  return (
    <div className="bg-background border-b border-border sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => handleChange('query', e.target.value)}
                placeholder="Search properties, locations, keywords..."
                className="w-full pl-10 pr-4 py-3 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={filters.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="px-4 py-3 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[180px]"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.slug.current}>{cat.name}</option>
                ))}
              </select>

              <select
                value={filters.propertyType}
                onChange={(e) => handleChange('propertyType', e.target.value)}
                className="px-4 py-3 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[160px] hidden sm:block"
              >
                <option value="">All Types</option>
                {propertyTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>

              <select
                value={filters.priceType}
                onChange={(e) => handleChange('priceType', e.target.value)}
                className="px-4 py-3 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-[140px] hidden md:block"
              >
                <option value="">Buy/Rent</option>
                {priceTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>

              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="px-4 py-3 border border-input bg-background rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-muted transition-colors hidden lg:flex"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Advanced
                <ChevronDown className={cn('w-4 h-4 transition-transform', showAdvanced && 'rotate-180')} />
              </button>

              <button
                onClick={() => setExpanded(!expanded)}
                className="lg:hidden px-4 py-3 border border-input bg-background rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters
                <ChevronDown className={cn('w-4 h-4 transition-transform', expanded && 'rotate-180')} />
              </button>
            </div>
          </div>

          {(expanded || showAdvanced) && (
            <div className={cn('mt-4 space-y-4 animate-slide-down', 'lg:grid lg:grid-cols-12 lg:gap-4')}>
              <div className="lg:col-span-4 space-y-3">
                <label className="text-sm font-medium text-foreground">Price Range (₹)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleChange('minPrice', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleChange('maxPrice', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <label className="text-sm font-medium text-foreground">Bedrooms</label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={filters.minBedrooms}
                    onChange={(e) => handleChange('minBedrooms', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                  <select
                    value={filters.maxBedrooms}
                    onChange={(e) => handleChange('maxBedrooms', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5+</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <label className="text-sm font-medium text-foreground">Bathrooms</label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={filters.minBathrooms}
                    onChange={(e) => handleChange('minBathrooms', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                  <select
                    value={filters.maxBathrooms}
                    onChange={(e) => handleChange('maxBathrooms', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3+</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <label className="text-sm font-medium text-foreground">Area (sq ft)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minArea}
                    onChange={(e) => handleChange('minArea', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxArea}
                    onChange={(e) => handleChange('maxArea', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <label className="text-sm font-medium text-foreground">Location</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="City"
                    value={filters.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={filters.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                    className="px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <label className="text-sm font-medium text-foreground">Amenities</label>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-2">
                  {commonAmenities.map((amenity) => (
                    <label
                      key={amenity}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm cursor-pointer transition-colors',
                        'border border-border bg-background hover:bg-muted',
                        filters.amenities.includes(amenity) && 'border-primary bg-primary/10 text-primary'
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(amenity)}
                        onChange={(e) =>
                          handleChange(
                            'amenities',
                            e.target.checked
                              ? [...filters.amenities, amenity]
                              : filters.amenities.filter((a: string) => a !== amenity)
                          )
                        }
                        className="w-4 h-4 text-primary rounded border-border focus:ring-primary"
                      />
                      {amenity}
                    </label>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.furnished}
                    onChange={(e) => handleChange('furnished', e.target.checked)}
                    className="w-4 h-4 text-primary rounded border-border focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-foreground">Furnished Only</span>
                </label>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <label className="text-sm font-medium text-foreground">Sort By</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleChange('sortBy', e.target.value)}
                  className="w-full px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {Object.entries(filters).map(([key, value]) => {
                if (key === 'sortBy' || key === 'query' || key === 'amenities') return null
                if (typeof value === 'boolean' && !value) return null
                if (!value) return null
                return (
                  <span key={key} className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}: {Array.isArray(value) ? value.join(', ') : value}
                    <button
                      onClick={() => handleChange(key, typeof value === 'boolean' ? false : '')}
                      className="ml-1 hover:text-primary/70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )
              })}
              {filters.amenities.length > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                  Amenities: {filters.amenities.length} selected
                    <button
                      onClick={() => handleChange('amenities', [])}
                      className="ml-1 hover:text-primary/70"
                    >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="ml-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

