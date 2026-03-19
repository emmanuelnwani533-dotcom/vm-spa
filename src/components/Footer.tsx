import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-green-dark text-brand-beige py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-serif font-bold tracking-wider block mb-4">
              VM <span className="text-brand-gold">MOBILE MASSAGE</span>
            </Link>
            <p className="text-sm text-brand-beige/70 mb-6">
              Luxury spa experience delivered to your doorstep. Professional mobile massage therapy at your home, hotel, or office.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-brand-beige hover:text-brand-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-brand-beige hover:text-brand-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-brand-beige hover:text-brand-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-brand-gold">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-brand-beige/80 hover:text-brand-gold transition-colors text-sm">Home</Link></li>
              <li><Link to="/services" className="text-brand-beige/80 hover:text-brand-gold transition-colors text-sm">Services</Link></li>
              <li><Link to="/about" className="text-brand-beige/80 hover:text-brand-gold transition-colors text-sm">About Us</Link></li>
              <li><Link to="/booking" className="text-brand-beige/80 hover:text-brand-gold transition-colors text-sm">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-brand-gold">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-brand-beige/80 text-sm">Deep Tissue Massage</li>
              <li className="text-brand-beige/80 text-sm">Swedish Massage</li>
              <li className="text-brand-beige/80 text-sm">Couples Massage</li>
              <li className="text-brand-beige/80 text-sm">Home Spa Packages</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-brand-gold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-beige/80 text-sm">Lekki, Victoria Island, Ikoyi, and surrounding areas</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-brand-beige/80 text-sm">+234 800 000 0000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-brand-beige/80 text-sm">hello@vmmobilemassage.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-green mt-12 pt-8 text-center text-sm text-brand-beige/50">
          <p>&copy; {new Date().getFullYear()} VM Mobile Massage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
