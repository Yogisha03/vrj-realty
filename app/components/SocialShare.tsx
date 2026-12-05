'use client'

import { useState } from 'react'
import { 
  Copy, Check, Mail, MessageSquare, 
  ExternalLink
} from 'lucide-react'
import { cn } from '@/app/lib/utils'

interface SocialShareProps {
  url: string
  title: string
  description: string
  image?: string
  type?: 'website' | 'article' | 'property'
  propertyId?: string
}

const WhatsAppIcon = (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.063 3.267 5.063 1.678.973 3.572 1.094 5.045.203.604-.364 1.19-.88 1.557-1.522.375-.655.547-1.42.547-2.32 0-.762-.112-1.42-.334-1.952-.209-.488-.46-.932-.758-1.293-.297-.36-.64-.632-1.02-.848-.28-.163-.623-.223-.882-.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.063 3.267 5.063z" />
  </svg>
)

const SOCIAL_PLATFORMS = [
  {
    name: 'WhatsApp',
    icon: WhatsAppIcon,
    color: 'bg-green-500 hover:bg-green-600',
    getUrl: (url: string, title: string) => 
      `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
  },
  {
    name: 'Facebook',
    color: 'bg-blue-600 hover:bg-blue-700',
    getUrl: (url: string) => 
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    ),
  },
  {
    name: 'X',
    color: 'bg-sky-500 hover:bg-sky-600',
    getUrl: (url: string, title: string) => 
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
    ),
  },
  {
    name: 'LinkedIn',
    color: 'bg-blue-700 hover:bg-blue-800',
    getUrl: (url: string, title: string, description: string) => 
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
    ),
  },
  {
    name: 'Email',
    icon: Mail,
    color: 'bg-gray-600 hover:bg-gray-700',
    getUrl: (url: string, title: string, description: string) => 
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${description}\n\n${url}`)}`,
  },
  {
    name: 'Copy Link',
    icon: Copy,
    color: 'bg-primary hover:bg-primary/90',
    getUrl: () => '',
  },
]

export function SocialShare({ 
  url, 
  title, 
  description, 
  image,
  type = 'website',
  propertyId 
}: SocialShareProps) {
  const [copied, setCopied] = useState(false)
  const [shareDialogOpen, setShareDialogOpen] = useState(false)

  const fullUrl = typeof window !== 'undefined' ? window.location.origin + url : url
  const shareData = {
    title,
    text: description,
    url: fullUrl,
  }

  const handleShare = async (platform: typeof SOCIAL_PLATFORMS[0]) => {
    if (platform.name === 'Copy Link') {
      try {
        await navigator.clipboard.writeText(fullUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
      return
    }

    if (platform.name === 'WhatsApp' && navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
      }
    }

    const shareUrl = platform.getUrl(fullUrl, title, description)
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=600,height=400')
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setShareDialogOpen(true)
        }
      }
    } else {
      setShareDialogOpen(true)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleNativeShare}
        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm"
        aria-label="Share"
      >
        <MessageSquare className="w-4 h-4" />
        <span className="hidden sm:inline">Share</span>
      </button>

      <button
        onClick={() => setShareDialogOpen(true)}
        className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        aria-label="More sharing options"
      >
        <ExternalLink className="w-5 h-5" />
      </button>

      {shareDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
          <div className="bg-background rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Share this property</h3>
              <button
                onClick={() => setShareDialogOpen(false)}
                className="p-1 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              >
                <ExternalLink className="w-5 h-5 rotate-45" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {SOCIAL_PLATFORMS.map((platform) => (
                <button
                  key={platform.name}
                  onClick={() => handleShare(platform)}
                  className={cn(
                    'flex flex-col items-center gap-2 px-4 py-3 rounded-lg text-white',
                    'transition-all hover:scale-105 hover:shadow-lg',
                    platform.color,
                    platform.name === 'Copy Link' && copied && 'bg-green-500'
                  )}
                  aria-label={`Share on ${platform.name}`}
                >
                  {typeof platform.icon === 'function' ? (
                    <platform.icon className="w-5 h-5" />
                  ) : (
                    <span className="w-5 h-5">{platform.icon}</span>
                  )}
                  <span className="text-xs font-medium">{platform.name === 'Twitter/X' ? 'X' : platform.name}</span>
                  {platform.name === 'Copy Link' && copied && (
                    <Check className="w-4 h-4 animate-bounce" />
                  )}
                </button>
              ))}
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-sm text-muted-foreground text-center mb-3">Or copy the link</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={fullUrl}
                  readOnly
                  className="flex-1 px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none"
                />
                <button
                  onClick={() => handleShare(SOCIAL_PLATFORMS.find(p => p.name === 'Copy Link')!)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function PropertySocialShare({ property }: { property: any }) {
  const url = `/properties/${property.slug.current}`
  const title = `${property.title} - ${property.price.toLocaleString('en-IN')} ${property.priceType === 'rent' ? '/month' : ''} - VRJ Developers and Interiors`
  const description = property.description || `Beautiful ${property.propertyType} in ${property.location?.city || 'prime location'} with ${property.features?.bedrooms || 'spacious'} bedrooms.`
  const image = property.images?.[0] ? `https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/production/${(property.images[0] as any).asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-webp', '.webp')}` : undefined

  return (
    <SocialShare 
      url={url} 
      title={title} 
      description={description} 
      image={image}
      type="property"
      propertyId={property._id}
    />
  )
}

export function PageSocialShare({ 
  title = 'VRJ Developers and Interiors - Your Trusted Real Estate Partner',
  description = 'Find your dream home with VRJ Developers and Interiors. Browse properties for sale and rent in Bengaluru and Chikkamagaluru.',
  image = '/og-image.jpg',
  url = '/'
}: {
  title?: string
  description?: string
  image?: string
  url?: string
}) {
  return <SocialShare url={url} title={title} description={description} image={image} type="website" />
}

