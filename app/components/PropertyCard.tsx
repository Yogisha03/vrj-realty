import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { urlFor } from '@/app/lib/sanity';
import type { SanityImageSource } from '@sanity/image-url';

export interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  priceTag?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: string;
  images: (string | SanityImageSource)[];
  agent?: {
    name: string;
    photo: string | SanityImageSource;
    phone: string;
    email: string;
  };
  listedDate: string;
  featured?: boolean;
  variant?: 'default' | 'compact';
  hidePrice?: boolean;
}

interface PropertyCardPropsWithDefaults extends PropertyCardProps {
  variant: 'default' | 'compact';
}

export default function PropertyCard({
  id,
  title,
  location,
  price,
  priceTag,
  bedrooms,
  bathrooms,
  area,
  propertyType,
  images,
  agent,
  listedDate,
  featured = false,
  variant = 'default',
  hidePrice = false,
}: PropertyCardPropsWithDefaults) {
  const isCompact = variant === 'compact';
  const primaryImageRef = images[0];
  const primaryImage = primaryImageRef
    ? (typeof primaryImageRef === 'string' ? primaryImageRef : urlFor(primaryImageRef).url())
    : '/images/property-placeholder.svg';
  const agentPhoto = agent?.photo
    ? (typeof agent.photo === 'string' ? agent.photo : urlFor(agent.photo).url())
    : '/agent-placeholder.svg';

const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr onwards`;
    }
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L onwards`;
    }
    return `₹${price.toLocaleString()} onwards`;
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <article
      className={`
        group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm
        border border-gray-100 dark:border-gray-700
        transition-all duration-300 hover:shadow-lg
        ${isCompact ? 'flex flex-col md:flex-row' : 'flex flex-col'}
        ${featured ? 'ring-2 ring-primary-500' : ''}
      `}
    >
      <Link
        href={`/properties/${id}`}
        className={`relative block overflow-hidden ${isCompact ? 'w-full md:w-64 md:flex-shrink-0' : 'aspect-video'}`}
        aria-label={`View details for ${title}`}
      >
        <Image
          src={primaryImage}
          alt={`${title} property image`}
          fill
          sizes={isCompact ? '(max-width: 768px) 100vw, 256px' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${isCompact ? 'h-full' : ''}`}
        />
        {featured && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
            Featured
          </span>
        )}
      </Link>

      <div className={`${isCompact ? 'flex-1 p-4' : 'p-4 flex-1'}`}>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className={`${isCompact ? 'text-base' : 'text-lg'} font-semibold text-gray-900 dark:text-white line-clamp-1`}>
            {title}
          </h3>
          {featured && !isCompact && (
            <span className="px-2 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full flex-shrink-0">
              Featured
            </span>
          )}
        </div>

        <p className={`${isCompact ? 'text-xs' : ''} text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-1`}>
          <svg className="inline w-3.5 h-3.5 mr-1 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {location}
        </p>

<div className={`${isCompact ? 'flex-wrap gap-2' : ''} flex items-center justify-between mb-3`}>
          {!hidePrice && (
            <div className={`${isCompact ? 'text-xl' : 'text-2xl'} font-bold text-gray-900 dark:text-white`}>
              {priceTag || formatPrice(price)}
            </div>
          )}
          <span className={`${isCompact ? 'text-[10px] py-0.5' : ''} px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full`}>
            {propertyType}
          </span>
        </div>

        <div className={`${isCompact ? 'flex-wrap gap-2' : ''} flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4`}>
          <span className="flex items-center gap-1" title="Bedrooms">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {bedrooms} BHK
          </span>
          <span className="flex items-center gap-1" title="Bathrooms">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 6l6 6M9 18l6-6" />
            </svg>
            {bathrooms} Bath
          </span>
          <span className="flex items-center gap-1" title="Area">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            {area.toLocaleString()} sqft
          </span>
        </div>

{!isCompact && agent && (
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Image
                src={agentPhoto}
                alt={`${agent.name} - Agent photo`}
                width={32}
                height={32}
                className="rounded-full object-cover ring-2 ring-white dark:ring-gray-800"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{agent.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Listed {formatDate(listedDate)}</p>
              </div>
            </div>
            <a
              href={`tel:${agent.phone}`}
              className="px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Contact
            </a>
          </div>
        )}

{isCompact && agent && (
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700 mt-auto">
            <div className="flex items-center gap-2 min-w-0">
              <Image
                src={agentPhoto}
                alt={`${agent.name} - Agent photo`}
                width={32}
                height={32}
                className="rounded-full object-cover ring-2 ring-white dark:ring-gray-800 flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{agent.name}</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">Listed {formatDate(listedDate)}</p>
              </div>
            </div>
            <a
              href={`tel:${agent.phone}`}
              className="px-2.5 py-1 bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium rounded-lg transition-colors flex-shrink-0"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

