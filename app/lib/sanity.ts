import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url'

function createSanityClient() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
  const token = process.env.SANITY_API_READ_TOKEN

  if (!projectId) {
    return null
  }

  return createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    useCdn: process.env.NODE_ENV === 'production',
    token,
  })
}

export const sanityClient = createSanityClient()

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null

function createSafeImageBuilder() {
  return {
    image: (source: SanityImageSource) => {
      if (!builder) {
        return {
          width: () => ({ height: () => ({ url: () => '/placeholder.svg' }), url: () => '/placeholder.svg' }),
          height: () => ({ url: () => '/placeholder.svg' }),
          url: () => '/placeholder.svg'
        }
      }
      try {
        const img = builder.image(source)
        return {
          width: (w: number) => ({
            height: (h: number) => ({
              url: () => {
                try {
                  return img.width(w).height(h).url()
                } catch {
                  return '/placeholder.svg'
                }
              }
            }),
            url: () => {
              try {
                return img.width(w).url()
              } catch {
                return '/placeholder.svg'
              }
            }
          }),
          height: (h: number) => ({
            url: () => {
              try {
                return img.height(h).url()
              } catch {
                return '/placeholder.svg'
              }
            }
          }),
          url: () => {
            try {
              return img.url()
            } catch {
              return '/placeholder.svg'
            }
          }
        }
      } catch {
        return {
          width: () => ({ height: () => ({ url: () => '/placeholder.svg' }), url: () => '/placeholder.svg' }),
          height: () => ({ url: () => '/placeholder.svg' }),
          url: () => '/placeholder.svg'
        }
      }
    }
  }
}

const safeBuilder = createSafeImageBuilder()

export function urlFor(source: SanityImageSource) {
  return safeBuilder.image(source)
}

export async function getProperties(params?: {
  category?: string
  propertyType?: string
  priceType?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  status?: string
  featured?: boolean
  newArrival?: boolean
  limit?: number
  offset?: number
}) {
  const filters: string[] = ['_type == "property"']

  if (params?.category) {
    filters.push(`category->slug.current == "${params.category}"`)
  }
  if (params?.propertyType) {
    filters.push(`propertyType == "${params.propertyType}"`)
  }
  if (params?.priceType) {
    filters.push(`priceType == "${params.priceType}"`)
  }
  if (params?.minPrice !== undefined) {
    filters.push(`price >= ${params.minPrice}`)
  }
  if (params?.maxPrice !== undefined) {
    filters.push(`price <= ${params.maxPrice}`)
  }
  if (params?.bedrooms !== undefined) {
    filters.push(`features.bedrooms >= ${params.bedrooms}`)
  }
  if (params?.status) {
    filters.push(`status == "${params.status}"`)
  } else {
    filters.push(`status == "available"`)
  }
  if (params?.featured) {
    filters.push(`featured == true`)
  }
  if (params?.newArrival) {
    filters.push(`newArrival == true`)
  }

  const query = `*[${filters.join(' && ')}] | order(publishedAt desc) [${params?.offset || 0}...${(params?.offset || 0) + (params?.limit || 12)}] {
    _id,
    title,
    slug,
    price,
    priceType,
    propertyType,
    location,
    features,
    images,
    status,
    featured,
    newArrival,
    publishedAt,
    "agent": agent->{name, slug, photo, contact, title},
    "category": category->{name, slug},
    "offer": offer->{title, discountType, discountValue, badgeText, badgeColor}
  }`

  if (!sanityClient) return []
  return sanityClient.fetch(query)
}

export async function getPropertyBySlug(slug: string) {
  const query = `*[_type == "property" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    price,
    priceType,
    propertyType,
    location,
    features,
    amenities,
    images,
    videoUrl,
    virtualTourUrl,
    status,
    featured,
    newArrival,
    publishedAt,
    seo,
    "agent": agent->{name, slug, title, bio, photo, contact, socialLinks, licenseNumber, languages, specialties, experienceYears, propertiesSold, rating, reviewsCount},
    "category": category->{name, slug, description},
    "offer": offer->{title, description, discountType, discountValue, terms, validUntil, badgeText, badgeColor}
  }`

  if (!sanityClient) return null
  return sanityClient.fetch(query, { slug })
}

