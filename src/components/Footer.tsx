import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white relative">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-emerald-600 hover:bg-emerald-700 rounded-full p-3 transition-all duration-300 hover:transform hover:-translate-y-1 shadow-lg"
      >
        <ArrowUp className="h-6 w-6 text-white" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Leaf className="h-8 w-8 text-emerald-400" />
              <span className="text-2xl font-bold">Sri Sakthi Coirs</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Leading manufacturer and exporter of premium eco-friendly coir products from Pollachi, India. 
              Committed to sustainability and quality excellence in serving global markets.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-white/10 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1"
                aria-label="Follow us on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-emerald-600 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-emerald-400">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('products')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('why-choose-us')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('blog')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  Blog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-emerald-400 transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-emerald-400">Our Products</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-300">Cocopeat Block</span></li>
              <li><span className="text-gray-300">Coir Fibre</span></li>
              <li><span className="text-gray-300">Grow Bag</span></li>
              <li><span className="text-gray-300">Coco Chips</span></li>
              <li><span className="text-gray-300">Coir Disk</span></li>
              <li><span className="text-gray-300">Cocopeat Briquette</span></li>
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-emerald-400 flex-shrink-0" />
              <span className="text-gray-300 text-sm">
                Valparai Main Road, Vanjiyapuram, Pollachi-642002
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-emerald-400 flex-shrink-0" />
              <a 
                href="mailto:murugan.sakthicoirs@gmail.com"
                className="text-gray-300 hover:text-emerald-400 transition-colors text-sm"
              >
                murugan.sakthicoirs@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0" />
              <div className="text-gray-300 text-sm">
                <a href="tel:+919842490398" className="hover:text-emerald-400 transition-colors">
                  +91-98424 90398
                </a>
                <span className="mx-2">|</span>
                <a href="tel:+919994187633" className="hover:text-emerald-400 transition-colors">
                  +91-99941 87633
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Sri Sakthi Coirs. All rights reserved. | Made with ❤️ for a sustainable future
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Terms of Service</a>
              <a href="/sitemap.xml" className="text-gray-400 hover:text-emerald-400 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;