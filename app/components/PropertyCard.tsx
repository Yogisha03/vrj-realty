'use client'

import Image from 'next/image'
import { Heart, MapPin, Bed, Bath, Square, Tag, ExternalLink, User } from 'lucide-react'
import { cn, formatPrice, formatArea, getPropertyTypeLabel, getPriceTypeLabel, getStatusLabel, getStatusColor } from '@/app/lib/utils'
import { urlFor } from '@/app/lib/sanity'
import type { Property, SanityImage } from '@/app/types'
import { useState } from 'react'

interface PropertyCardProps {
  property: Property
  variant?: 'default' | 'featured' | 'compact'
  onFavoriteToggle?: (propertyId: string) => void
  isFavorite?: boolean
}

export function PropertyCard({
  property,
  variant = 'default',
  onFavoriteToggle,
  isFavorite = false,
}: PropertyCardProps) {
  const [imageError, setImageError] = useState(false)
  const firstImage = property.images?.[0] as SanityImage | undefined
  const imageUrl = firstImage ? urlFor(firstImage).width(400).height(300).url() : null

  const handleImageError = () => setImageError(true)

  if (variant === 'compact') {
    return (
      <div className="flex gap-3 p-3 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
          {imageUrl && !imageError ? (
            <Image
              src={imageUrl}
              alt={property.title}
              fill
              className="object-cover"
              onError={handleImageError}
              sizes="96px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <Home className="w-6 h-6" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground truncate">{property.title}</h4>
          <p className="text-sm text-muted-foreground truncate">{property.location?.city}, {property.location?.state}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-bold text-primary">{formatPrice(property.price, property.priceType)}</span>
            <span className="text-xs text-muted-foreground">{getPriceTypeLabel(property.priceType)}</span>
          </div>
        </div>
      </div>
    )
  }

  const isFeatured = variant === 'featured' || property.featured

  return (
    <article
      className={cn(
        'group relative bg-background rounded-2xl overflow-hidden border border-border',
        'transition-all duration-300 hover:shadow-xl hover:border-primary/50',
        isFeatured && 'ring-2 ring-primary/20'
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {imageUrl && !imageError ? (
          <Image
            src={imageUrl}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={handleImageError}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <Home className="w-12 h-12 text-muted-foreground/50" />
          </div>
        )}

        <div className="absolute top-3 left-3 right-3 flex justify-between">
          {property.newArrival && (
            <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full animate-pulse-subtle">
              New Arrival
            </span>
          )}
          {property.featured && (
            <span className="bg-amber-500 text-white text-xs font-medium px-2 py-1 rounded-full">
              Featured
            </span>
          )}
          {property.offer && (
            <span className={cn(
              'text-xs font-medium px-2 py-1 rounded-full',
              property.offer.badgeColor === 'red' && 'bg-red-500 text-white',
              property.offer.badgeColor === 'orange' && 'bg-orange-500 text-white',
              property.offer.badgeColor === 'green' && 'bg-green-500 text-white',
              property.offer.badgeColor === 'blue' && 'bg-blue-500 text-white',
              property.offer.badgeColor === 'purple' && 'bg-purple-500 text-white',
            )}>
              {property.offer.badgeText || 'Offer'}
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onFavoriteToggle?.(property._id)
            }}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-all',
              'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm',
              'hover:scale-110 hover:shadow-lg',
              isFavorite ? 'text-red-500 fill-red-500' : 'text-muted-foreground hover:text-red-500'
            )}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <span className={cn(
            'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
            getStatusColor(property.status)
          )}>
            {getStatusLabel(property.status)}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              {property.location?.address && `${property.location.address}, `}
              {property.location?.city}{property.location?.state && `, ${property.location.state}`}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xl font-bold text-primary">{formatPrice(property.price, property.priceType)}</p>
            <p className="text-xs text-muted-foreground">{getPriceTypeLabel(property.priceType)}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-3">
          {property.features?.bedrooms && (
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              {property.features.bedrooms} BHK
            </span>
          )}
          {property.features?.bathrooms && (
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              {property.features.bathrooms} Bath
            </span>
          )}
          {property.features?.area && (
            <span className="flex items-center gap-1">
              <Square className="w-4 h-4" />
              {formatArea(property.features.area)}
            </span>
          )}
          {property.features?.parking && property.features.parking > 0 && (
            <span className="flex items-center gap-1">
              <Square className="w-4 h-4" />
              {property.features.parking} Parking
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn(
            'px-2 py-0.5 rounded-full text-xs font-medium',
            'bg-primary/10 text-primary'
          )}>
            {getPropertyTypeLabel(property.propertyType)}
          </span>
          {property.category && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              {property.category.name}
            </span>
          )}
        </div>

        {property.agent && (
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              {property.agent.photo ? (
                <Image
                  src={urlFor(property.agent.photo as SanityImage).width(32).height(32).url()}
                  alt={property.agent.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-4 h-4 text-primary" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{property.agent.name}</p>
              <p className="text-xs text-muted-foreground truncate">{property.agent.title || 'Agent'}</p>
            </div>
          </div>
        )}

        <a
          href={`/properties/${property.slug.current}`}
          className="block w-full text-center py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          View Details
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </article>
  )
}