import React from 'react';
import { ArrowRight, Leaf, Globe, Award } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Main Content */}
          <div data-aos="fade-up" data-aos-delay="100">
            <div className="flex justify-center items-center mb-6">
              <Leaf className="h-16 w-16 text-emerald-600 mr-4" />
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-800">
                Sri Sakthi <span className="text-emerald-600">Coirs</span>
              </h1>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <p className="text-xl sm:text-2xl text-gray-600 mb-4 max-w-4xl mx-auto">
              Leading Manufacturer and Exporter of Quality Coir Products from Pollachi, India
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <p className="text-lg sm:text-xl text-emerald-600 font-semibold mb-8 italic">
              "Premium Eco-Friendly Coir for a Sustainable Tomorrow"
            </p>
          </div>

          {/* CTA Buttons */}
          <div data-aos="fade-up" data-aos-delay="400" className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={scrollToContact}
              className="group bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>Get Quote</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-gray-800 px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/30 hover:border-white/50">
              View Products
            </button>
          </div>

          {/* Stats Cards */}
          <div data-aos="fade-up" data-aos-delay="500" className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <Globe className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Global Export</h3>
              <p className="text-gray-600">Serving international markets with premium quality</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <Leaf className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">100% sustainable and biodegradable products</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Quality Assured</h3>
              <p className="text-gray-600">Years of experience in coir manufacturing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;