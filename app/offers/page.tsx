'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Tag, Clock, ArrowRight, Check, Star, Home, Building, 
  MapPin, DollarSign, Percent, Gift, Sparkles, Shield
} from 'lucide-react'
import { cn, formatPrice } from '@/app/lib/utils'
import { urlFor } from '@/app/lib/sanity'
import { Tagline } from '@/app/components/Tagline'

const mockOffers = [
  {
    _id: '1',
    title: 'Festival Season Special',
    slug: { current: 'festival-season-special' },
    description: 'Celebrate the festive season with exclusive discounts on your dream home. Get up to 5% off on select premium properties across Bengaluru and Chikkamagaluru. Limited time offer valid until Diwali.',
    discountType: 'percentage' as const,
    discountValue: 5,
    terms: 'Applicable on properties booked between Oct 1 - Nov 15. Cannot be combined with other offers. Valid on select inventory only. Terms and conditions apply.',
    validFrom: '2024-10-01',
    validUntil: '2024-11-15',
    badgeText: 'Limited Time',
    badgeColor: 'red' as const,
    featured: true,
    priority: 10,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-1' } },
    applicableProperties: [
      { _id: '1', title: 'Luxury Villa in Whitefield', slug: { current: 'luxury-villa-whitefield' }, price: 25000000, images: [{ _type: 'image', asset: { _ref: 'image-1' } }] },
      { _id: '2', title: 'Modern Apartment in Koramangala', slug: { current: 'modern-apartment-koramangala' }, price: 8500000, images: [{ _type: 'image', asset: { _ref: 'image-2' } }] },
    ],
  },
  {
    _id: '2',
    title: 'First Time Home Buyer Bonus',
    slug: { current: 'first-time-home-buyer-bonus' },
    description: 'Buying your first home? We make it easier with free legal consultation, documentation support, and home loan processing assistance. Save up to ₹2 lakhs on closing costs.',
    discountType: 'service' as const,
    discountValue: 0,
    terms: 'Available for first-time buyers only. Requires proof of no prior property ownership. Legal consultation worth ₹50,000. Loan processing assistance worth ₹25,000.',
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    badgeText: 'Exclusive',
    badgeColor: 'blue' as const,
    featured: true,
    priority: 9,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-2' } },
    applicableProperties: [],
  },
  {
    _id: '3',
    title: 'NRI Investment Advantage',
    slug: { current: 'nri-investment-advantage' },
    description: 'Special pricing and flexible payment plans for NRI investors. Get dedicated relationship manager, virtual tours, power of attorney assistance, and repatriation guidance.',
    discountType: 'fixed' as const,
    discountValue: 100000,
    terms: 'Valid for NRI/OCI cardholders only. Minimum investment ₹50 lakhs. Flexible payment plan up to 24 months. Dedicated NRI desk support.',
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    badgeText: 'NRI Special',
    badgeColor: 'green' as const,
    featured: true,
    priority: 8,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-3' } },
    applicableProperties: [],
  },
  {
    _id: '4',
    title: 'Early Bird - Pre-Launch Access',
    slug: { current: 'early-bird-pre-launch-access' },
    description: 'Get exclusive early access to upcoming projects before public launch. Book at pre-launch prices with assured allotment. Limited units available.',
    discountType: 'percentage' as const,
    discountValue: 8,
    terms: 'Subject to availability. Booking amount ₹5 lakhs refundable. Price advantage vs launch price. Priority unit selection.',
    validFrom: '2024-06-01',
    validUntil: '2024-12-31',
    badgeText: 'Early Access',
    badgeColor: 'orange' as const,
    featured: false,
    priority: 7,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-4' } },
    applicableProperties: [],
  },
  {
    _id: '5',
    title: 'Senior Citizen Comfort Package',
    slug: { current: 'senior-citizen-comfort-package' },
    description: 'Special benefits for senior citizens (60+). Ground floor preference, easy payment options, free home modification consultation, and priority possession.',
    discountType: 'service' as const,
    discountValue: 0,
    terms: 'Applicable for buyers aged 60+. Ground floor/low rise preference. Free accessibility modification consultation worth ₹75,000.',
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    badgeText: 'Senior Care',
    badgeColor: 'purple' as const,
    featured: false,
    priority: 6,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-5' } },
    applicableProperties: [],
  },
  {
    _id: '6',
    title: 'Corporate Bulk Booking Offer',
    slug: { current: 'corporate-bulk-booking-offer' },
    description: 'Companies booking 5+ units for employee housing get volume discounts, customized payment plans, and dedicated account management.',
    discountType: 'percentage' as const,
    discountValue: 7,
    terms: 'Minimum 5 units. Corporate KYC required. Customized payment schedules. Bulk registration assistance.',
    validFrom: '2024-01-01',
    validUntil: '2024-12-31',
    badgeText: 'Corporate',
    badgeColor: 'blue' as const,
    featured: false,
    priority: 5,
    bannerImage: { _type: 'image', asset: { _ref: 'offer-6' } },
    applicableProperties: [],
  },
]

