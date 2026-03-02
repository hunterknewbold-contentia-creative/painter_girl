import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Heart, Award, Users } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-stone-50 py-20 lg:py-28 border-b border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-4">Our Story</h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              Passion for color meets licensed expertise.
            </h2>
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
              Welcome to Painter Girl, LLC. Founded by Dawnyel Lynn Sprague, we specialize in high-quality interior and exterior residential painting for homeowners across Utah.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-stone-100 relative">
                <img
                  src="https://picsum.photos/seed/founder/800/1000"
                  alt="Dawnyel Lynn Sprague, Founder of Painter Girl LLC"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-900/80 to-transparent p-8">
                  <h3 className="text-white text-2xl font-bold">Dawnyel Lynn Sprague</h3>
                  <p className="text-brand-300 font-medium">Founder & Lead Painter</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 space-y-8">
              <h3 className="text-3xl font-bold text-stone-900">The Painter Girl Difference</h3>
              <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
                <p>
                  At Painter Girl, LLC, we believe that the highest quality painting should come with the friendliest service. We are your dedicated residential painting specialists, committed to transforming your house into the home of your dreams.
                </p>
                <p>
                  As a licensed contractor ranking in the top 53% in Utah (BuildZoom score 90), you can trust us to deliver a durable, vibrant, and impeccable finish every single time. Get ready for a painting experience that's as delightful as your new walls will be.
                </p>
                <p>
                  Every project is handled with precision, care, and a professional standard that sets us apart. We don't just paint walls; we breathe new life into your living spaces.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <Heart size={24} className="text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Friendly Service</h4>
                    <p className="text-stone-600 text-sm">We treat your home with respect and communicate clearly.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <Award size={24} className="text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Licensed Quality</h4>
                    <p className="text-stone-600 text-sm">Fully licensed and insured Utah contractor.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} className="text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Meticulous Prep</h4>
                    <p className="text-stone-600 text-sm">The secret to a lasting finish is in the preparation.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <Users size={24} className="text-brand-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Local Experts</h4>
                    <p className="text-stone-600 text-sm">Proudly serving Salt Lake County and surrounding areas.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-50 border-t border-brand-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
            Ready to transform your home?
          </h2>
          <p className="text-lg text-stone-600 mb-10">
            Let's chat about your project. We provide free, no-obligation estimates for homeowners in Salt Lake County and surrounding areas.
          </p>
          <Link to="/contact">
            <Button size="lg" className="h-14 px-10 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all">
              Book Your Free Estimate
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
