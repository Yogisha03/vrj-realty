export interface SanityImage {
  _type?: string
  asset?: {
    _ref: string
    _type?: string
  }
  alt?: string
  caption?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface Location {
  address?: string
  city?: string
  state?: string
  zipCode?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Features {
  bedrooms?: number
  bathrooms?: number
  area?: number
  parking?: number
  furnished?: boolean
  yearBuilt?: number
}

export interface Agent {
  _id?: string
  name: string
  slug: { current: string }
  title?: string
  bio?: string
  photo?: SanityImage
  contact?: {
    phone?: string
    email?: string
    whatsapp?: string
    officeAddress?: string
  }
  socialLinks?: {
    linkedin?: string
    instagram?: string
    facebook?: string
    twitter?: string
  }
  licenseNumber?: string
  languages?: string[]
  specialties?: string[]
  experienceYears?: number
  propertiesSold?: number
  rating?: number
  reviewsCount?: number
  featured?: boolean
}

export interface Category {
  _id?: string
  name: string
  slug: { current: string }
  description?: string
  icon?: string
  image?: SanityImage
  count?: number
}

export interface Offer {
  _id: string
  title: string
  slug: { current: string }
  description?: string
  discountType: 'percentage' | 'fixed' | 'financing' | 'service'
  discountValue: number
  terms?: string
  validFrom: string
  validUntil: string
  bannerImage?: SanityImage
  badgeText?: string
  badgeColor?: 'red' | 'orange' | 'green' | 'blue' | 'purple'
  featured?: boolean
  applicableProperties?: Property[]
}

export interface Property {
  _id: string
  title: string
  slug: { current: string }
  description?: string
  price: number
  priceType: 'sale' | 'rent'
  propertyType: 'apartment' | 'house' | 'villa' | 'commercial' | 'land'
  location?: Location
  features?: Features
  amenities?: string[] | { name: string; icon: any; description: string }[]
  images?: SanityImage[]
  videoUrl?: string
  virtualTourUrl?: string
  status: 'available' | 'pending' | 'sold' | 'rented' | 'off_market'
  featured?: boolean
  newArrival?: boolean
  publishedAt?: string
  agent?: Agent
  category?: Category
  offer?: Offer
  seo?: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: SanityImage
  }
}

export interface Booking {
  _id: string
  property: Property
  userId: string
  userEmail: string
  userName: string
  userPhone?: string
  bookingType: 'viewing' | 'virtual_tour' | 'consultation'
  preferredDate: string
  alternateDate?: string
  timeSlot?: 'morning' | 'afternoon' | 'evening'
  message?: string
  status: 'pending' | 'confirmed' | 'rescheduled' | 'cancelled' | 'completed'
  agentNotes?: string
  confirmedAt?: string
  cancelledAt?: string
  cancellationReason?: string
}

export interface UserProfile {
  id: string
  email: string
  fullName?: string
  phone?: string
  avatarUrl?: string
  favorites: string[]
  bookings: Booking[]
  createdAt: string
  updatedAt: string
}

export interface SearchFilters {
  category?: string
  propertyType?: string
  priceType?: 'sale' | 'rent'
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  minArea?: number
  maxArea?: number
  city?: string
  state?: string
  amenities?: string[]
  furnished?: boolean
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'oldest' | 'featured'
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

