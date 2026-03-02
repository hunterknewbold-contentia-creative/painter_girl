import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Star, ArrowRight, Paintbrush, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/interior-paint/1920/1080?blur=2"
            alt="Beautifully painted interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-stone-50/20 to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
                <Star size={14} className="text-brand-300 fill-brand-300" />
                Top-Rated Utah Painting Specialists
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                Pretty Paint, <br className="hidden md:block" />
                <span className="text-brand-300">Professional Quality.</span>
                <br /> The Licensed Look You'll Love.
              </h1>
              <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl leading-relaxed font-light">
                Don't just get a paint job—get an experience with Utah's friendliest, top-rated residential painting specialists. We make your home beautiful and the process seamless.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all">
                    Book Your Free Estimate
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white backdrop-blur-md">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-stone-200">
            <div className="flex flex-col items-center p-4">
              <ShieldCheck size={32} className="text-brand-500 mb-3" />
              <h3 className="font-bold text-lg text-stone-900">Licensed & Insured</h3>
              <p className="text-stone-500 text-sm mt-1">Full protection for your peace of mind</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <Star size={32} className="text-brand-500 mb-3" />
              <h3 className="font-bold text-lg text-stone-900">BuildZoom Score 90</h3>
              <p className="text-stone-500 text-sm mt-1">Top 53% of all Utah Contractors</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <Clock size={32} className="text-brand-500 mb-3" />
              <h3 className="font-bold text-lg text-stone-900">On-Time Completion</h3>
              <p className="text-stone-500 text-sm mt-1">Respecting your schedule and home</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-3">What We Offer</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Quality Finishes with a Friendly Touch.</h3>
            <p className="text-stone-600 text-lg">
              Every project is handled with precision, care, and a professional standard that sets us apart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Interior Painting",
                desc: "From a single accent wall to a whole-house transformation, we deliver flawless, lasting color using the best materials.",
                img: "https://picsum.photos/seed/interior/600/400"
              },
              {
                title: "Exterior Painting",
                desc: "Protect and beautify your home with a stunning new exterior that stands up to Utah's weather.",
                img: "https://picsum.photos/seed/exterior/600/400"
              },
              {
                title: "Commercial Wallpaper",
                desc: "While our focus is homes, we also provide specialized commercial wallpaper installation for businesses.",
                img: "https://picsum.photos/seed/wallpaper/600/400"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-stone-900 mb-3">{service.title}</h4>
                  <p className="text-stone-600 mb-6 line-clamp-3">{service.desc}</p>
                  <Link to="/services" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors group/link">
                    Learn more <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="aspect-square rounded-3xl overflow-hidden relative z-10">
                <img
                  src="https://picsum.photos/seed/painter/800/800"
                  alt="Painter Girl at work"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-brand-100 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-stone-100 rounded-full blur-3xl -z-10" />
              
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-stone-100 z-20 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                    <Paintbrush size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-stone-900">100%</p>
                    <p className="text-sm text-stone-500 font-medium">Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-3">About Us</h2>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 leading-tight">
                Passion for color meets licensed expertise.
              </h3>
              <div className="space-y-4 text-lg text-stone-600 mb-8">
                <p>
                  Welcome to Painter Girl, LLC. Founded by Dawnyel Lynn Sprague, we specialize in high-quality interior and exterior residential painting for homeowners across Utah.
                </p>
                <p>
                  As a licensed contractor ranking in the top 53% in Utah, you can trust us to deliver a durable, vibrant, and impeccable finish every single time. Get ready for a painting experience that's as delightful as your new walls will be.
                </p>
              </div>
              
              <ul className="space-y-3 mb-10">
                {[
                  "Licensed & Insured Utah Contractor",
                  "Meticulous prep work and clean-up",
                  "Premium paints and materials",
                  "Friendly, communicative service"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-700 font-medium">
                    <CheckCircle2 size={20} className="text-brand-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link to="/about">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-stone-300">
                  Read Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500 rounded-full blur-[100px]" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-700 rounded-full blur-[100px]" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready for the beautiful results your home deserves?
            </h2>
            <p className="text-xl text-stone-300 mb-10 font-light">
              Let's chat about your project. We provide free, no-obligation estimates for homeowners in Salt Lake County and surrounding areas.
            </p>
            <Link to="/contact">
              <Button size="lg" className="h-14 px-10 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all">
                Book Your Free Estimate
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