const categories = [
  { value: 'all', label: 'All Offers', icon: Tag },
  { value: 'featured', label: 'Featured', icon: Star },
  { value: 'percentage', label: 'Discounts', icon: Percent },
  { value: 'service', label: 'Free Services', icon: Gift },
  { value: 'fixed', label: 'Fixed Savings', icon: DollarSign },
]

export default function OffersPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredOffers = mockOffers.filter(offer => {
    if (activeCategory === 'all') return true
    if (activeCategory === 'featured') return offer.featured
    return offer.discountType === activeCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-b from-primary/5 via-white to-transparent dark:from-primary/10 dark:via-gray-900 dark:to-transparent">
        <Tagline variant="hero" className="py-16 px-4 max-w-5xl mx-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Filter Offers</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.value} className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all',
                      activeCategory === cat.value
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    )}>
                      <input
                        type="radio"
                        name="offer-category"
                        checked={activeCategory === cat.value}
                        onChange={() => setActiveCategory(cat.value)}
                        className={cn('w-4 h-4 accent-primary', activeCategory === cat.value && 'text-primary-foreground')}
                      />
                      <cat.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-pink-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-2">Don't Miss Out!</h3>
                <p className="text-white/80 text-sm mb-4">Offers are limited and subject to availability. Contact our agents to check eligibility.</p>
                <a href="/contact" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Check Eligibility
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Why Choose Our Offers?</h3>
                <ul className="space-y-3 text-sm">
                  {[
                    { icon: Check, text: 'Transparent Terms & Conditions' },
                    { icon: Check, text: 'No Hidden Charges' },
                    { icon: Check, text: 'Verified by Legal Team' },
                    { icon: Check, text: 'Combinable with Home Loans' },
                    { icon: Check, text: 'Dedicated Support' },
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <item.icon className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Special Offers & Deals</h2>
              <p className="text-muted-foreground">Limited time offers on premium properties. Save big on your dream home!</p>
            </div>

            <div className="space-y-6">
              {filteredOffers.map((offer) => (
                <article
                  key={offer._id}
                  className={cn(
                    'relative overflow-hidden rounded-2xl border border-border bg-background',
                    'hover:border-primary/50 hover:shadow-xl transition-all',
                    offer.featured && 'ring-2 ring-primary/20'
                  )}
                >
                  <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-5 relative">
                      {offer.bannerImage ? (
                        <Image
                          src={urlFor(offer.bannerImage as any).width(500).height(400).url()}
                          alt={offer.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-pink-20 flex items-center justify-center">
                          <Sparkles className="w-16 h-16 text-primary/50" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4 right-4 flex justify-between">
                        <span className={cn(
                          'px-3 py-1 rounded-full text-xs font-medium',
                          offer.badgeColor === 'red' && 'bg-red-500 text-white',
                          offer.badgeColor === 'blue' && 'bg-blue-500 text-white',
                          offer.badgeColor === 'green' && 'bg-green-500 text-white',
                          offer.badgeColor === 'orange' && 'bg-orange-500 text-white',
                          offer.badgeColor === 'purple' && 'bg-purple-500 text-white',
                        )}>
                          {offer.badgeText}
                        </span>
                        {offer.featured && (
                          <span className="px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-white/90">
                          <span className="text-sm">Valid until</span>
                          <span className="font-semibold">{new Date(offer.validUntil).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-7 p-6 lg:p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{offer.title}</h3>
                        <p className="text-muted-foreground mb-4">{offer.description}</p>

                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <div className={cn(
                            'inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold',
                            offer.discountType === 'percentage' && 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
                            offer.discountType === 'fixed' && 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
                            offer.discountType === 'service' && 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
                            offer.discountType === 'financing' && 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
                          )}>
                            {offer.discountType === 'percentage' && (
                              <>
                                <Percent className="w-5 h-5" />
                                <span>{offer.discountValue}% OFF</span>
                              </>
                            )}
                            {offer.discountType === 'fixed' && (
                              <>
                                <DollarSign className="w-5 h-5" />
                                <span>₹{offer.discountValue.toLocaleString()} OFF</span>
                              </>
                            )}
                            {offer.discountType === 'service' && (
                              <>
                                <Gift className="w-5 h-5" />
                                <span>FREE Services</span>
                              </>
                            )}
                            {offer.discountType === 'financing' && (
                              <>
                                <Sparkles className="w-5 h-5" />
                                <span>Special Financing</span>
                              </>
                            )}
                          </div>

                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>Ends {new Date(offer.validUntil).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                        <Link
                          href={`/offers/${offer.slug.current}`}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}?text=${encodeURIComponent(`Hi, I'm interested in the "${offer.title}" offer. Could you share more details?`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-medium hover:bg-green-500 hover:text-white transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5.086 3.527 5.407.26.32.403.585.422.716.034.266.018.371-.126.423-.116.05-.347.05-.548.05-.183 0-.463-.05-.669-.15-.208-.1-.423-.264-.669-.423-.253-.167-.56-.36-.758-.475-.198-.116-.533-.166-.767-.09-.233.075-.43.224-.58.41-.15.183-.208.4-.224.582-.017.183-.1.518-.133.807-.05.475-.223 1.104-.475 1.761-.198.475-.404.833-.58.94-.173.108-.37.19-.547.223-.173.033-.347.033-.628.017-.297-.017-.57-.087-.848-.223-.266-.126-.547-.224-.807-.308-.253-.09-.476-.198-.669-.334-.19-.133-.357-.242-.51-.334-.267-.173-.533-.423-.81-.559-.198-.15-.382-.29-.482-.357-.1-.067-.267-.15-.57-.223-.304-.074-.595-.158-.904-.253-.274-.074-.628-.253-.932-.27-.457-.026-.778.075-1.13.357-.368.274-.669.628-.932 1.048-.263.423-.51.882-.669 1.164-.158.28-.29.446-.403.616-.116.167-.25.216-.367.223-.198.008-.533-.075-.807-.308-.266-.217-.476-.502-.63-.85-.158-.347-.308-.735-.347-1.015-.05-.3-.083-.51-.083-.733 0-.393.173-.72.475-.986.284-.25.56-.508.81-.706.25-.199.48-.36.74-.51.274-.15.55-.315.848-.446.298-.133.616-.253.932-.334.314-.08.67-.15.968-.15.314 0 .57.05.81.167.229.116.45.266.63.383.197.133.382.253.55.423.167.15.315.315.357.49.042.173.05.463.05.616 0 .198-.042.475-.1.68-.05.198-.133.423-.2.56-.075.133-.167.243-.267.334-.1.09-.217.183-.357.223-.14.04-.315.05-.482.05-.213 0-.41-.042-.595-.133-.183-.09-.334-.2-.475-.315-.14-.116-.267-.242-.383-.382-.116-.14-.208-.29-.27-.423-.067-.133-.083-.307-.05-.458.034-.149.084-.283.133-.403.05-.133.1-.253.133-.382.033-.126.067-.243.067-.367 0-.14-.017-.29-.05-.382-.033-.09-.1-.173-.167-.253-.067-.083-.15-.133-.233-.167-.083-.033-.2-.05-.3-.05-.117 0-.243.017-.357.05-.117.033-.2.083-.317.133-.116.05-.183.1-.25.15-.067.05-.133.083-.183.1-.15.017-.283.05-.4.083-.133.042-.274.033-.383 0-.067-.017-.134-.034-.183-.017-.05-.034-.083-.05-.117-.017-.033-.033-.067-.067-.083-.033-.017-.084-.017-.133 0-.149.033-.297.1-.446.067-.15.15-.283.233-.4.083-.116.183-.233.3-.283.1-.05.217-.09.334-.117.133-.025.29-.025.4-.025.099 0 .198.008.283.025.083.017.183.05.267.083.083.033.133.09.167.133.033.05.067.1.083.15.017.05.033.1.033.15 0 .05-.017.117-.033.15-.017.033-.05.067-.083.1-.033.033-.083.05-.133.067-.05.017-.1.033-.15.033-.05 0-.1-.017-.15-.05-.05-.033-.083-.083-.117-.133-.033-.05-.067-.1-.083-.15-.017-.05-.033-.117-.033-.183 0-.05.017-.1.034-.133.017-.033.05-.067.083-.1.034-.033.067-.05.1-.083.033-.033.067-.067.1-.1.033-.033.083-.067.133-.1.067-.033.133-.05.2-.083.067-.033.133-.05.2-.083.083-.033.183-.033.267 0 .133.017.253.05.367.034.116.067.224.083.317.017.09.033.173.05.253.017.083.05.15.083.2.033.05.05.1.067.15.017.05.033.1.033.167 0 .05-.017.1-.05.133-.033.033-.083.05-.133.067-.083.017-.167.033-.25.033-.1 0-.2-.017-.283-.033-.083-.033-.15-.067-.217-.1-.083-.034-.183-.033-.267-.033-.133 0-.233.017-.334.033-.083.017-.167.033-.267.05-.1.017-.198.033-.397.05-.51.025-.133 0-.233-.025-.334-.05-.083-.017-.167-.05-.25-.083-.083-.034-.15-.067-.2-.1-.05-.033-.117-.083-.167-.117-.05-.034-.083-.083-.1-.133-.017-.05-.05-.083-.067-.117-.017-.034-.05-.067-.067-.1-.033-.033-.067-.067-.1-.1-.033-.033-.083-.067-.117-.1-.034-.033-.067-.067-.1-.1" /></svg>
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredOffers.length === 0 && (
              <div className="text-center py-16">
                <Tag className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No offers found</h3>
                <p className="text-muted-foreground mb-6">Try selecting a different category</p>
                <button onClick={() => setActiveCategory('all')} className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Show All Offers
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How Our Offers Work</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Simple, transparent, and designed to give you maximum value.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: Sparkles, title: 'Browse Offers', description: 'Explore current offers on our website or app. Filter by category, property type, or location.' },
              { step: '02', icon: Shield, title: 'Check Eligibility', description: 'Contact our agents to verify your eligibility. We\'ll guide you through the requirements.' },
              { step: '03', icon: Gift, title: 'Apply & Save', description: 'Submit your application with our assistance. The discount is applied at booking.' },
              { step: '04', icon: Home, title: 'Move In Happy', description: 'Complete the purchase with maximum savings. Enjoy your new home with peace of mind.' },
            ].map((item, index) => (
              <div key={index} className="relative p-6 bg-background rounded-2xl border border-border">
                <div className="absolute -top-3 left-6 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{item.step}</span>
                </div>
                <div className="pt-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}