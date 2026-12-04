'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Calendar, Clock, MapPin, Phone, Mail, User, Home, Building, 
  Check, ArrowRight, AlertCircle, Info, Loader2, Star
} from 'lucide-react'
import { cn, formatPrice, getPropertyTypeLabel, getPriceTypeLabel } from '@/app/lib/utils'
import { urlFor } from '@/app/lib/sanity'
import { Tagline } from '@/app/components/Tagline'

const bookingTypes = [
  { value: 'viewing', label: 'Physical Viewing', icon: Home, description: 'Visit the property in person with our agent' },
  { value: 'virtual_tour', label: 'Virtual Tour', icon: Building, description: 'Guided 3D virtual walkthrough from anywhere' },
  { value: 'consultation', label: 'Free Consultation', icon: User, description: 'Discuss your requirements with our expert' },
]

const timeSlots = [
  { value: 'morning', label: 'Morning (9:00 AM - 12:00 PM)', icon: '☀️' },
  { value: 'afternoon', label: 'Afternoon (12:00 PM - 4:00 PM)', icon: '🌤️' },
  { value: 'evening', label: 'Evening (4:00 PM - 7:00 PM)', icon: '🌆' },
]

const mockProperty = {
  _id: '1',
  title: 'Luxury Villa in Whitefield',
  slug: { current: 'luxury-villa-whitefield' },
  price: 25000000,
  priceType: 'sale' as const,
  propertyType: 'villa' as const,
  location: { city: 'Bengaluru', state: 'Karnataka', address: 'Whitefield Main Road' },
  features: { bedrooms: 4, bathrooms: 3, area: 3500, parking: 2 },
  images: [{ _type: 'image', asset: { _ref: 'image-1' } }],
  agent: { name: 'Rajesh Kumar', slug: { current: 'rajesh-kumar' }, photo: { _type: 'image', asset: { _ref: 'agent-1' } }, title: 'Senior Agent', contact: { phone: '+91 98765 43210', email: 'rajesh@vrjrealty.com' } },
}

