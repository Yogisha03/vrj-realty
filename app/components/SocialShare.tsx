'use client'

import { useState } from 'react'
import { 
  Facebook, Twitter, Linkedin, WhatsApp, 
  Copy, Check, Mail, MessageSquare, 
  ExternalLink, Download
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

const SOCIAL_PLATFORMS = [
  {
    name: 'WhatsApp',
    icon: WhatsApp,
    color: 'bg-green-500 hover:bg-green-600',
    getUrl: (url: string, title: string) => 
      `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
  },
  {
    name: 'Facebook',
    icon: Facebook,
    color: 'bg-blue-600 hover:bg-blue-700',
    getUrl: (url: string) => 
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'Twitter/X',
    icon: Twitter,
    color: 'bg-sky-500 hover:bg-sky-600',
    getUrl: (url: string, title: string) => 
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'bg-blue-700 hover:bg-blue-800',
    getUrl: (url: string, title: string, description: string) => 
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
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
                  <platform.icon className="w-5 h-5" />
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
  const title = `${property.title} - ${property.price.toLocaleString('en-IN')} ${property.priceType === 'rent' ? '/month' : ''} - VRJ Realty`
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
  title = 'VRJ Realty - Your Trusted Real Estate Partner',
  description = 'Find your dream home with VRJ Realty. Browse properties for sale and rent in Bengaluru and Chikkamagaluru.',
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