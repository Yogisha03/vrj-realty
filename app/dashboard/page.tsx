'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/app/lib/supabase/client'
import { User, Heart, Calendar, Building, Settings, LogOut, Bell, Star, ArrowRight, Plus, Filter, Search, Home, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'
import PropertyCard from '@/app/components/PropertyCard'

const mockFavorites = [
  {
    _id: '1',
    title: 'Luxury Villa in Whitefield',
    slug: { current: 'luxury-villa-whitefield' },
    price: 25000000,
    priceType: 'sale' as const,
    propertyType: 'villa' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield Main Road' },
    features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2 },
    images: [{ _type: 'image', asset: { _ref: 'image-1' } }],
    status: 'available' as const,
    featured: true,
    newArrival: false,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent' },
    category: { name: 'Luxury', slug: { current: 'luxury' } },
  },
  {
    _id: '2',
    title: 'Modern Apartment in Koramangala',
    slug: { current: 'modern-apartment-koramangala' },
    price: 8500000,
    priceType: 'sale' as const,
    propertyType: 'apartment' as const,
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Koramangala' },
    features: { bedrooms: 3, bathrooms: 2, area: 1800, parking: 1 },
    images: [{ _type: 'image', asset: { _ref: 'image-2' } }],
    status: 'available' as const,
    featured: true,
    newArrival: true,
    publishedAt: new Date().toISOString(),
    agent: { name: 'Priya Sharma', slug: { current: 'priya-sharma' }, photo: { _type: 'image', asset: { _ref: 'agent-2' } }, title: 'Property Consultant' },
    category: { name: 'Residential', slug: { current: 'residential' } },
  },
]

const mockBookings = [
  {
    _id: '1',
    property: mockFavorites[0],
    bookingType: 'viewing',
    preferredDate: '2024-01-20T10:00:00Z',
    timeSlot: 'morning',
    status: 'confirmed',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    _id: '2',
    property: mockFavorites[1],
    bookingType: 'virtual_tour',
    preferredDate: '2024-01-22T14:00:00Z',
    timeSlot: 'afternoon',
    status: 'pending',
    createdAt: '2024-01-16T10:00:00Z',
  },
]

