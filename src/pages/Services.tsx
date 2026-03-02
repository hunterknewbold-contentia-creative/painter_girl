import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, PaintRoller, Home, Building2, Palette } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export function Services() {
  const services = [
    {
      id: "interior",
      icon: <Home size={32} className="text-brand-500" />,
      title: "Residential Interior Painting",
      description: "From a single accent wall to a whole-house transformation, we deliver flawless, lasting color using the best materials.",
      features: [
        "Wall and ceiling painting",
        "Trim, baseboard, and door painting",
        "Cabinet refinishing and painting",
        "Drywall repair and texturing",
        "Meticulous prep work and clean-up"
      ],
      image: "https://picsum.photos/seed/interior-paint/800/600"
    },
    {
      id: "exterior",
      icon: <PaintRoller size={32} className="text-brand-500" />,
      title: "Residential Exterior Painting",
      description: "Protect and beautify your home with a stunning new exterior that stands up to Utah's weather.",
      features: [
        "Full exterior house painting",
        "Deck and fence staining/painting",
        "Stucco and brick painting",
        "Power washing and surface prep",
        "Weather-resistant premium coatings"
      ],
      image: "https://picsum.photos/seed/exterior-paint/800/600"
    },
    {
      id: "wallpaper",
      icon: <Building2 size={32} className="text-brand-500" />,
      title: "Occasional Commercial Wallpaper",
      description: "While our focus is homes, we also provide specialized commercial wallpaper installation for businesses that need that perfect touch.",
      features: [
        "Professional wallpaper installation",
        "Commercial grade materials",
        "Precise pattern matching",
        "Accent walls for offices and retail",
        "Wallpaper removal services"
      ],
      image: "https://picsum.photos/seed/wallpaper-install/800/600"
    }
  ];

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
            <h1 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-4">What We Offer</h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              Quality Finishes with a Friendly Touch.
            </h2>
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
              At Painter Girl, LLC, we believe that the highest quality painting should come with the friendliest service. We are your dedicated residential painting specialists, committed to transforming your house into the home of your dreams. Every project is handled with precision, care, and a professional standard that sets us apart.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-stone-100 relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>
                
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-50 mb-6 shadow-sm border border-brand-100">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900 mb-4">{service.title}</h3>
                  <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={24} className="text-brand-500 shrink-0 mt-0.5" />
                        <span className="text-stone-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to="/contact">
                    <Button variant="outline" size="lg" className="border-stone-300 hover:bg-stone-100">
                      Request Estimate
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Licensed Expertise You Can Trust</h2>
              <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                We are proud to be a fully licensed Utah contractor with a BuildZoom score of 90, ranking us among the top local professionals. Our commitment to quality and customer satisfaction is reflected in every brushstroke.
              </p>
              <div className="flex items-center gap-4 bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm">
                <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-2xl font-bold">90</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">BuildZoom Score</h4>
                  <p className="text-stone-400 text-sm">Top 53% of Utah Contractors</p>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4 text-brand-300">Our Promise</h3>
              <p className="text-stone-300 text-lg leading-relaxed mb-8">
                You get great work, quality delivery, and a team that cares about the details. We treat your home with the same respect and care as we would our own.
              </p>
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-brand-600 hover:bg-brand-500 text-white border-none">
                  Book Your Free Estimate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
