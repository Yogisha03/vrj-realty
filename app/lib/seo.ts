import { Metadata } from 'next'
import type { Property, Agent } from '@/app/types'

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
const companyName = 'VRJ Developers and Interiors'
const companyTagline = 'Your dream is our Goal'
const defaultDescription = 'Find your dream home with VRJ Developers and Interiors. Browse properties for sale and rent in Bengaluru and Chikkamagaluru. Expert agents, verified listings, and personalized service.'
const defaultImage = '/og-image.jpg'
const twitterHandle = '@vrjrealty'

function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`
}

function absoluteImageUrl(image?: string): string {
  if (!image) return absoluteUrl(defaultImage)
  if (image.startsWith('http')) return image
  return absoluteUrl(image)
}

export function generateWebsiteMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    title: {
      default: `${companyName} - ${companyTagline}`,
      template: `%s | ${companyName}`,
    },
    description: defaultDescription,
    keywords: ['real estate', 'property', 'buy', 'rent', 'Bengaluru', 'Chikkamagaluru', 'VRJ Developers and Interiors', 'homes', 'apartments', 'villas', 'commercial property', 'land'],
    authors: [{ name: companyName }],
    creator: companyName,
    publisher: companyName,
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: siteUrl,
      siteName: companyName,
      title: `${companyName} - ${companyTagline}`,
      description: defaultDescription,
      images: [
        {
          url: absoluteImageUrl(defaultImage),
          width: 1200,
          height: 630,
          alt: companyName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title: `${companyName} - ${companyTagline}`,
      description: defaultDescription,
      images: [absoluteImageUrl(defaultImage)],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
    ...overrides,
  }
}

export function generatePropertyMetadata(property: Property): Metadata {
  const url = `/properties/${property.slug.current}`
  const priceText = property.priceType === 'rent' 
    ? `₹${property.price.toLocaleString('en-IN')}/month` 
    : `₹${property.price.toLocaleString('en-IN')}`
  const title = `${property.title} - ${priceText} | ${companyName}`
  const description = property.description 
    ? `${property.description.substring(0, 160)}...` 
    : `Beautiful ${property.propertyType} in ${property.location?.city || 'prime location'} with ${property.features?.bedrooms || 'spacious'} bedrooms. ${priceText}.`
  
  const images = property.images?.map((img, index) => ({
    url: absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(img as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`),
    width: 1200,
    height: 800,
    alt: `${property.title} - Image ${index + 1}`,
  })) || [{ url: absoluteImageUrl(defaultImage), width: 1200, height: 630, alt: property.title }]

  return {
    title,
    description,
    keywords: [
      property.propertyType,
      property.priceType === 'sale' ? 'buy' : 'rent',
      property.location?.city || '',
      property.location?.state || '',
      'property',
      'real estate',
      companyName,
    ].filter(Boolean),
    authors: [{ name: companyName }],
    robots: 'index, follow',
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: absoluteUrl(url),
      siteName: companyName,
      title,
      description,
      images,
      publishedTime: property.publishedAt,
      modifiedTime: property.publishedAt,
      authors: property.agent?.name ? [property.agent.name] : [companyName],
      section: 'Real Estate',
      tags: [
        property.propertyType,
        property.priceType,
        property.location?.city || '',
        property.category?.name || '',
      ].filter(Boolean),
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: images.map(img => img.url),
    },
    other: {
      'property:price': property.price.toString(),
      'property:price_currency': 'INR',
      'property:property_type': property.propertyType,
      'property:bedrooms': property.features?.bedrooms?.toString() || '',
      'property:bathrooms': property.features?.bathrooms?.toString() || '',
      'property:area': property.features?.area?.toString() || '',
      'property:location': `${property.location?.city}, ${property.location?.state}`,
      'property:status': property.status,
    },
    ...property.seo ? {
      title: property.seo.metaTitle || title,
      description: property.seo.metaDescription || description,
      openGraph: {
        title: property.seo.metaTitle || title,
        description: property.seo.metaDescription || description,
        images: property.seo.ogImage ? [{
          url: absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(property.seo.ogImage as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`),
          width: 1200,
          height: 630,
          alt: property.title,
        }] : images,
      },
    } : {},
  }
}

export function generateAgentMetadata(agent: Agent): Metadata {
  const url = `/agents/${agent.slug.current}`
  const title = `${agent.name} - ${agent.title || 'Real Estate Agent'} | ${companyName}`
  const description = agent.bio 
    ? `${agent.bio.substring(0, 160)}...` 
    : `Connect with ${agent.name}, ${agent.title || 'experienced real estate agent'} at ${companyName}. ${agent.experienceYears || 'Years'} of experience, ${agent.propertiesSold || 'properties'} sold.`

  const image = agent.photo 
    ? absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(agent.photo as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`)
    : absoluteImageUrl(defaultImage)

  return {
    title,
    description,
    keywords: [
      agent.name,
      'real estate agent',
      'realtor',
      agent.specialties?.join(', ') || '',
      companyName,
    ].filter(Boolean),
    authors: [{ name: agent.name }],
    robots: 'index, follow',
    openGraph: {
      type: 'profile',
      locale: 'en_IN',
      url: absoluteUrl(url),
      siteName: companyName,
      title,
      description,
      images: [{ url: image, width: 400, height: 400, alt: agent.name }],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [image],
    },
  }
}

export function generateCategoryMetadata(category: { name: string; slug: { current: string }; description?: string; image?: any }): Metadata {
  const url = `/properties/category/${category.slug.current}`
  const title = `${category.name} Properties for Sale & Rent | ${companyName}`
  const description = category.description 
    ? `${category.description.substring(0, 160)}...` 
    : `Browse ${category.name.toLowerCase()} properties for sale and rent in Bengaluru and Chikkamagaluru. Find verified listings with photos, prices, and agent details.`

  const image = category.image 
    ? absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(category.image as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`)
    : absoluteImageUrl(defaultImage)

  return {
    title,
    description,
    keywords: [
      category.name.toLowerCase(),
      'properties',
      'buy',
      'rent',
      'real estate',
      companyName,
    ],
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: absoluteUrl(url),
      siteName: companyName,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: category.name }],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [image],
    },
  }
}

export function generateSearchMetadata(params: Record<string, any>): Metadata {
  const parts: string[] = []
  if (params.priceType) parts.push(params.priceType === 'sale' ? 'Buy' : 'Rent')
  if (params.propertyType) parts.push(params.propertyType.charAt(0).toUpperCase() + params.propertyType.slice(1))
  if (params.category) parts.push(params.category)
  if (params.city) parts.push(params.city)
  if (params.state) parts.push(params.state)
  
  const title = parts.length > 0 
    ? `${parts.join(' ')} Properties | ${companyName}`
    : `Property Search | ${companyName}`
  
  const description = `Search ${parts.join(' ').toLowerCase() || 'properties'} for sale and rent. Filter by price, bedrooms, location, and more. Verified listings from ${companyName}.`

  return {
    title,
    description,
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: absoluteUrl('/properties'),
      siteName: companyName,
      title,
      description,
      images: [{ url: absoluteImageUrl(defaultImage), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [absoluteImageUrl(defaultImage)],
    },
  }
}

export function generateStructuredData(data: any): string {
  return JSON.stringify(data, null, 2)
}

export const propertySchema = (property: Property) => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  '@id': absoluteUrl(`/properties/${property.slug.current}`),
  name: property.title,
  description: property.description,
  url: absoluteUrl(`/properties/${property.slug.current}`),
  image: property.images?.map((img) => 
    absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(img as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`)
  ) || [absoluteImageUrl(defaultImage)],
  offers: {
    '@type': 'Offer',
    price: property.price,
    priceCurrency: 'INR',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: property.price,
      priceCurrency: 'INR',
      unitText: property.priceType === 'rent' ? 'month' : '',
    },
    availability: property.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    seller: {
      '@type': 'RealEstateAgent',
      name: property.agent?.name || companyName,
      telephone: property.agent?.contact?.phone || process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE,
      email: property.agent?.contact?.email || process.env.NEXT_PUBLIC_COMPANY_EMAIL,
    },
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: property.location?.address,
    addressLocality: property.location?.city,
    addressRegion: property.location?.state,
    postalCode: property.location?.zipCode,
    addressCountry: 'IN',
  },
  geo: property.location?.coordinates ? {
    '@type': 'GeoCoordinates',
    latitude: property.location.coordinates.lat,
    longitude: property.location.coordinates.lng,
  } : undefined,
  numberOfRooms: property.features?.bedrooms,
  floorSize: property.features?.area ? {
    '@type': 'QuantitativeValue',
    value: property.features.area,
    unitCode: 'SQF',
  } : undefined,
  numberOfBathroomsTotal: property.features?.bathrooms,
  yearBuilt: property.features?.yearBuilt,
  petsAllowed: Array.isArray(property.amenities) && property.amenities.some(a => typeof a === 'string' ? a.includes('Pet Friendly') : a.name.includes('Pet Friendly')),
  amenityFeature: property.amenities?.map((amenity) => ({
    '@type': 'LocationFeatureSpecification',
    name: typeof amenity === 'string' ? amenity : amenity.name,
    value: true,
  })),
  datePosted: property.publishedAt,
  status: property.status === 'available' ? 'https://schema.org/ForSale' : 'https://schema.org/SoldOut',
})

