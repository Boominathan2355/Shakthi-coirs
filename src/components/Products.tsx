import React from 'react';
import { Package, Leaf, Droplets, Sprout, Target, Zap } from 'lucide-react';

const products = [
  {
    name: 'Cocopeat Block',
    description: 'Premium compressed cocopeat blocks for superior water retention and plant growth',
    icon: Package,
    image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['High water retention', 'pH neutral', 'Compressed for easy transport']
  },
  {
    name: 'Coir Fibre',
    description: 'Natural coconut fiber perfect for various industrial and agricultural applications',
    icon: Leaf,
    image: 'https://images.pexels.com/photos/4503821/pexels-photo-4503821.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['100% natural', 'High tensile strength', 'Biodegradable']
  },
  {
    name: 'Grow Bag',
    description: 'Ready-to-use growing medium for plants, gardens, and commercial cultivation',
    icon: Sprout,
    image: 'https://images.pexels.com/photos/4503813/pexels-photo-4503813.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['Ready to use', 'Excellent drainage', 'Sustainable growing']
  },
  {
    name: 'Coco Chips',
    description: 'Chunky coconut husk pieces ideal for orchids and air plant cultivation',
    icon: Target,
    image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['Perfect for orchids', 'Superior aeration', 'Long-lasting']
  },
  {
    name: 'Coir Disk',
    description: 'Convenient disk-shaped growing medium that expands when watered',
    icon: Droplets,
    image: 'https://images.pexels.com/photos/4503821/pexels-photo-4503821.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['Space-saving', 'Easy to store', 'Quick expansion']
  },
  {
    name: 'Cocopeat Briquette',
    description: 'Compact briquettes that expand to provide rich growing medium',
    icon: Zap,
    image: 'https://images.pexels.com/photos/4503813/pexels-photo-4503813.jpeg?auto=compress&cs=tinysrgb&w=400',
    features: ['Compact storage', 'Easy handling', 'Nutrient-rich']
  }
];

const Products = () => {
  return (
    <section id="products" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="text-emerald-600">Product Portfolio</span>
          </h2>
          <div data-aos="fade-up" data-aos-delay="100" className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p data-aos="fade-up" data-aos-delay="200" className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of premium coir products designed for sustainable agriculture and horticulture
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <div 
                key={product.name}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="group bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative mb-6">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - premium coir product for sustainable agriculture`}
                    loading="lazy"
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600 rounded-full p-3">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-full font-semibold transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;