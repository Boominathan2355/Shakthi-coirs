import React from 'react';
import { Target, Users, Leaf, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            About <span className="text-emerald-600">Sri Sakthi Coirs</span>
          </h2>
          <div data-aos="fade-up" data-aos-delay="100" className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <div data-aos="fade-right">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Our Story</h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Sri Sakthi Coirs is a trusted exporter and supplier of high-quality cocopeat, 
              serving global markets with premium products. Committed to sustainability, we 
              provide eco-friendly solutions for agriculture, horticulture, and various other industries.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With years of experience, we ensure superior quality and consistency in every product, 
              making us a preferred choice for customers worldwide who value excellence and 
              environmental responsibility.
            </p>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-emerald-600" />
                <span className="text-gray-700 font-medium">Global Reach</span>
              </div>
              <div className="flex items-center space-x-2">
                <Leaf className="h-5 w-5 text-emerald-600" />
                <span className="text-gray-700 font-medium">Eco-Friendly</span>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div data-aos="fade-left" className="relative">
            <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
              <img 
                src="https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Sustainable coir farming and processing in Pollachi, India"
                loading="lazy"
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Values Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div data-aos="fade-up" data-aos-delay="100" className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
            <Target className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Quality Focus</h3>
            <p className="text-gray-600">Uncompromising commitment to product excellence</p>
          </div>
          
          <div data-aos="fade-up" data-aos-delay="200" className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
            <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Customer First</h3>
            <p className="text-gray-600">Building lasting relationships through trust</p>
          </div>
          
          <div data-aos="fade-up" data-aos-delay="300" className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
            <Leaf className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Sustainability</h3>
            <p className="text-gray-600">Protecting our planet for future generations</p>
          </div>
          
          <div data-aos="fade-up" data-aos-delay="400" className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 text-center hover:bg-white/30 transition-all duration-300">
            <Globe className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Global Vision</h3>
            <p className="text-gray-600">Expanding reach while maintaining quality</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;