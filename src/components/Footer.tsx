import { Mail, MapPin, Phone, Globe, Users, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#0b1120] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Logo className="w-10 h-10 text-accent group-hover:text-white transition-colors" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none">Twisha Technologies</span>
                <span className="text-[10px] text-gray-400 font-medium tracking-wide uppercase leading-tight mt-1">Empowering Next-Gen Voice Networks</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming businesses with scalable digital solutions. We build the infrastructure of tomorrow, today.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Users className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Code2 className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Application Development</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Cloud & Cybersecurity</Link></li>
              <li><Link to="/infrastructure" className="text-gray-400 hover:text-accent transition-colors text-sm">Infrastructure Solutions</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-accent transition-colors text-sm">Managed Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors text-sm">About Us</Link></li>
              <li><Link to="/case-studies" className="text-gray-400 hover:text-accent transition-colors text-sm">Case Studies</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors text-sm">Contact</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>123 Innovation Drive, Tech Park, Cityville, CA 94043</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>hello@twishatech.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Twisha Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}