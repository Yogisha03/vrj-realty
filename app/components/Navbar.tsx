'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Home, Building, Star, MapPin, Phone, Mail, User, Heart, LogIn, LogOut, LayoutDashboard, ShoppingBag, Tag } from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { createSupabaseClient } from '@/app/lib/supabase/client'
import { Chatbot } from './Chatbot'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Properties', href: '/properties', icon: Building },
  { name: 'New Arrivals', href: '/properties/new-arrivals', icon: Star },
  { name: 'Offers', href: '/offers', icon: Tag },
  { name: 'Agents', href: '/agents', icon: User },
  { name: 'Contact', href: '/contact', icon: Mail },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const supabase = createSupabaseClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser({ email: user.email!, name: user.user_metadata?.full_name })
      }
      setLoading(false)
    })
  }, [])

  const handleSignOut = async () => {
    const supabase = createSupabaseClient()
    await supabase.auth.signOut()
    setUser(null)
  }

  const companyEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'yogishbr@gmail.com'
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'

  return (
    <>
      <header className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'bg-background/95 backdrop-blur-sm shadow-sm border-b border-border' : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2" aria-label="VRJ Developers and Interiors Home">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-primary flex items-center justify-center">
                <Building className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-xl lg:text-2xl text-foreground">VRJ Developers and Interiors</span>
                <p className="text-xs font-medium bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent tracking-wider mt-0.5">
                  Your dream is our Goal
                </p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1.5 text-sm font-medium transition-colors',
                      'text-muted-foreground hover:text-primary',
                      'px-2 py-1.5 rounded-lg hover:bg-primary/10'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:${companyEmail}`}
                className="flex items-center gap-2 px-4 py-2 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>

              {loading ? (
                <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
              ) : user ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors text-sm">
                    <User className="w-4 h-4" />
                    <span>{user.name || user.email}</span>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 z-50">
                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <Link href="/favorites" className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted">
                      <Heart className="w-4 h-4" />
                      Favorites
                    </Link>
                    <Link href="/bookings" className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted">
                      <ShoppingBag className="w-4 h-4" />
                      My Bookings
                    </Link>
                    <hr className="my-2 border-border" />
                    <button onClick={handleSignOut} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted text-left">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              )}
            </div>

            <button
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-border bg-background animate-slide-down">
            <nav className="px-4 py-4 space-y-2" aria-label="Mobile navigation">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors',
                      'text-muted-foreground hover:text-primary hover:bg-primary/10'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                )
              })}
              <hr className="border-border my-2" />
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-3 bg-green-500 text-white rounded-lg font-medium text-center"
              >
                <Phone className="w-5 h-5" />
                <span>WhatsApp: {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</span>
              </a>
              <a
                href={`mailto:${companyEmail}`}
                className="flex items-center gap-3 px-3 py-3 border border-border text-foreground rounded-lg font-medium text-center"
              >
                <Mail className="w-5 h-5" />
                <span>Email: {companyEmail}</span>
              </a>
              {user ? (
                <div className="space-y-2 pt-2 border-t border-border">
                  <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-muted" onClick={() => setIsOpen(false)}>
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </Link>
                  <Link href="/favorites" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-muted" onClick={() => setIsOpen(false)}>
                    <Heart className="w-5 h-5" />
                    Favorites
                  </Link>
                  <Link href="/bookings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-muted" onClick={() => setIsOpen(false)}>
                    <ShoppingBag className="w-5 h-5" />
                    My Bookings
                  </Link>
                  <button onClick={handleSignOut} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-muted text-left">
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-center"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Login / Sign Up</span>
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>

      <Chatbot
        companyName="VRJ Developers and Interiors"
        logo="/logo.svg"
      />
    </>
  )
}

