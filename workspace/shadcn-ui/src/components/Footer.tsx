import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container max-w-screen-xl py-12 px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-primary">AS Parking</span>
              <span className="text-lg">Services</span>
            </Link>
            <p className="text-sm text-slate-400">
              Professional parking management solutions in Patna. Providing secure, 
              efficient, and technology-driven parking services since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="hover:text-primary">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-primary">
                <Instagram size={20} />
              </a>
              <a href="mailto:info@asparkingservices.com" aria-label="Email" className="hover:text-primary">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-medium mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/services" className="hover:text-primary">Commercial Parking</Link></li>
              <li><Link to="/services" className="hover:text-primary">Residential Parking</Link></li>
              <li><Link to="/services" className="hover:text-primary">Event Parking</Link></li>
              <li><Link to="/services" className="hover:text-primary">Valet Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-medium mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="shrink-0 mt-1" />
                <span>3rd Floor, P Mall, Behind Hotel Patliputra Exotica, Exhibition Road, Patna - 800001</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="shrink-0" />
                <span>+91-7484843180</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="shrink-0" />
                <span>info@asparkingservices.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm text-slate-400">
          <p>© {currentYear} AS Parking Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}