export async function getFeaturedProperties(limit = 6) {
  return getProperties({ featured: true, limit })
}

export async function getNewArrivals(limit = 8) {
  return getProperties({ newArrival: true, limit })
}

export async function getCategories() {
  const query = `*[_type == "category" && active == true] | order(order asc) {
    _id,
    name,
    slug,
    description,
    icon,
    image,
    "count": count(*[_type == "property" && references(^._id) && status == "available"])
  }`
  if (!sanityClient) return []
  return sanityClient.fetch(query)
}

export async function getAgents(params?: { featured?: boolean; limit?: number }) {
  const filters: string[] = ['_type == "agent"', 'active == true']
  if (params?.featured) filters.push('featured == true')

  const query = `*[${filters.join(' && ')}] | order(featured desc, name asc) [0...${params?.limit || 10}] {
    _id,
    name,
    slug,
    title,
    bio,
    photo,
    contact,
    socialLinks,
    licenseNumber,
    languages,
    specialties,
    experienceYears,
    propertiesSold,
    rating,
    reviewsCount,
    featured
  }`

  if (!sanityClient) return []
  return sanityClient.fetch(query)
}

export async function getAgentBySlug(slug: string) {
  const query = `*[_type == "agent" && slug.current == $slug && active == true][0] {
    _id,
    name,
    slug,
    title,
    bio,
    photo,
    contact,
    socialLinks,
    licenseNumber,
    languages,
    specialties,
    experienceYears,
    propertiesSold,
    rating,
    reviewsCount,
    "properties": *[_type == "property" && agent._ref == ^._id && status == "available"] | order(publishedAt desc) [0...6] {
      _id, title, slug, price, priceType, propertyType, location, features, images, status
    }
  }`

  if (!sanityClient) return null
  return sanityClient.fetch(query, { slug })
}

export async function getOffers(params?: { featured?: boolean; active?: boolean; limit?: number }) {
  const filters: string[] = ['_type == "offer"']
  if (params?.active !== false) {
    const now = new Date().toISOString()
    filters.push(`validFrom <= "${now}"`)
    filters.push(`validUntil >= "${now}"`)
    filters.push(`active == true`)
  }
  if (params?.featured) filters.push('featured == true')

  const query = `*[${filters.join(' && ')}] | order(priority desc, validFrom asc) [0...${params?.limit || 10}] {
    _id,
    title,
    slug,
    description,
    discountType,
    discountValue,
    terms,
    validFrom,
    validUntil,
    bannerImage,
    badgeText,
    badgeColor,
    featured,
    "applicableProperties": applicableProperties[]->{_id, title, slug, price, images.0}
  }`

  if (!sanityClient) return []
  return sanityClient.fetch(query)
}

export async function getPropertyCount(filters?: Parameters<typeof getProperties>[0]) {
  const filterParts: string[] = ['_type == "property"']
  if (filters?.category) filterParts.push(`category->slug.current == "${filters.category}"`)
  if (filters?.propertyType) filterParts.push(`propertyType == "${filters.propertyType}"`)
  if (filters?.priceType) filterParts.push(`priceType == "${filters.priceType}"`)
  if (filters?.minPrice !== undefined) filterParts.push(`price >= ${filters.minPrice}`)
  if (filters?.maxPrice !== undefined) filterParts.push(`price <= ${filters.maxPrice}`)
  if (filters?.bedrooms !== undefined) filterParts.push(`features.bedrooms >= ${filters.bedrooms}`)
  if (filters?.status) filterParts.push(`status == "${filters.status}"`)
  else filterParts.push(`status == "available"`)
  if (filters?.featured) filterParts.push(`featured == true`)
  if (filters?.newArrival) filterParts.push(`newArrival == true`)

  const query = `count(*[${filterParts.join(' && ')}])`
  if (!sanityClient) return 0
  return sanityClient.fetch(query)
}

