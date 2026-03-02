import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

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
            <h1 className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-4">Let's Talk About Your Project</h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6 leading-tight">
              Book Your Free Estimate
            </h2>
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
              Ready for the licensed quality and beautiful results your home deserves? Let's chat about your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Info & Service Area */}
            <div className="lg:w-1/2 space-y-12">
              <div>
                <h3 className="text-3xl font-bold text-stone-900 mb-6">Service Area</h3>
                <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                  Painter Girl, LLC proudly serves homeowners across Salt Lake County and surrounding Utah communities.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-stone-700 font-medium">
                    <MapPin size={20} className="text-brand-500 shrink-0" />
                    Salt Lake County
                  </li>
                  <li className="flex items-center gap-3 text-stone-700 font-medium">
                    <MapPin size={20} className="text-brand-500 shrink-0" />
                    Davis County
                  </li>
                  <li className="flex items-center gap-3 text-stone-700 font-medium">
                    <MapPin size={20} className="text-brand-500 shrink-0" />
                    Utah County
                  </li>
                </ul>
                <div className="bg-brand-50 border-l-4 border-brand-500 p-6 rounded-r-2xl">
                  <p className="text-stone-800 font-medium leading-relaxed">
                    Searching for <strong className="text-brand-700">Utah residential painting</strong>, a dependable <strong className="text-brand-700">Salt Lake County house painter</strong>, or the <strong className="text-brand-700">best exterior painting in Utah</strong>? We'd love to help.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-6">Get in Touch</h3>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0">
                      <Phone size={24} className="text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 font-medium mb-1">Call or Text</p>
                      <a href="tel:+18015550123" className="text-lg font-bold text-stone-900 hover:text-brand-600 transition-colors">(801) 555-0123</a>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0">
                      <Mail size={24} className="text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 font-medium mb-1">Email</p>
                      <a href="mailto:hello@paintergirlslc.com" className="text-lg font-bold text-stone-900 hover:text-brand-600 transition-colors">hello@paintergirlslc.com</a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-3xl shadow-xl border border-stone-100 p-8 md:p-12">
                <h3 className="text-2xl font-bold text-stone-900 mb-8">Estimate Request Form</h3>
                
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-stone-900 mb-4">Request Received!</h4>
                    <p className="text-stone-600 text-lg mb-8">
                      Thank you for reaching out. We'll be in touch shortly to schedule your free estimate.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Request
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-stone-700">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-stone-50 focus:bg-white"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-stone-700">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-stone-50 focus:bg-white"
                          placeholder="(801) 555-0123"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-stone-700">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-stone-50 focus:bg-white"
                        placeholder="jane@example.com"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="projectType" className="text-sm font-medium text-stone-700">Project Type</label>
                      <select
                        id="projectType"
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-stone-50 focus:bg-white appearance-none"
                      >
                        <option value="">Select a project type...</option>
                        <option value="interior">Interior Painting</option>
                        <option value="exterior">Exterior Painting</option>
                        <option value="wallpaper">Commercial Wallpaper</option>
                        <option value="other">Other / Multiple</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="details" className="text-sm font-medium text-stone-700">Project Details</label>
                      <textarea
                        id="details"
                        rows={4}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-stone-50 focus:bg-white resize-none"
                        placeholder="Tell us about your home and goals..."
                      ></textarea>
                    </div>
                    
                    <Button type="submit" size="lg" className="w-full h-14 text-lg shadow-md hover:shadow-xl">
                      Book Your Free Estimate
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-stone-50 border-t border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-stone-600">Everything you need to know about working with us.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "How do estimates work?",
                a: "We discuss your goals, assess your space, and provide a clear scope and pricing recommendation. No hidden fees or surprises."
              },
              {
                q: "What paint brands and materials do you use?",
                a: "We use high-quality products selected for durability, finish quality, and performance in Utah homes, primarily from Sherwin-Williams and Benjamin Moore."
              },
              {
                q: "How long do projects usually take?",
                a: "Timelines vary by project size and prep needs. We'll provide a clear schedule before work begins and communicate with you daily."
              },
              {
                q: "Are you licensed and insured in Utah?",
                a: "Yes. Painter Girl, LLC is a licensed and insured Utah contractor with a BuildZoom score of 90, putting us in the top 53% of all Utah contractors."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="text-xl font-bold text-stone-900 mb-3">{faq.q}</h3>
                <p className="text-stone-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