export const agentSchema = (agent: Agent) => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': absoluteUrl(`/agents/${agent.slug.current}`),
  name: agent.name,
  description: agent.bio,
  url: absoluteUrl(`/agents/${agent.slug.current}`),
  image: agent.photo 
    ? absoluteImageUrl(`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(agent.photo as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}`)
    : absoluteImageUrl(defaultImage),
  telephone: agent.contact?.phone,
  email: agent.contact?.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: agent.contact?.officeAddress,
    addressCountry: 'IN',
  },
  worksFor: {
    '@type': 'RealEstateCompany',
    name: companyName,
    url: siteUrl,
  },
  knowsAbout: agent.specialties || [],
  yearsExperience: agent.experienceYears,
  numberOfPropertiesSold: agent.propertiesSold,
  ratingValue: agent.rating,
  reviewCount: agent.reviewsCount,
  sameAs: [
    agent.socialLinks?.linkedin,
    agent.socialLinks?.facebook,
    agent.socialLinks?.instagram,
    agent.socialLinks?.twitter,
  ].filter(Boolean),
})

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'RealEstateCompany',
  '@id': siteUrl,
  name: companyName,
  url: siteUrl,
  logo: absoluteImageUrl('/logo.svg'),
  image: absoluteImageUrl(defaultImage),
  description: defaultDescription,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  telephone: process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE,
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL,
  sameAs: [
    'https://facebook.com/vrjrealty',
    'https://instagram.com/vrjrealty',
    'https://linkedin.com/company/vrjrealty',
    'https://twitter.com/vrjrealty',
  ],
  foundingDate: '2020',
  knowsAbout: [
    'Residential Real Estate',
    'Commercial Real Estate',
    'Property Management',
    'Real Estate Investment',
    'Property Valuation',
  ],
  areaServed: [
    {
      '@type': 'City',
      name: 'Bengaluru',
    },
    {
      '@type': 'City',
      name: 'Chikkamagaluru',
    },
    {
      '@type': 'State',
      name: 'Karnataka',
    },
  ],
  priceRange: '₹₹',
})

