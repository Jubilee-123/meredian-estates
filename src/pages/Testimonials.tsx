import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Victoria Sterling',
      role: 'Investment Portfolio Manager',
      location: 'Beverly Hills, CA',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'Meridian Estates exceeded every expectation. Their attention to detail and understanding of luxury properties is unmatched. They found us the perfect investment property in record time and negotiated terms that exceeded our projections.',
      propertyPurchased: 'Malibu Oceanfront Estate - $18.9M',
      purchaseDate: 'March 2024'
    },
    {
      id: 2,
      name: 'James Rothschild',
      role: 'Tech Entrepreneur',
      location: 'Manhattan, NY',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'Working with Meridian Estates was an absolute pleasure. Their team understands the unique needs of high-net-worth individuals and provides a level of discretion and professionalism that is rare in today\'s market.',
      propertyPurchased: 'Manhattan Penthouse Suite - $25M',
      purchaseDate: 'January 2024'
    },
    {
      id: 3,
      name: 'Elena Vasquez',
      role: 'Real Estate Investor',
      location: 'Miami, FL',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'I\'ve worked with many luxury real estate firms, but none compare to Meridian Estates. Their market insights are invaluable, and they consistently deliver exclusive opportunities that aren\'t available elsewhere.',
      propertyPurchased: 'Multiple Investment Properties - $45M Portfolio',
      purchaseDate: 'Ongoing since 2023'
    },
    {
      id: 4,
      name: 'Alexander Chen',
      role: 'Private Equity Executive',
      location: 'San Francisco, CA',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'The Meridian team\'s expertise in international luxury markets is exceptional. They helped me acquire properties in three different countries with seamless coordination and unparalleled service.',
      propertyPurchased: 'International Portfolio - $75M',
      purchaseDate: 'December 2023'
    },
    {
      id: 5,
      name: 'Sophia Hamilton',
      role: 'Investment Banker',
      location: 'Greenwich, CT',
      rating: 5,
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'Meridian Estates doesn\'t just find properties; they understand your lifestyle and investment goals. Their concierge approach to luxury real estate is truly best-in-class.',
      propertyPurchased: 'Greenwich Estate - $12.5M',
      purchaseDate: 'February 2024'
    },
    {
      id: 6,
      name: 'Marcus Thompson',
      role: 'Hedge Fund Manager',
      location: 'Aspen, CO',
      rating: 5,
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      testimonial: 'The level of market analysis and due diligence provided by Meridian Estates is institutional-grade. They treat every transaction with the sophistication it deserves.',
      propertyPurchased: 'Aspen Mountain Chalet - $9.8M',
      purchaseDate: 'November 2023'
    }
  ];

  const stats = [
    { number: '98%', label: 'Client Satisfaction Rate' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '500+', label: 'Successful Transactions' },
    { number: '95%', label: 'Repeat Clients' }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-gold-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Client Success Stories
          </h1>
          <p className="font-poppins text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto animate-slide-up">
            Discover why discerning clients trust Meridian Estates with their most significant real estate investments.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="font-playfair text-4xl md:text-5xl font-bold text-gold-600 mb-2">
                  {stat.number}
                </div>
                <div className="font-poppins text-gray-600 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
              What Our Clients Say
            </h2>
            <p className="font-poppins text-xl text-gray-600 max-w-3xl mx-auto">
              Read authentic reviews from our distinguished clientele who have experienced the Meridian difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 p-8 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Quote Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center mb-6">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Text */}
                <blockquote className="font-poppins text-gray-600 text-center mb-8 leading-relaxed italic">
                  "{testimonial.testimonial}"
                </blockquote>

                {/* Client Info */}
                <div className="text-center border-t border-gray-200 pt-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="font-playfair text-xl font-semibold text-primary-800 mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="font-poppins text-gold-600 font-medium mb-1">
                    {testimonial.role}
                  </p>
                  <p className="font-poppins text-gray-500 text-sm mb-4">
                    {testimonial.location}
                  </p>

                  {/* Purchase Details */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-poppins text-sm font-medium text-primary-800 mb-1">
                      Property Purchased:
                    </p>
                    <p className="font-poppins text-sm text-gray-600 mb-2">
                      {testimonial.propertyPurchased}
                    </p>
                    <p className="font-poppins text-xs text-gray-500">
                      {testimonial.purchaseDate}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center">
              <Quote className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <div className="flex justify-center mb-8">
            {renderStars(5)}
          </div>
          
          <blockquote className="font-poppins text-2xl md:text-3xl italic leading-relaxed mb-8">
            "Meridian Estates has redefined what it means to provide luxury real estate services. Their team's expertise, discretion, and commitment to excellence make them the only choice for serious luxury property investments."
          </blockquote>
          
          <cite className="font-playfair text-xl font-semibold">
            - Richard Sterling, Private Family Office
          </cite>
          <p className="font-poppins text-primary-200 mt-2">
            $150M+ Portfolio Manager
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
            Ready to Join Our Success Stories?
          </h2>
          <p className="font-poppins text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the exceptional service that has earned us the trust of the world's most discerning property investors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-semibold transition-colors duration-200"
            >
              Start Your Journey
            </a>
            <a
              href="/listings"
              className="px-8 py-4 border-2 border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white rounded-lg font-poppins font-semibold transition-all duration-200"
            >
              View Properties
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;