export default function BookingPage() {
  const searchParams = useSearchParams()
  const propertySlug = searchParams.get('property')
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    bookingType: 'viewing',
    propertyId: propertySlug || '',
    preferredDate: '',
    preferredTime: 'morning',
    alternateDate: '',
    alternateTime: 'afternoon',
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    message: '',
    terms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(mockProperty)

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {}
    
    if (currentStep === 1) {
      if (!formData.bookingType) newErrors.bookingType = 'Please select a booking type'
      if (!formData.propertyId) newErrors.propertyId = 'Please select a property'
    }
    
    if (currentStep === 2) {
      if (!formData.preferredDate) newErrors.preferredDate = 'Please select a preferred date'
      if (!formData.preferredTime) newErrors.preferredTime = 'Please select a time slot'
    }
    
    if (currentStep === 3) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
      else if (!/^[\+]?[0-9\s\-]{10,}$/.test(formData.phone)) newErrors.phone = 'Invalid phone number'
      if (!formData.terms) newErrors.terms = 'You must accept the terms and conditions'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(3)) return
    
    setSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitted(true)
      setSubmitting(false)
    } catch (error) {
      setSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const minDate = new Date().toISOString().split('T')[0]
  const maxDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for scheduling a {formData.bookingType === 'viewing' ? 'viewing' : formData.bookingType === 'virtual_tour' ? 'virtual tour' : 'consultation'}.
            Our agent will contact you within 2 hours to confirm the details.
          </p>
          <div className="bg-background rounded-xl border border-border p-6 mb-6 text-left">
            <h3 className="font-semibold text-foreground mb-3">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Type:</span><span className="font-medium">{formData.bookingType === 'viewing' ? 'Physical Viewing' : formData.bookingType === 'virtual_tour' ? 'Virtual Tour' : 'Consultation'}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Date:</span><span className="font-medium">{new Date(formData.preferredDate).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Time:</span><span className="font-medium">{timeSlots.find(t => t.value === formData.preferredTime)?.label}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Property:</span><span className="font-medium truncate max-w-[200px]">{selectedProperty.title}</span></div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties" className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors text-center">
              Browse More Properties
            </Link>
            <Link href="/" className="flex-1 px-6 py-3 border-2 border-border text-foreground rounded-xl font-semibold hover:border-primary hover:text-primary transition-colors text-center">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const progressSteps = [
    { number: 1, label: 'Select Type', completed: step > 1, active: step === 1 },
    { number: 2, label: 'Choose Date', completed: step > 2, active: step === 2 },
    { number: 3, label: 'Your Details', completed: step === 3, active: step === 3 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="minimal" className="py-12 px-4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex items-center justify-center gap-4">
            {progressSteps.map((stepItem, index) => (
              <div key={index} className="flex items-center">
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all',
                  stepItem.completed ? 'bg-primary text-primary-foreground' :
                  stepItem.active ? 'bg-primary text-primary-foreground' :
                  'bg-muted text-muted-foreground'
                )}>
                  {stepItem.completed ? <Check className="w-5 h-5" /> : stepItem.number}
                </div>
                {index < progressSteps.length - 1 && (
                  <div className={cn(
                    'w-16 h-1 mx-2',
                    stepItem.completed ? 'bg-primary' : 'bg-muted'
                  )} />
                )}
                <span className={cn(
                  'hidden sm:block text-sm font-medium',
                  stepItem.active ? 'text-primary' : 'text-muted-foreground'
                )}>
                  {stepItem.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-background rounded-2xl border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Step 1: Select Booking Type</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {bookingTypes.map((type) => (
                    <label
                      key={type.value}
                      className={cn(
                        'relative p-4 rounded-xl border-2 cursor-pointer transition-all',
                        formData.bookingType === type.value
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <input
                        type="radio"
                        name="bookingType"
                        value={type.value}
                        checked={formData.bookingType === type.value}
                        onChange={(e) => handleInputChange('bookingType', e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <type.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{type.label}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
                        </div>
                      </div>
                      {formData.bookingType === type.value && (
                        <Check className="absolute top-2 right-2 w-5 h-5 text-primary bg-white rounded-full border border-primary" />
                      )}
                    </label>
                  ))}
                </div>
                
                {errors.bookingType && (
                  <p className="mt-3 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.bookingType}
                  </p>
                )}
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Step 2: Choose Date & Time</h2>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                      min={minDate}
                      max={maxDate}
                      className={cn(
                        'w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                        errors.preferredDate ? 'border-red-500' : 'border-input'
                      )}
                    />
                    {errors.preferredDate && <p className="mt-1 text-sm text-red-500">{errors.preferredDate}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Preferred Time Slot *</label>
                    <div className="space-y-2">
                      {timeSlots.map((slot) => (
                        <label key={slot.value} className={cn(
                          'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all',
                          formData.preferredTime === slot.value
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        )}>
                          <input
                            type="radio"
                            name="preferredTime"
                            value={slot.value}
                            checked={formData.preferredTime === slot.value}
                            onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                            className="sr-only"
                          />
                          <span className="text-lg">{slot.icon}</span>
                          <span className="text-sm text-foreground">{slot.label}</span>
                        </label>
                      ))}
                    </div>
                    {errors.preferredTime && <p className="mt-1 text-sm text-red-500">{errors.preferredTime}</p>}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <label className="block text-sm font-medium text-foreground mb-2">Alternate Date & Time (Optional)</label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      value={formData.alternateDate}
                      onChange={(e) => handleInputChange('alternateDate', e.target.value)}
                      min={minDate}
                      max={maxDate}
                      className="px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Alternate date"
                    />
                    <select
                      value={formData.alternateTime}
                      onChange={(e) => handleInputChange('alternateTime', e.target.value)}
                      className="px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot.value} value={slot.value}>{slot.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Step 3: Your Details</h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className={cn(
                          'w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                          errors.fullName ? 'border-red-500' : 'border-input'
                        )}
                        placeholder="John Doe"
                      />
                      {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className={cn(
                          'w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                          errors.email ? 'border-red-500' : 'border-input'
                        )}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className={cn(
                          'w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                          errors.phone ? 'border-red-500' : 'border-input'
                        )}
                        placeholder="+91 98765 43210"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">WhatsApp Number</label>
                      <input
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                        className="w-full px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Same as phone (optional)"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Additional Notes</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Any specific requirements, questions, or preferred agent..."
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.terms}
                      onChange={(e) => handleInputChange('terms', e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-primary rounded border-border focus:ring-primary"
                    />
                    <div className="text-sm text-muted-foreground">
                      I agree to the <a href="/terms" className="text-primary hover:underline">Terms & Conditions</a> and 
                      <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>. 
                      I authorize VRJ Realty to contact me via phone, WhatsApp, and email regarding this booking.
                    </div>
                  </label>
                  {errors.terms && <p className="text-sm text-red-500">{errors.terms}</p>}
                </div>
              </div>

              <div className="flex gap-4">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="flex-1 px-6 py-3 border-2 border-border text-foreground rounded-xl font-semibold hover:border-primary hover:text-primary transition-colors"
                  >
                    Previous
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => validateStep(step) && setStep(step + 1)}
                    className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Confirming...
                      </>
                    ) : (
                      <>
                        <Check className="w-5 h-5" />
                        Confirm Booking
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-2">Schedule Your Visit</h3>
                <p className="text-white/80 text-sm mb-4">Book a viewing at your convenience. Our experts will guide you through every step.</p>
                <ul className="space-y-2 text-sm">
                  {[
                    'Free site visits & virtual tours',
                    'Expert agent assistance',
                    'No obligation, no pressure',
                    'Flexible timing options',
                    'Instant WhatsApp confirmation',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Property Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{selectedProperty.title}</p>
                      <p className="text-sm text-muted-foreground">{selectedProperty.location.address}, {selectedProperty.location.city}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{formatPrice(selectedProperty.price, selectedProperty.priceType)}</p>
                      <p className="text-sm text-muted-foreground">{getPriceTypeLabel(selectedProperty.priceType)} • {getPropertyTypeLabel(selectedProperty.propertyType)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{selectedProperty.features.bedrooms} BHK • {selectedProperty.features.bathrooms} Bath</p>
                      <p className="text-sm text-muted-foreground">{selectedProperty.features.area.toLocaleString()} sq ft • {selectedProperty.features.parking} Parking</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Your Agent</h3>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {selectedProperty.agent.photo ? (
                      <Image src={urlFor(selectedProperty.agent.photo as any).width(56).height(56).url()} alt={selectedProperty.agent.name} className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></path></svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{selectedProperty.agent.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedProperty.agent.title}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-current text-amber-500" />{selectedProperty.agent.rating} ({selectedProperty.agent.reviewsCount} reviews)
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a href={`tel:${selectedProperty.agent.contact.phone}`} className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium text-center hover:bg-green-600 transition-colors">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Call
                  </a>
                  <a href={`https://wa.me/${selectedProperty.agent.contact.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 px-3 py-2 border border-border text-foreground rounded-lg text-sm font-medium text-center hover:border-primary hover:text-primary transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-muted/50 rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">Our support team is available to assist you.</p>
                <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}