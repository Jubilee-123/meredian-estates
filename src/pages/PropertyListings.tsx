import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin, Bed, Bath, Square } from 'lucide-react';

const PropertyListings = () => {
  const [filters, setFilters] = useState({
    location: '',
    priceRange: '',
    propertyType: '',
    bedrooms: '',
    sortBy: 'price-desc'
  });

  const [showFilters, setShowFilters] = useState(false);

  const properties = [
    {
      id: 1,
      title: 'Beverly Hills Contemporary Villa',
      price: 12500000,
      location: 'Beverly Hills, CA',
      bedrooms: 6,
      bathrooms: 8,
      area: 8500,
      type: 'House',
      featured: true,
      images: [
        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/276554/pexels-photo-276554.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    },
    {
      id: 2,
      title: 'Malibu Oceanfront Estate',
      price: 18900000,
      location: 'Malibu, CA',
      bedrooms: 7,
      bathrooms: 9,
      area: 12000,
      type: 'House',
      featured: true,
      images: [
        'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    },
    {
      id: 3,
      title: 'Manhattan Penthouse Suite',
      price: 25000000,
      location: 'Manhattan, NY',
      bedrooms: 4,
      bathrooms: 5,
      area: 6800,
      type: 'Penthouse',
      featured: true,
      images: [
        'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    },
    {
      id: 4,
      title: 'Aspen Mountain Chalet',
      price: 9800000,
      location: 'Aspen, CO',
      bedrooms: 5,
      bathrooms: 6,
      area: 7200,
      type: 'House',
      featured: false,
      images: [
        'https://images.pexels.com/photos/358636/pexels-photo-358636.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    },
    {
      id: 5,
      title: 'Miami Beach Luxury Condo',
      price: 6500000,
      location: 'Miami Beach, FL',
      bedrooms: 3,
      bathrooms: 4,
      area: 4200,
      type: 'Condo',
      featured: false,
      images: [
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    },
    {
      id: 6,
      title: 'Napa Valley Wine Estate',
      price: 15200000,
      location: 'Napa Valley, CA',
      bedrooms: 8,
      bathrooms: 10,
      area: 15000,
      type: 'Estate',
      featured: false,
      images: [
        'https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ]
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      {/* Header */}
      <div className="bg-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Luxury Property Listings
          </h1>
          <p className="font-poppins text-xl text-primary-200">
            Discover exceptional properties in the world's most prestigious locations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by location, property name, or features..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
            >
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200 animate-slide-up">
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Price Range</label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  value={filters.priceRange}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                >
                  <option value="">Any Price</option>
                  <option value="0-5000000">Under $5M</option>
                  <option value="5000000-10000000">$5M - $10M</option>
                  <option value="10000000-20000000">$10M - $20M</option>
                  <option value="20000000-999999999">$20M+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Property Type</label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  value={filters.propertyType}
                  onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="House">House</option>
                  <option value="Condo">Condo</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Estate">Estate</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Bedrooms</label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  value={filters.bedrooms}
                  onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-poppins font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="price-desc">Price: High to Low</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="newest">Newest Listed</option>
                  <option value="area-desc">Largest First</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-8">
          <p className="font-poppins text-gray-600">
            Showing {properties.length} luxury properties
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                {property.featured && (
                  <div className="absolute top-4 left-4 bg-gold-500 text-white px-3 py-1 rounded-full font-poppins font-semibold text-sm">
                    Featured
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full font-poppins font-semibold text-sm backdrop-blur-sm">
                  {property.type}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-playfair text-2xl font-semibold text-primary-800 flex-1">
                    {property.title}
                  </h3>
                  <span className="font-playfair text-2xl font-bold text-gold-600 ml-4">
                    {formatPrice(property.price)}
                  </span>
                </div>
                
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="font-poppins">{property.location}</span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Bed className="w-4 h-4 mr-2" />
                    <span className="font-poppins text-sm">{property.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Bath className="w-4 h-4 mr-2" />
                    <span className="font-poppins text-sm">{property.bathrooms} Baths</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Square className="w-4 h-4 mr-2" />
                    <span className="font-poppins text-sm">{property.area.toLocaleString()} sq ft</span>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Link
                    to={`/property/${property.id}`}
                    className="flex-1 text-center px-6 py-3 bg-primary-800 hover:bg-primary-700 text-white rounded-lg font-poppins font-medium transition-colors duration-200"
                  >
                    View Details
                  </Link>
                  <button className="px-6 py-3 border-2 border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white rounded-lg font-poppins font-medium transition-all duration-200">
                    Schedule Tour
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-white hover:bg-gray-50 border-2 border-primary-800 text-primary-800 rounded-lg font-poppins font-semibold transition-colors duration-200">
            Load More Properties
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyListings;