import React from 'react';
import { Award, Users, TrendingUp, Heart, MapPin, Phone, Mail } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '$2.5B+', label: 'Sales Volume' },
    { number: '500+', label: 'Luxury Properties Sold' },
    { number: '98%', label: 'Client Satisfaction' }
  ];

  const team = [
    {
      name: 'Victoria Meridian',
      role: 'Founder & CEO',
      bio: 'With over 15 years in luxury real estate, Victoria has established Meridian Estates as the premier destination for high-net-worth property investments.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      phone: '+1 (555) 123-4567',
      email: 'victoria@meridianestate.com'
    },
    {
      name: 'Alexandra Sterling',
      role: 'Senior Luxury Specialist',
      bio: 'Alexandra specializes in Beverly Hills and Malibu estates, bringing unparalleled market knowledge and elite client service to every transaction.',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      phone: '+1 (555) 234-5678',
      email: 'alexandra@meridianestate.com'
    },
    {
      name: 'Marcus Wellington',
      role: 'Investment Properties Director',
      bio: 'Marcus leads our investment division, helping clients build exceptional portfolios with exclusive off-market opportunities and strategic acquisitions.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      phone: '+1 (555) 345-6789',
      email: 'marcus@meridianestate.com'
    },
    {
      name: 'Isabella Cross',
      role: 'International Properties',
      bio: 'Isabella manages our global portfolio, specializing in luxury properties across Europe, Asia, and the Caribbean for international clientele.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      phone: '+1 (555) 456-7890',
      email: 'isabella@meridianestate.com'
    }
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in every aspect of our service, from property curation to client relations.'
    },
    {
      icon: Users,
      title: 'Discretion',
      description: 'Privacy and confidentiality are paramount in all our dealings with high-profile clients and exclusive properties.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We leverage cutting-edge technology and market insights to provide superior real estate solutions.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Trust and transparency form the foundation of every relationship we build with our valued clients.'
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-800 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            About Meridian Estates
          </h1>
          <p className="font-poppins text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto animate-slide-up">
            Redefining luxury real estate through exceptional service, exclusive properties, and unparalleled expertise in the world's most prestigious markets.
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

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 font-poppins text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2008 by Victoria Meridian, Meridian Estates emerged from a vision to create an entirely new standard in luxury real estate services. What began as a boutique firm specializing in Beverly Hills properties has evolved into a globally recognized brand synonymous with excellence.
                </p>
                <p>
                  Our journey has been marked by a relentless commitment to understanding the unique needs of high-net-worth individuals and ultra-high-net-worth families. We don't just sell properties; we curate lifestyle experiences and create lasting legacies for our distinguished clientele.
                </p>
                <p>
                  Today, Meridian Estates represents some of the world's most exclusive properties, from Malibu oceanfront estates to Manhattan penthouses, each selected for its exceptional quality, location, and investment potential.
                </p>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <img
                src="https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
                alt="Luxury estate"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-500 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              Our Core Values
            </h2>
            <p className="font-poppins text-xl text-primary-200 max-w-3xl mx-auto">
              The principles that guide every interaction and drive our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl transition-shadow duration-300">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-semibold mb-4">
                  {value.title}
                </h3>
                <p className="font-poppins text-primary-200 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
              Meet Our Expert Team
            </h2>
            <p className="font-poppins text-xl text-gray-600 max-w-3xl mx-auto">
              Our accomplished professionals bring decades of combined experience in luxury real estate, investment strategy, and client service excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-primary-800 mb-2">
                    {member.name}
                  </h3>
                  <p className="font-poppins text-gold-600 font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="font-poppins text-gray-600 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  <div className="space-y-2">
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center text-sm text-gray-600 hover:text-gold-600 transition-colors"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {member.phone}
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center text-sm text-gray-600 hover:text-gold-600 transition-colors"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      {member.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800 mb-6">
            Begin Your Luxury Real Estate Journey
          </h2>
          <p className="font-poppins text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the Meridian difference. Let our team of experts guide you to your perfect luxury property investment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-semibold transition-colors duration-200"
            >
              Schedule Consultation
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

export default About;