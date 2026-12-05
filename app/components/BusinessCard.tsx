'use client'

import { MapPin, Phone, Mail, Globe, Building2, Award, Star } from 'lucide-react'
import { cn } from '@/app/lib/utils'

const companyEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'yogishbr@gmail.com'
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`

interface BusinessCardProps {
  variant?: 'default' | 'minimal' | 'elegant' | 'modern'
  className?: string
  printable?: boolean
}

export function BusinessCard({ variant = 'elegant', className, printable = false }: BusinessCardProps) {
  const cardStyles = {
    default: 'bg-white dark:bg-gray-900',
    minimal: 'bg-white dark:bg-gray-900',
    elegant: 'bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900',
    modern: 'bg-gradient-to-br from-primary/5 via-white to-accent/5 dark:from-primary/10 dark:via-gray-900 dark:to-accent/10',
  }

  const accentColor = 'text-primary'
  const accentBg = 'bg-primary/10 dark:bg-primary/20'
  const borderColor = 'border-primary/20 dark:border-primary/30'

  return (
    <div className={cn(
      'relative overflow-hidden rounded-2xl shadow-xl',
      'max-w-xs mx-auto transition-all duration-300',
      'border border-gray-200 dark:border-gray-700',
      cardStyles[variant],
      className,
      printable && '@media print { @page { size: 3.5in 2in; margin: 0; } }'
    )} style={{ 
      width: '350px', 
      height: '200px',
      aspectRatio: '3.5 / 2',
    }}>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="relative p-6 h-full flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/25 mb-3">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-foreground tracking-tight">VRJ Developers and Interiors</h2>
              <p className="text-sm text-muted-foreground font-medium">Construction & Developers</p>
              <p className="text-xs font-medium bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent tracking-wider mt-1">
                Your dream is our Goal
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className={cn('w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-2', accentBg)}>
              <Star className="w-8 h-8 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Trusted Since 2020</p>
          </div>
        </div>

        <div className={cn('pt-4 border-t', borderColor)}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn('flex flex-col items-center gap-1 p-2 rounded-lg transition-colors hover:scale-105', accentBg)}
            >
              <Phone className={cn('w-5 h-5', accentColor)} />
              <span className="text-xs font-medium text-foreground">WhatsApp</span>
            </a>
            <a 
              href={`mailto:${companyEmail}`}
              className={cn('flex flex-col items-center gap-1 p-2 rounded-lg transition-colors hover:scale-105', accentBg)}
            >
              <Mail className={cn('w-5 h-5', accentColor)} />
              <span className="text-xs font-medium text-foreground">Email</span>
            </a>
            <a 
              href="#"
              className={cn('flex flex-col items-center gap-1 p-2 rounded-lg transition-colors hover:scale-105', accentBg)}
            >
              <Globe className={cn('w-5 h-5', accentColor)} />
              <span className="text-xs font-medium text-foreground">Website</span>
            </a>
            <a 
              href="#"
              className={cn('flex flex-col items-center gap-1 p-2 rounded-lg transition-colors hover:scale-105', accentBg)}
            >
              <MapPin className={cn('w-5 h-5', accentColor)} />
              <span className="text-xs font-medium text-foreground">Visit Us</span>
            </a>
          </div>
        </div>

        <div className="pt-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Bengaluru - Head Office</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Chikkamagaluru - Branch Office</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-3.5 h-3.5 flex-shrink-0" />
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors truncate">
              {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}
            </a>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <a href={`mailto:${companyEmail}`} className="hover:text-primary transition-colors truncate">
              {companyEmail}
            </a>
          </div>
        </div>

        <div className="pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Award className="w-3.5 h-3.5" />
            <span>RERA Registered</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>Follow us:</span>
            <a href="#" className="hover:text-primary transition-colors" aria-label="Facebook"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="Instagram"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
          </div>
        </div>
      </div>

      {printable && (
        <div className="hidden print:block fixed bottom-0 left-0 right-0 text-center text-xs text-gray-400 py-2">
          VRJ Developers and Interiors • Bengaluru • Chikkamagaluru • {whatsappNumber} • {companyEmail}
        </div>
      )}
    </div>
  )
}

export function BusinessCardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <BusinessCard variant="elegant" />
      <BusinessCard variant="modern" />
      <BusinessCard variant="minimal" />
    </div>
  )
}

export function PrintableBusinessCard() {
  return (
    <div className="print-only">
      <BusinessCard variant="elegant" printable />
      <style jsx>{`
        @media print {
          .print-only { display: block !important; }
          .no-print { display: none !important; }
          @page { size: 3.5in 2in; margin: 0; }
          body { margin: 0; padding: 0; }
        }
        @media screen {
          .print-only { display: none; }
        }
      `}</style>
    </div>
  )
}

