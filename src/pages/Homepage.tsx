import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Home, TrendingUp, Shield, ChevronRight, Star } from 'lucide-react';

const Homepage = () => {
  const featuredProperties = [
    {
      id: 1,
      title: 'Airport Hills Apartment',
      price: '₵2,000,000',
      location: 'Airport Hills, Accra',
      bedrooms: 4,
      bathrooms: 6,
      area: '8,500 sq ft',
      image: 'https://apartments.com.gh/oc-content/plugins/blog/img/blog/406.jpg'
    },
    {
      id: 2,
      title: 'Penthouse in Cantonments',
      price: '₵8,500,000',
      location: 'Cantonments, Accra',
      bedrooms: 5,
      bathrooms: 7,
      area: '11,400 sq ft',
      image: 'https://res.cloudinary.com/deltaops/images/c_limit/f_auto,q_auto:best/v1694551812/Page-1-picture2/Page-1-picture2.png?_i=AA'
    },
    {
      id: 3,
      title: 'Luxury Suite in Labone',
      price: '₵6,300,000',
      location: 'Labone, Accra',
      bedrooms: 6,
      bathrooms: 8,
      area: '15,000 sq ft',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC53jgvTT_4z08MyqjjW5cVxrXw9sjFj32oA&s'
    }
  ];

  const services = [
    {
      icon: Home,
      title: 'Luxury Home Sales',
      description: 'Exclusive access to the finest properties in premium locations worldwide.'
    },
    {
      icon: TrendingUp,
      title: 'Investment Consulting',
      description: 'Strategic guidance for building a prestigious real estate portfolio.'
    },
    {
      icon: Shield,
      title: 'Concierge Services',
      description: 'White-glove service throughout your entire property acquisition journey.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1)'
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Your
            <span className="block text-gold-500">Dream Estate</span>
          </h1>
          <p className="font-poppins text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Exclusive access to the world's most prestigious properties, curated for discerning clientele.
          </p>
          <Link
            to="/listings"
            className="inline-flex items-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-poppins font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            View Luxury Listings
            <ChevronRight className="ml-2 w-5 h-5" />
          </Link>
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-full max-w-4xl mx-auto px-4 animate-slide-up">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter location"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Property Type</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent">
                  <option>All Types</option>
                  <option>House</option>
                  <option>Condo</option>
                  <option>Penthouse</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Price Range</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent">
                  <option>Any Price</option>
                  <option>$1M - $5M</option>
                  <option>$5M - $10M</option>
                  <option>$10M+</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-semibold transition-colors duration-200 flex items-center justify-center">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
              Featured Luxury Properties
            </h2>
            <p className="font-poppins text-xl text-gray-600 max-w-3xl mx-auto">
              Handpicked collection of the most exclusive properties currently available in premier markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-gold-500 text-white px-3 py-1 rounded-full font-poppins font-semibold text-sm">
                    Featured
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-primary-800 mb-2">
                    {property.title}
                  </h3>
                  <p className="font-poppins text-gray-600 mb-3">{property.location}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-playfair text-2xl font-bold text-gold-600">
                      {property.price}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 font-poppins mb-4">
                    <span>{property.bedrooms} Beds</span>
                    <span>{property.bathrooms} Baths</span>
                    <span>{property.area}</span>
                  </div>
                  <Link
                    to={`/property/${property.id}`}
                    className="block w-full text-center px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/listings"
              className="inline-flex items-center px-8 py-4 border-2 border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white rounded-lg font-poppins font-semibold transition-all duration-300"
            >
              View All Properties
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
              Exceptional Service Excellence
            </h2>
            <p className="font-poppins text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive suite of services ensures a seamless luxury real estate experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-shadow duration-300">
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-primary-800 mb-4">
                  {service.title}
                </h3>
                <p className="font-poppins text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            Client Success Stories
          </h2>
          <p className="font-poppins text-xl text-primary-200 mb-12 max-w-3xl mx-auto">
            Discover why discerning clients trust Meridian Estates with their most significant real estate investments.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gold-500 fill-current" />
              ))}
            </div>
            <blockquote className="font-poppins text-lg italic mb-6">
              "Meridian Estates exceeded every expectation. Their attention to detail and understanding of luxury properties is unmatched. They found us the perfect investment property in record time."
            </blockquote>
            <cite className="font-poppins font-semibold">
              - Victoria Sterling, Investment Portfolio Manager
            </cite>
          </div>

          <div className="mt-12">
            <Link
              to="/testimonials"
              className="inline-flex items-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-poppins font-semibold transition-all duration-300"
            >
              Read More Reviews
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;