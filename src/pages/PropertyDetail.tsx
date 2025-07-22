import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Car, Calendar, Phone, Mail, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const PropertyDetail = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  // Mock property data
  const property = {
    id: 1,
    title: 'Airport Hills Apartment',
    price: 2000000,
    location: 'Airport Hills, Accra',
    bedrooms: 4,
    bathrooms: 6,
    area: 8500,
    parking: 4,
    type: 'Apartment',
    yearBuilt: 2020,
    description: 'This stunning apartment represents the pinnacle of luxury living in Airport Hills. Situated on a prime lot with panoramic city views, this architectural masterpiece features clean lines, floor-to-ceiling windows, and an open-concept design that seamlessly blends indoor and outdoor living. The property boasts premium finishes throughout, including Italian marble, custom millwork, and state-of-the-art smart home technology.',
    features: [
      'Infinity edge pool and spa',
      'Gourmet chef\'s kitchen with premium appliances',
      'Wine cellar with climate control',
      'Home theater with Dolby Atmos sound',
      'Fitness center and spa',
      'Smart home automation system',
      'Security system with 24/7 monitoring',
      'Three-car garage with EV charging',
      'Panoramic city and ocean views',
      'Private guest suite with separate entrance'
    ],
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1',
      'https://images.pexels.com/photos/276554/pexels-photo-276554.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1',
      'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1',
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1',
      'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1'
    ],
    videoTourUrl: 'https://www.youtube.com/watch?v=pcTyfzwHrqs',
    agent: {
      name: 'Alexandra Sterling',
      title: 'Senior Luxury Real Estate Specialist',
      phone: '+1 (555) 123-4567',
      email: 'alexandra@meridianestate.com',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1'
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking form submitted:', formData);
    setShowBookingForm(false);
    setFormData({ name: '', email: '', phone: '', date: '', time: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Image Gallery */}
      <div className="relative h-96 md:h-[600px] overflow-hidden">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full font-poppins text-sm backdrop-blur-sm">
          {currentImageIndex + 1} of {property.images.length}
        </div>

        {/* Video Tour Button */}
        <button className="absolute bottom-4 right-4 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-lg font-poppins font-semibold transition-colors duration-200 flex items-center">
          <Play className="w-5 h-5 mr-2" />
          Virtual Tour
        </button>
      </div>

      {/* Thumbnail Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex space-x-2 overflow-x-auto">
          {property.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === currentImageIndex ? 'border-gold-500' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Property Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary-800">
                  {property.title}
                </h1>
                <span className="font-playfair text-3xl font-bold text-gold-600">
                  {formatPrice(property.price)}
                </span>
              </div>
              <div className="flex items-center text-gray-600 mb-6">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="font-poppins text-lg">{property.location}</span>
              </div>
              
              {/* Property Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <Bed className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <div className="font-poppins font-semibold text-primary-800">{property.bedrooms}</div>
                  <div className="font-poppins text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <Bath className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <div className="font-poppins font-semibold text-primary-800">{property.bathrooms}</div>
                  <div className="font-poppins text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <Square className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <div className="font-poppins font-semibold text-primary-800">{property.area.toLocaleString()}</div>
                  <div className="font-poppins text-sm text-gray-600">Sq Ft</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <Car className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <div className="font-poppins font-semibold text-primary-800">{property.parking}</div>
                  <div className="font-poppins text-sm text-gray-600">Parking</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="font-playfair text-3xl font-semibold text-primary-800 mb-4">
                Property Description
              </h2>
              <p className="font-poppins text-gray-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="font-playfair text-3xl font-semibold text-primary-800 mb-6">
                Luxury Features & Amenities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center font-poppins text-gray-600">
                    <div className="w-2 h-2 bg-gold-500 rounded-full mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Video Tour */}
            <div className="mb-8">
              <h2 className="font-playfair text-3xl font-semibold text-primary-800 mb-6">
                Virtual Property Tour
              </h2>
              <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden bg-gray-100">
                <iframe
                  src={property.videoTourUrl}
                  title="Property Virtual Tour"
                  className="w-full h-full"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Agent Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg mb-8 sticky top-24">
              <div className="text-center mb-6">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-playfair text-xl font-semibold text-primary-800">
                  {property.agent.name}
                </h3>
                <p className="font-poppins text-gray-600 text-sm">
                  {property.agent.title}
                </p>
              </div>
              
              <div className="space-y-4 mb-6">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center justify-center w-full px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Agent
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center justify-center w-full px-6 py-3 border-2 border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white rounded-lg font-poppins font-medium transition-all duration-200"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Agent
                </a>
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="flex items-center justify-center w-full px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Viewing
                </button>
              </div>

              <div className="text-center">
                <p className="font-poppins text-sm text-gray-500">
                  Response time: Within 1 hour
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <h3 className="font-playfair text-2xl font-bold text-primary-800 mb-6">
              Schedule Property Viewing
            </h3>
            
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block font-poppins font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block font-poppins font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block font-poppins font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">Time</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block font-poppins font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  placeholder="Any specific requirements or questions..."
                ></textarea>
              </div>
              
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-poppins font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
                >
                  Book Viewing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetail;