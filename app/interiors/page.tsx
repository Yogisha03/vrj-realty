import { Metadata } from 'next';
import { Interior } from '@/app/components/Interior';
import { HeroTagline } from '@/app/components/Tagline';
import { ArrowRight, Star, Shield, Users, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import NextImage from 'next/image';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Interior Design Services | VRJ Developers and Interiors',
  description: 'Transform your space with expert interior design services. From space planning to turnkey execution, we create bespoke interiors for homes and commercial spaces in Bengaluru and Chikkamagaluru.',
  keywords: ['interior design', 'home interiors', 'commercial interiors', 'space planning', 'furniture selection', 'lighting design', 'turnkey interiors', 'Bengaluru', 'Chikkamagaluru'],
};

const processSteps = [
  {
    number: '01',
    title: 'Consultation & Brief',
    description: 'We understand your vision, lifestyle, budget, and timeline through detailed discussions.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Concept Development',
    description: 'Our designers create mood boards, 3D visualizations, and layout plans for your approval.',
    icon: Shield,
  },
  {
    number: '03',
    title: 'Design Finalization',
    description: 'Detailed drawings, material specifications, and BOQ are prepared for execution.',
    icon: CheckCircle2,
  },
  {
    number: '04',
    title: 'Procurement & Execution',
    description: 'We manage vendor coordination, quality checks, and timely delivery of all elements.',
    icon: Users,
  },
  {
    number: '05',
    title: 'Styling & Handover',
    description: 'Final styling with decor, accessories, and a complete walkthrough before handover.',
    icon: Award,
  },
];

const portfolioCategories = [
  { name: 'Residential', count: '45+', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
  { name: 'Commercial', count: '28+', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80' },
  { name: 'Hospitality', count: '12+', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80' },
  { name: 'Retail', count: '18+', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80' },
];

const testimonials = [
  {
    quote: 'VRJ Interiors transformed our 3BHK into a dream home. The attention to detail and quality of execution exceeded our expectations.',
    author: 'Rajesh & Priya Sharma',
    project: 'Whitefield Residence',
    rating: 5,
  },
  {
    quote: 'Professional team, transparent pricing, and on-time delivery. Our office space now reflects our brand perfectly.',
    author: 'Amit Patel',
    project: 'Koramangala Office',
    rating: 5,
  },
  {
    quote: 'From concept to completion, the journey was seamless. The design team truly understood our vision for the restaurant.',
    author: 'Meera Nair',
    project: 'Indiranagar Bistro',
    rating: 5,
  },
];

export default function InteriorsPage() {
  return (
    <main className="min-h-screen">
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white to-pink-5/5 dark:from-primary/10 dark:via-gray-900 dark:to-rose-900/10" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-pink-500 to-rose-500" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              <span>Expert Interior Design Services</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Transform Your Space with{' '}
              <span className="bg-gradient-to-r from-primary via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Bespoke Interior Design
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              From concept to completion, our award-winning interior designers create spaces that reflect 
              your lifestyle. Bespoke designs, premium materials, and flawless execution for homes and commercial spaces.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <Link
                href="/contact"
                className="group w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                Free Design Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#portfolio"
                className="w-full sm:w-auto px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                View Portfolio
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Quality Assured</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>15+ Years Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span>200+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-rose-500" />
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Design Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured approach ensuring your vision becomes reality with precision and care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative group p-6 bg-background rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-4 right-4 text-primary/10 font-bold text-4xl lg:text-5xl">
                  {step.number}
                </div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <step.icon className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Portfolio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A curated selection of completed projects across residential and commercial spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioCategories.map((category) => (
              <Link
                key={category.name}
                href={`/interiors/portfolio/${category.name.toLowerCase()}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-background border border-border hover:shadow-xl transition-all duration-300"
              >
                <NextImage
                  src={category.image}
                  alt={`${category.name} Interior Design Portfolio`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                  <p className="text-white/80">{category.count} Projects Completed</p>
                </div>
                <ArrowRight className="absolute bottom-6 right-6 w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/interiors/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Client Testimonials</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What our clients say about their interior design journey with us.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-2xl border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Interior variant="section" />

      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-white to-pink-5/10 dark:from-primary/20 dark:via-gray-900 dark:to-rose-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Transform Your Space?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a free consultation with our expert designers. Let's create something beautiful together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
            >
              Start Your Project
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE?.replace(/\D/g, '') || '918748899872'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 border-2 border-green-500 text-green-600 dark:text-green-400 rounded-xl font-semibold text-lg hover:bg-green-500 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-1.21 1.362-2.502 3.025-3.076 3.804-.394.546-.627.868-.895 1.293-.266.423-.363.597-.382.676-.017.079-.172.177-.383.099-.53-.197-1.873-.789-2.85-1.471-.602-.418-1.07-.735-1.418-1.005-.347-.27-.595-.502-.79-.676-.197-.173-.382-.298-.57-.298-.28 0-.52.149-.695.423-.856 1.305-1.722 2.868-2.06 4.521-.355 1.729-.39 3.614-.204 5.067.198 1.53.552 2.88 1.063 4.005.573 1.25 1.195 2.626 2.123 3.884.424.577.74.986 1.02 1.25.28.263.503.472.807.574.264.09.476.112.833.086.256-.017.51-.034.778-.116.51-.158 1.085-.616 1.557-1.332.57-.85.848-1.853.848-2.62 0-.393-.06-.72-.15-.992-.09-.274-.27-.554-.474-.767-.204-.214-.474-.42-.758-.573-.284-.15-.676-.223-1.13-.223-.297 0-.57.127-.81.357-.24.23-.357.573-.357.882 0 .1.017.199.033.298.034.198.15.49.372.758.208.253.446.423.832.423.383 0 .733-.126 1.038-.357.304-.23.57-.49.795-.616.24-.133.547-.182.882-.198.213-.008.41-.025.628-.043.298-.017.654.113 1.03.458.67.6.977 1.485 1.095 2.273.09.584.158 1.18.158 1.761 0 .602-.112 1.18-.334 1.71-.209.488-.46.932-.758 1.293-.297.36-.64.632-1.02.848-.28.163-.623.223-.882.223-.264 0-.51-.042-.778-.116-.252-.074-.48-.208-.669-.382-.19-.173-.334-.39-.423-.628-.09-.233-.09-.333-.09-.548 0-.253.05-.48.133-.669.107-.252.208-.56.298-.793.09-.24.224-.48.423-.669.197-.19.41-.334.67-.404.253-.07.533-.09.807-.09.28 0 .573.035.81.115.253.09.51.224.74.423.229.2.41.472.56.793.134.297.224.68.243 1.048.01.198.01.313.01.446 0 .14-.026.279-.043.397-.017.1-.074.173-.126.253-.116.173-.347.45-.71.794-.457.423-.904.84-.1.357 3.267 5...." /></svg>
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}