import { Paintbrush, Sofa, Lamp, Layout, Sparkles, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface InteriorProps {
  variant?: 'hero' | 'section' | 'card';
  className?: string;
}

const interiorServices = [
  {
    icon: Layout,
    title: 'Space Planning',
    description: 'Optimize your space with intelligent layout designs that maximize functionality and flow.',
    features: ['3D Layout Visualization', 'Traffic Flow Analysis', 'Ergonomic Planning'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    icon: Sofa,
    title: 'Furniture Selection',
    description: 'Curated furniture collections tailored to your style, budget, and space requirements.',
    features: ['Custom Furniture Design', 'Multi-brand Curation', 'Procurement Management'],
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
  {
    icon: Paintbrush,
    title: 'Color & Material Palette',
    description: 'Expert color consultation and material selection for cohesive, timeless interiors.',
    features: ['Color Psychology Analysis', 'Material Durability Guide', 'Sustainable Options'],
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
  },
  {
    icon: Lamp,
    title: 'Lighting Design',
    description: 'Layered lighting schemes that enhance ambiance, functionality, and energy efficiency.',
    features: ['Ambient & Task Lighting', 'Smart Lighting Integration', 'Energy-efficient Solutions'],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
  },
  {
    icon: Sparkles,
    title: 'Decor & Styling',
    description: 'Complete styling with accessories, art, textiles, and decor that reflect your personality.',
    features: ['Art Curation', 'Textile Selection', 'Accessory Styling'],
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80',
  },
  {
    icon: Layout,
    title: 'Turnkey Execution',
    description: 'End-to-end project management from concept to completion with quality assurance.',
    features: ['Project Timeline Management', 'Vendor Coordination', 'Quality Inspections'],
    image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80',
  },
];

export function Interior({ variant = 'section', className }: InteriorProps) {
  if (variant === 'hero') {
    return (
      <section className={cn('py-20 lg:py-28 bg-gradient-to-br from-primary/5 via-white to-pink-5/5 dark:from-primary/10 dark:via-gray-900 dark:to-rose-900/10', className)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Interior Design Services</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
              Transform Your Space with{' '}
              <span className="bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Expert Interior Design
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              From concept to completion, our award-winning interior designers create spaces that reflect 
              your lifestyle. Bespoke designs, premium materials, and flawless execution.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/interiors"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                Explore Interiors
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', className)}>
        {interiorServices.map((service, index) => (
          <div
            key={service.title}
            className="group relative overflow-hidden rounded-2xl border border-border bg-background hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/interiors"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className={cn('py-20 lg:py-28', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Interior Design Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive interior design solutions for residential and commercial spaces.
            From concept development to turnkey execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interiorServices.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/interiors"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/interiors"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
          >
            View All Interior Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Interior;