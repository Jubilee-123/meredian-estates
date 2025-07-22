// import React from 'react';
import { Calendar, User, ArrowRight, TrendingUp, Home, DollarSign } from 'lucide-react';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: '2024 Luxury Real Estate Market Outlook: Trends Shaping High-End Properties',
    excerpt: 'As we move through 2024, the luxury real estate market continues to evolve with emerging trends that are reshaping how ultra-high-net-worth individuals approach property investments.',
    author: 'Victoria Meridian',
    date: 'March 15, 2024',
    readTime: '8 min read',
    category: 'Market Analysis',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1',
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: 'The Rise of Smart Luxury Homes: Technology Integration in High-End Properties',
      excerpt: 'Explore how cutting-edge technology is transforming luxury residences, from AI-powered home automation to sustainable energy solutions.',
      author: 'Alexandra Sterling',
      date: 'March 12, 2024',
      readTime: '6 min read',
      category: 'Technology',
      image: 'https://images.pexels.com/photos/276554/pexels-photo-276554.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    },
    {
      id: 3,
      title: 'Investment Strategies for Luxury Real Estate in 2024',
      excerpt: 'A comprehensive guide to building a diversified luxury property portfolio with insights from our investment specialists.',
      author: 'Marcus Wellington',
      date: 'March 10, 2024',
      readTime: '10 min read',
      category: 'Investment',
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    },
    {
      id: 4,
      title: 'International Luxury Markets: Opportunities in Europe and Asia',
      excerpt: 'Discover emerging luxury real estate markets across Europe and Asia, with exclusive insights into investment opportunities.',
      author: 'Isabella Cross',
      date: 'March 8, 2024',
      readTime: '7 min read',
      category: 'Global Markets',
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    },
    {
      id: 5,
      title: 'Sustainable Luxury: The Future of Eco-Conscious High-End Properties',
      excerpt: 'How sustainability is becoming a key factor in luxury real estate, driving both design innovation and investment returns.',
      author: 'Victoria Meridian',
      date: 'March 5, 2024',
      readTime: '5 min read',
      category: 'Sustainability',
      image: 'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    },
    {
      id: 6,
      title: 'The Art of Luxury Property Valuation: What Drives Premium Pricing',
      excerpt: 'Understanding the complex factors that determine luxury property values, from location prestige to architectural significance.',
      author: 'Alexandra Sterling',
      date: 'March 3, 2024',
      readTime: '9 min read',
      category: 'Valuation',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    },
    {
      id: 7,
      title: 'Beverly Hills vs. Manhattan: A Luxury Real Estate Comparison',
      excerpt: 'Comparative analysis of two premier luxury markets, examining investment potential, lifestyle benefits, and market dynamics.',
      author: 'Marcus Wellington',
      date: 'February 28, 2024',
      readTime: '8 min read',
      category: 'Market Comparison',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
    }
  ];

  const categories = [
    { name: 'Market Analysis', icon: TrendingUp, count: 15 },
    { name: 'Investment', icon: DollarSign, count: 12 },
    { name: 'Luxury Lifestyle', icon: Home, count: 8 },
    { name: 'Technology', icon: TrendingUp, count: 6 },
    { name: 'Global Markets', icon: TrendingUp, count: 10 }
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Market Analysis': 'bg-blue-100 text-blue-800',
      'Technology': 'bg-purple-100 text-purple-800',
      'Investment': 'bg-green-100 text-green-800',
      'Global Markets': 'bg-orange-100 text-orange-800',
      'Sustainability': 'bg-emerald-100 text-emerald-800',
      'Valuation': 'bg-yellow-100 text-yellow-800',
      'Market Comparison': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Luxury Real Estate Insights
          </h1>
          <p className="font-poppins text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto animate-slide-up">
            Expert analysis, market trends, and exclusive insights from the world of luxury real estate.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <div className="mb-16">
              <h2 className="font-playfair text-3xl font-bold text-primary-800 mb-8">
                Featured Article
              </h2>
              <article className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 animate-fade-in">
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-6 left-6">
                    <span className={`px-4 py-2 rounded-full text-sm font-poppins font-medium ${getCategoryColor(featuredPost.category)}`}>
                      {featuredPost.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-playfair text-3xl font-bold text-primary-800 mb-4 hover:text-gold-600 transition-colors duration-200">
                    {featuredPost.title}
                  </h3>
                  <p className="font-poppins text-gray-600 text-lg leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 font-poppins">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {featuredPost.date}
                      </div>
                      <span>{featuredPost.readTime}</span>
                    </div>
                    <button className="flex items-center text-gold-600 hover:text-gold-700 font-poppins font-medium transition-colors duration-200">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Recent Posts */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-primary-800 mb-8">
                Latest Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden animate-scale-in"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-poppins font-medium ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-playfair text-xl font-semibold text-primary-800 mb-3 hover:text-gold-600 transition-colors duration-200 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="font-poppins text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500 font-poppins">
                        <div className="flex items-center space-x-3">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.date}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="px-8 py-4 bg-white hover:bg-gray-50 border-2 border-primary-800 text-primary-800 rounded-lg font-poppins font-semibold transition-colors duration-200">
                Load More Articles
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 sticky top-24">
              <h3 className="font-playfair text-2xl font-semibold text-primary-800 mb-6">
                Categories
              </h3>
              <div className="space-y-3">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-left"
                  >
                    <div className="flex items-center">
                      <category.icon className="w-5 h-5 text-gold-600 mr-3" />
                      <span className="font-poppins text-gray-700">{category.name}</span>
                    </div>
                    <span className="font-poppins text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-primary-800 to-primary-900 rounded-2xl p-6 text-white">
              <h3 className="font-playfair text-2xl font-semibold mb-4">
                Stay Informed
              </h3>
              <p className="font-poppins text-primary-200 mb-6">
                Get exclusive market insights and luxury real estate trends delivered to your inbox.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm text-white placeholder-primary-200 border border-white/20 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-poppins font-semibold transition-colors duration-200"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;