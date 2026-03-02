import { Link } from 'react-router-dom';
import { Paintbrush, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-stone-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white shadow-md">
                <Paintbrush size={20} strokeWidth={2.5} />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Painter Girl
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs">
              Quality finishes with a friendly touch. Licensed Utah residential painting specialists serving Salt Lake County and beyond.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-stone-400 hover:text-brand-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-brand-400 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-400 transition-colors text-sm">Services</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-400 transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-400 transition-colors text-sm">Book Estimate</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-sm text-stone-400">Interior Painting</li>
              <li className="text-sm text-stone-400">Exterior Painting</li>
              <li className="text-sm text-stone-400">Commercial Wallpaper</li>
              <li className="text-sm text-stone-400">Color Consultation</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="text-brand-400 shrink-0 mt-0.5" />
                <span>Serving Salt Lake County, Davis County, and Utah County</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-brand-400 shrink-0" />
                <a href="tel:+18015550123" className="hover:text-brand-400 transition-colors">(801) 555-0123</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-brand-400 shrink-0" />
                <a href="mailto:hello@paintergirlslc.com" className="hover:text-brand-400 transition-colors">hello@paintergirlslc.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>&copy; {currentYear} Painter Girl, LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