const stats = [
  { label: 'Saved Properties', value: '6', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30' },
  { label: 'Upcoming Visits', value: '2', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { label: 'Inquiries Made', value: '4', icon: MessageSquare, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  { label: 'Properties Viewed', value: '18', icon: Building, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
]

const recentActivity = [
  { action: 'Saved property', property: 'Luxury Villa in Whitefield', time: '2 hours ago', icon: Heart, color: 'text-rose-500' },
  { action: 'Booked viewing', property: 'Modern Apartment in Koramangala', time: '1 day ago', icon: Calendar, color: 'text-blue-500' },
  { action: 'Contacted agent', property: 'Rajesh Kumar', time: '3 days ago', icon: MessageSquare, color: 'text-purple-500' },
  { action: 'Viewed property', property: 'Commercial Space in MG Road', time: '5 days ago', icon: Building, color: 'text-emerald-500' },
  { action: 'Downloaded brochure', property: 'Spacious 3BHK in Indiranagar', time: '1 week ago', icon: Star, color: 'text-amber-500' },
]

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string; name?: string; avatar?: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'favorites' | 'bookings' | 'inquiries' | 'settings'>('overview')

  useEffect(() => {
    const supabase = createSupabaseClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser({ email: user.email!, name: user.user_metadata?.full_name, avatar: user.user_metadata?.avatar_url })
      } else {
        router.push('/auth/login')
      }
      setLoading(false)
    })
  }, [router])

  const handleSignOut = async () => {
    const supabase = createSupabaseClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {user.name || user.email.split('@')[0]}!</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
            </button>
            <button onClick={handleSignOut} className="flex items-center gap-2 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-colors text-sm">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-4">
              <div className="bg-background rounded-2xl border border-border p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name || ''} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <User className="w-8 h-8 text-primary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{user.name || 'User'}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <nav className="space-y-1">
                  {([
                    { id: 'overview', label: 'Overview', icon: Home },
                    { id: 'favorites', label: 'Favorites', icon: Heart },
                    { id: 'bookings', label: 'My Bookings', icon: Calendar },
                    { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
                    { id: 'settings', label: 'Settings', icon: Settings },
                  ] as const).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                        activeTab === item.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-2">Need Help?</h3>
                <p className="text-white/80 text-sm mb-4">Our support team is here to assist you.</p>
                <a href="/contact" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Contact Support
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-background rounded-2xl border border-border p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                        </div>
                        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.bg)}>
                          <stat.icon className={cn('w-6 h-6', stat.color)} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-background rounded-2xl border border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-rose-500" />
                      Saved Properties
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {mockFavorites.map((property) => (
                        <PropertyCard
                          key={property._id}
                          id={property._id}
                          title={property.title}
                          location={`${property.location.address}, ${property.location.city}`}
                          price={property.price}
                          bedrooms={property.features.bedrooms}
                          bathrooms={property.features.bathrooms}
                          area={property.features.area}
                          propertyType={property.propertyType}
                          images={property.images.map(img => img.asset._ref)}
                          agent={{
                            name: property.agent.name,
                            photo: property.agent.photo.asset._ref,
                            phone: '+91 98765 43210',
                            email: 'agent@vrjrealty.com'
                          }}
                          listedDate={property.publishedAt}
                          featured={property.featured}
                          variant="compact"
                        />
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <Link href="/favorites" className="text-primary font-medium hover:underline">View All Favorites</Link>
                    </div>
                  </div>

                  <div className="bg-background rounded-2xl border border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-500" />
                      Upcoming Bookings
                    </h3>
                    <div className="space-y-4">
                      {mockBookings.map((booking) => (
                        <div key={booking._id} className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                          <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                            {booking.property.images[0] ? (
                              <img src={`https://via.placeholder.com/128x128/6366f1/ffffff?text=${encodeURIComponent(booking.property.title)}`} alt={booking.property.title} className="w-full h-full object-cover" />
                            ) : (
                              <Building className="w-8 h-8 text-muted-foreground/50" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground truncate">{booking.property.title}</h4>
                            <p className="text-sm text-muted-foreground">{booking.property.location.city}</p>
                            <div className="flex items-center gap-3 mt-1 text-sm">
                              <span className={cn(
                                'px-2 py-0.5 rounded-full text-xs font-medium',
                                booking.status === 'confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                              )}>
                                {booking.status}
                              </span>
                              <span className="text-muted-foreground">
                                {new Date(booking.preferredDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
                              </span>
                              <span className="text-muted-foreground capitalize">{booking.timeSlot}</span>
                            </div>
                          </div>
                          <Link href={`/properties/${booking.property.slug.current}`} className="text-primary font-medium hover:underline">Details</Link>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 text-center">
                      <Link href="/bookings" className="text-primary font-medium hover:underline">View All Bookings</Link>
                    </div>
                  </div>
                </div>

                <div className="bg-background rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500" />
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors">
                        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', activity.color.replace('text-', 'bg-').replace('500', '100').replace('dark:bg-', 'dark:bg-').replace('dark:text-', ''))}>
                          <activity.icon className={cn('w-5 h-5', activity.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground">{activity.action}</p>
                          <p className="text-sm text-muted-foreground truncate">{activity.property}</p>
                        </div>
                        <span className="text-sm text-muted-foreground whitespace-nowrap">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">Saved Properties</h2>
                  <span className="text-muted-foreground">{mockFavorites.length} properties saved</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockFavorites.map((property) => (
                    <PropertyCard
                      key={property._id}
                      id={property._id}
                      title={property.title}
                      location={`${property.location.address}, ${property.location.city}`}
                      price={property.price}
                      bedrooms={property.features.bedrooms}
                      bathrooms={property.features.bathrooms}
                      area={property.features.area}
                      propertyType={property.propertyType}
                      images={property.images.map(img => img.asset._ref)}
                      agent={{
                        name: property.agent.name,
                        photo: property.agent.photo.asset._ref,
                        phone: '+91 98765 43210',
                        email: 'agent@vrjrealty.com'
                      }}
                      listedDate={property.publishedAt}
                      featured={property.featured}
                      variant="default"
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">My Bookings</h2>
                  <Link href="/booking" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-sm flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Schedule New
                  </Link>
                </div>
                <div className="bg-background rounded-2xl border border-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-4 font-medium text-muted-foreground">Property</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Date & Time</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockBookings.map((booking) => (
                          <tr key={booking._id} className="border-b border-border/50 hover:bg-muted/50">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
                                  {booking.property.images[0] ? (
                                    <img src={`https://via.placeholder.com/48x48/6366f1/ffffff?text=${encodeURIComponent(booking.property.title)}`} alt={booking.property.title} className="w-full h-full object-cover" />
                                  ) : (
                                    <Building className="w-5 h-5 text-muted-foreground/50" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-foreground">{booking.property.title}</p>
                                  <p className="text-sm text-muted-foreground">{booking.property.location.city}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="capitalize">{booking.bookingType.replace('_', ' ')}</span>
                            </td>
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{new Date(booking.preferredDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                <p className="text-sm text-muted-foreground capitalize">{booking.timeSlot}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={cn(
                                'px-3 py-1 rounded-full text-xs font-medium',
                                booking.status === 'confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                booking.status === 'cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                              )}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <Link href={`/properties/${booking.property.slug.current}`} className="text-primary font-medium hover:underline text-sm">View</Link>
                                <Link href="/booking" className="text-muted-foreground hover:text-primary text-sm">Reschedule</Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">My Inquiries</h2>
                <div className="bg-background rounded-2xl border border-border p-6">
                  <div className="text-center py-8">
                    <MessageSquare className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No inquiries yet</h3>
                    <p className="text-muted-foreground mb-6">Your property inquiries will appear here.</p>
                    <Link href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors inline-block">
                      Send Inquiry
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-2xl">
                <h2 className="text-2xl font-bold text-foreground">Account Settings</h2>
                <div className="bg-background rounded-2xl border border-border p-6 space-y-6">
                  <h3 className="font-semibold text-foreground border-b border-border pb-4">Profile Information</h3>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                        <input type="text" defaultValue={user.name || ''} className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                        <input type="email" defaultValue={user.email} className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" disabled />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                        <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">WhatsApp</label>
                        <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground border-b border-border pb-4 mt-8">Notifications</h3>
                  <div className="space-y-4">
                    {[
                      'New property alerts matching my criteria',
                      'Price drop notifications for saved properties',
                      'Upcoming viewing reminders',
                      'Weekly market updates',
                      'Special offers and promotions',
                    ].map((item, index) => (
                      <label key={index} className="flex items-center justify-between">
                        <span className="text-foreground">{item}</span>
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded border-border focus:ring-primary" />
                      </label>
                    ))}
                  </div>

                  <h3 className="font-semibold text-foreground border-b border-border pb-4 mt-8">Security</h3>
                  <div className="space-y-4">
                    <button className="w-full px-4 py-3 border border-border rounded-lg text-left font-medium hover:bg-muted transition-colors flex items-center justify-between">
                      <span>Change Password</span>
                      <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                    </button>
                    <button className="w-full px-4 py-3 border border-border rounded-lg text-left font-medium hover:bg-muted transition-colors flex items-center justify-between">
                      <span>Enable Two-Factor Authentication</span>
                      <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                    </button>
                    <button className="w-full px-4 py-3 border border-red-500 rounded-lg text-left font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center justify-between">
                      <span>Delete Account</span>
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                    </button>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <button className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

