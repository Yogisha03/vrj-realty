'use client'

import { Heart, Sparkles, Target, Home, Star } from 'lucide-react'
import { cn } from '@/app/lib/utils'

interface TaglineProps {
  variant?: 'hero' | 'inline' | 'card' | 'minimal' | 'animated'
  className?: string
}

export function Tagline({ variant = 'hero', className }: TaglineProps) {
  const tagline = 'Your dream is our Goal'

  const variants = {
    hero: (
      <div className={cn('text-center space-y-6', className)}>
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-primary/50 animate-pulse" />
          <span className="text-sm font-medium text-primary/70 uppercase tracking-widest">Our Promise</span>
          <Sparkles className="w-6 h-6 text-primary/50 animate-pulse" style={{ animationDelay: '200ms' }} />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent animate-fade-in-up">
          {tagline.split(' ').map((word, i) => (
            <span key={i} className="block" style={{ animationDelay: `${i * 100}ms` }}>
              {word}
            </span>
          ))}
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          Every brick we lay, every home we build, every deal we close — 
          it's all for the smile on your face when you unlock the door to your dream.
        </p>
        <div className="flex items-center justify-center gap-8 mt-8 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Heart className="w-5 h-5 text-rose-500 animate-heartbeat" />
            <span>Built with love</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Target className="w-5 h-5 text-primary" />
            <span>Focused on you</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Home className="w-5 h-5 text-emerald-500" />
            <span>Delivering dreams</span>
          </div>
        </div>
      </div>
    ),

    inline: (
      <div className={cn('flex items-center gap-2', className)}>
        <Sparkles className="w-4 h-4 text-primary/50 animate-pulse" />
        <span className="font-medium bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
          {tagline}
        </span>
        <Sparkles className="w-4 h-4 text-primary/50 animate-pulse" style={{ animationDelay: '200ms' }} />
      </div>
    ),

    card: (
      <div className={cn('relative p-6 rounded-2xl bg-gradient-to-br from-primary/5 via-white to-pink-50 dark:from-primary/10 dark:via-gray-900 dark:to-rose-900/20 border border-primary/10 dark:border-primary/20 text-center overflow-hidden', className)}>
        <div className="absolute top-4 right-4 w-16 h-16 bg-primary/10 rounded-full blur-xl" />
        <div className="absolute bottom-4 left-4 w-12 h-12 bg-pink-100/50 dark:bg-rose-900/20 rounded-full blur-xl" />
        <div className="relative flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-pink-500 flex items-center justify-center shadow-lg shadow-primary/20">
            <Heart className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
            {tagline}
          </h3>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
            Your happiness is the foundation of everything we build.
          </p>
        </div>
      </div>
    ),

    minimal: (
      <div className={cn('text-center', className)}>
        <p className="text-sm font-medium text-primary/70 uppercase tracking-widest mb-1">Our Promise</p>
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
          {tagline}
        </h2>
      </div>
    ),

    animated: (
      <div className={cn('relative overflow-hidden', className)}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-pink-100/10 animate-shimmer" />
        <div className="relative text-center py-8 px-4">
          <div className="inline-flex items-center gap-3 bg-background/80 backdrop-blur-sm rounded-full px-6 py-3 border border-primary/20 shadow-lg">
            <div className="flex items-center gap-1">
              <Heart className="w-5 h-5 text-rose-500 animate-heartbeat" />
              <span className="text-lg font-bold bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent whitespace-nowrap">
                {tagline}
              </span>
              <Heart className="w-5 h-5 text-rose-500 animate-heartbeat" style={{ animationDelay: '100ms' }} />
            </div>
          </div>
        </div>
      </div>
    ),
  }

  return variants[variant] || variants.hero
}

export function HeroTagline() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-pink-5/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-pink-100/20 dark:bg-rose-900/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <Tagline variant="hero" />
      </div>
    </section>
  )
}

export function SectionTagline() {
  return (
    <div className="py-12">
      <Tagline variant="card" className="max-w-xl mx-auto" />
    </div>
  )
}

