import React from 'react';
import { Calendar, User, ArrowRight, Leaf, TrendingUp, Sprout } from 'lucide-react';

const blogPosts = [
  {
    title: 'How Cocopeat Boosts Organic Yield',
    excerpt: 'Discover the science behind cocopeat\'s exceptional water retention and nutrient-holding capacity that significantly improves crop yields.',
    date: '2024-01-15',
    author: 'Agricultural Expert',
    category: 'Sustainable Farming',
    image: 'https://images.pexels.com/photos/4503821/pexels-photo-4503821.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: TrendingUp
  },
  {
    title: 'The Environmental Benefits of Coir Products',
    excerpt: 'Learn how switching to coir-based growing mediums contributes to environmental conservation and sustainable agriculture practices.',
    date: '2024-01-10',
    author: 'Environmental Scientist',
    category: 'Sustainability',
    image: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Leaf
  },
  {
    title: 'Best Practices for Using Grow Bags',
    excerpt: 'Expert tips and techniques for maximizing plant growth and health using our premium coir grow bags in various cultivation settings.',
    date: '2024-01-05',
    author: 'Horticulture Specialist',
    category: 'Growing Tips',
    image: 'https://images.pexels.com/photos/4503813/pexels-photo-4503813.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Sprout
  }
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Knowledge <span className="text-emerald-600">Hub</span>
          </h2>
          <div data-aos="fade-up" data-aos-delay="100" className="w-24 h-1 bg-emerald-600 mx-auto mb-8"></div>
          <p data-aos="fade-up" data-aos-delay="200" className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest insights on sustainable agriculture, coir products, and eco-friendly farming practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => {
            const IconComponent = post.icon;
            return (
              <article 
                key={post.title}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="group bg-white/20 backdrop-blur-md rounded-3xl overflow-hidden border border-white/30 hover:bg-white/30 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={`${post.title} - sustainable agriculture and coir products`}
                    loading="lazy"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600 rounded-full p-2">
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-600 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <button className="flex items-center space-x-2 text-emerald-600 font-semibold group-hover:text-emerald-700 transition-colors">
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Newsletter Signup */}
        <div data-aos="fade-up" className="text-center bg-white/20 backdrop-blur-md rounded-3xl p-12 border border-white/30">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Stay Updated with Latest Insights
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest articles on sustainable agriculture and coir product innovations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-white/50 backdrop-blur-sm border border-white/30 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;