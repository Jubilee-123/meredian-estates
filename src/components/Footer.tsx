import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="bg-primary-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-primary-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-playfair text-3xl font-bold mb-4">
            Stay Updated with Luxury Listings
          </h3>
          <p className="font-poppins text-primary-200 mb-8 max-w-2xl mx-auto">
            Be the first to know about exclusive properties and market insights from our luxury real estate experts.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 rounded-l-lg bg-white text-primary-800 placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gold-500 hover:bg-gold-600 rounded-r-lg transition-colors duration-200 flex items-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="font-playfair text-2xl font-bold">Meridian Estates</span>
              </div>
              <p className="font-poppins text-primary-200 mb-6 max-w-md">
                Connecting discerning clients with exceptional luxury properties. 
                Your gateway to premier real estate investments and dream homes.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gold-500" />
                  <span className="font-poppins">+233 54 874 2105</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gold-500" />
                  <span className="font-poppins">info@meridianestate.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gold-500" />
                  <span className="font-poppins">123 Bricksworth Lane, Osu Oxford St.</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-playfair text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3 font-poppins">
                <li><Link to="/listings" className="text-primary-200 hover:text-gold-500 transition-colors">Property Listings</Link></li>
                <li><Link to="/about" className="text-primary-200 hover:text-gold-500 transition-colors">About Us</Link></li>
                <li><Link to="/testimonials" className="text-primary-200 hover:text-gold-500 transition-colors">Client Reviews</Link></li>
                <li><Link to="/blog" className="text-primary-200 hover:text-gold-500 transition-colors">Market Insights</Link></li>
                <li><Link to="/contact" className="text-primary-200 hover:text-gold-500 transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-playfair text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3 font-poppins">
                <li><span className="text-primary-200">Luxury Home Sales</span></li>
                <li><span className="text-primary-200">Investment Properties</span></li>
                <li><span className="text-primary-200">Property Management</span></li>
                <li><span className="text-primary-200">Market Analysis</span></li>
                <li><span className="text-primary-200">Concierge Services</span></li>
              </ul>
            </div>
          </div>

          {/* Social Links & Copyright */}
          <div className="border-t border-primary-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href="#" className="text-primary-200 hover:text-gold-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-primary-200 hover:text-gold-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-primary-200 hover:text-gold-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-primary-200 hover:text-gold-500 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <p className="font-poppins text-primary-200 text-center md:text-right">
              © 2025 Meridian Estates. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;