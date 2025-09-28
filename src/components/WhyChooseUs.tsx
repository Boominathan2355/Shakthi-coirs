import React from 'react';
import { Shield, Award, Globe, Recycle, Clock, Users } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Rigorous quality control processes ensure every product meets international standards',
    color: 'text-emerald-600'
  },
  {
    icon: Recycle,
    title: 'Sustainability Focus',
    description: '100% eco-friendly products that contribute to environmental conservation',
    color: 'text-teal-600'
  },
  {
    icon: Globe,
    title: 'Export Experience',
    description: 'Years of experience serving global markets with reliable supply chains',
    color: 'text-cyan-600'
  },
  {
    icon: Award,
    title: 'Premium Grade',
    description: 'Only the finest coconut husks are processed to create superior products',
    color: 'text-emerald-600'
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'Committed to on-time delivery and maintaining supply chain reliability',
    color: 'text-teal-600'
  },
  {
    icon: Users,
    title: 'Customer Support',
    description: 'Dedicated support team ensuring customer satisfaction at every step',
    color: 'text-cyan-600'
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Why Choose <span className="text-emerald-600">Sri Sakthi Coirs</span>
          </h2>
          <div data-aos="fade-up" data-aos-delay="100" className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p data-aos="fade-up" data-aos-delay="200" className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence, sustainability, and customer satisfaction sets us apart in the industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div 
                key={reason.title}
                data-aos="zoom-in" 
                data-aos-delay={index * 100}
                className="group bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300 text-center hover:transform hover:-translate-y-2"
              >
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 group-hover:from-emerald-200 group-hover:to-teal-200 transition-all duration-300">
                    <IconComponent className={`h-8 w-8 ${reason.color}`} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors">
                  {reason.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div data-aos="fade-up" className="text-center bg-white/20 backdrop-blur-md rounded-3xl p-12 border border-white/30">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Ready to Experience the Difference?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers worldwide who trust Sri Sakthi Coirs for their sustainable growing needs
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;