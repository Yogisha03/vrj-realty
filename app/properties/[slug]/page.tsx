import Image from 'next/image'
import { 
  MapPin, Bed, Bath, Square, Car, Home, Building, 
  Heart, Share2, Calendar, Phone, Mail, ArrowLeft, 
  Check, Star, Tag, ExternalLink, ChevronRight,
  Video, Globe, Layers, Key, Wifi, Wind, Sun, Trees
} from 'lucide-react'
import Link from 'next/link'
import { cn, formatPrice, formatArea, getPropertyTypeLabel, getPriceTypeLabel, getStatusLabel, getStatusColor } from '@/app/lib/utils'
import { PropertySocialShare } from '@/app/components/SocialShare'
import { urlFor } from '@/app/lib/sanity'
import { generatePropertyMetadata, propertySchema } from '@/app/lib/seo'
import { Metadata } from 'next'
import { PropertyDetailClient } from './PropertyDetailClient'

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
    address: 'Whitefield, Bengaluru, Karnataka 560066',
    coordinates: { lat: 12.9698, lng: 77.7499 }
  },
  features: { 
    bedrooms: 4, 
    bathrooms: 3, 
    area: 3500, 
    parking: 2, 
    yearBuilt: 2023,
    furnished: true
  },
  images: [
    { _type: 'image', asset: { _ref: 'image-1' }, alt: 'Villa exterior view' },
    { _type: 'image', asset: { _ref: 'image-2' }, alt: 'Living room' },
    { _type: 'image', asset: { _ref: 'image-3' }, alt: 'Kitchen' },
    { _type: 'image', asset: { _ref: 'image-4' }, alt: 'Master bedroom' },
    { _type: 'image', asset: { _ref: 'image-5' }, alt: 'Swimming pool' },
    { _type: 'image', asset: { _ref: 'image-6' }, alt: 'Garden view' },
  ],
  status: 'available' as const,
  featured: true,
  newArrival: true,
  publishedAt: new Date().toISOString(),
  agent: { 
    name: 'Rajesh Kumar', 
    slug: { current: 'rajesh-kumar' }, 
    photo: { _type: 'image', asset: { _ref: 'agent-1' } }, 
    title: 'Senior Agent',
    rating: 4.9,
    reviewsCount: 127,
    propertiesSold: 89,
    experienceYears: 15,
    specialties: ['Luxury Villas', 'Investment Properties', 'Whitefield'],
    contact: {
      phone: '+91 98765 43210',
      email: 'rajesh.kumar@vrjrealty.com',
      whatsapp: '+91 98765 43210'
    }
  },
  category: { name: 'Luxury', slug: { current: 'luxury' } },
  offer: {
    _id: 'offer-1',
    title: 'Limited Time Offer',
    slug: { current: 'limited-time-offer' },
    discountType: 'percentage' as const,
    discountValue: 5,
    validFrom: new Date().toISOString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    badgeText: 'Limited Time Offer',
    badgeColor: 'red' as const,
  },
  amenities: [
    { name: 'Swimming Pool', icon: Wifi, description: 'Temperature controlled, 25m length' },
    { name: 'Home Theater', icon: Video, description: '12-seater with Dolby Atmos' },
    { name: 'Gym', icon: Globe, description: 'Fully equipped with cardio & weights' },
    { name: 'Wine Cellar', icon: Layers, description: 'Climate controlled, 500 bottle capacity' },
    { name: 'Smart Home', icon: Key, description: 'Full automation with voice control' },
    { name: 'Staff Quarters', icon: Home, description: 'Separate 2BHK for staff' },
    { name: 'Walk-in Closets', icon: Layers, description: 'In all bedrooms' },
    { name: 'Smart Lighting', icon: Wifi, description: 'App & voice controlled' },
    { name: 'Climate Control', icon: Wind, description: 'Zone-wise AC system' },
    { name: 'Video Door Phone', icon: Video, description: 'Smart security' },
    { name: 'Water Purifier', icon: Sun, description: 'RO + UV + UF' },
    { name: 'Home Automation', icon: Globe, description: 'Full smart home' },
    { name: 'Sound System', icon: Key, description: 'Multi-room audio' },
  ],
  nearbyPlaces: [
    { name: 'Phoenix Marketcity', distance: '2.5 km', type: 'Shopping Mall', icon: Building },
    { name: 'Vydehi Hospital', distance: '1.8 km', type: 'Hospital', icon: Home },
    { name: 'Delhi Public School', distance: '3.2 km', type: 'School', icon: Globe },
    { name: 'Kadugodi Metro', distance: '1.2 km', type: 'Metro Station', icon: Video },
    { name: 'ITPL Tech Park', distance: '4.5 km', type: 'Business Hub', icon: Building },
    { name: 'Forum Mall', distance: '5.1 km', type: 'Shopping Mall', icon: Building },
  ],
}

export const metadata: Metadata = generatePropertyMetadata(mockProperty)

export default function PropertyDetailPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, I'm interested in ${mockProperty.title} (${mockProperty.slug.current}). Could you share more details?`)}`

  return (
    <PropertyDetailClient property={mockProperty} whatsappLink={whatsappLink} />
  )
}