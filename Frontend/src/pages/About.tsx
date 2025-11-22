import React from 'react';
import { Link } from 'react-router-dom';
import { GiftIcon, HeartIcon, GlobeIcon, ShieldCheckIcon } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-indigo-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-700 opacity-20 blur-3xl"></div>
          <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-purple-600 opacity-20 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Shrahi Store</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Your one-stop destination for unique gifts and everyday essentials. 
            Bringing joy to your doorstep, one package at a time.
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Our Team" 
              className="rounded-lg shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>
            <div className="w-20 h-1 bg-indigo-600 mb-6"></div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded with a passion for quality and uniqueness, <strong>Shrahi Store</strong> started 
              as a small idea to make gift-giving easier and more special. We believe that every 
              item tells a story, and we want to help you tell yours.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From trending electronics to heartwarming personalized gifts, our catalog is curated 
              with care. We are based in Sri Lanka but our vision is global—connecting people through 
              products that matter.
            </p>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Why Choose Us?</h2>
            <p className="text-gray-600 mt-4">We are committed to providing the best shopping experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                <GiftIcon size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Curated Gifts</h3>
              <p className="text-gray-600">Hand-picked items that are perfect for you and your loved ones.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
                <HeartIcon size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer First</h3>
              <p className="text-gray-600">Your satisfaction is our top priority. We love seeing you smile!</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                <ShieldCheckIcon size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Shopping</h3>
              <p className="text-gray-600">Safe payments and secure data protection for peace of mind.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <GlobeIcon size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-gray-600">Reliable shipping across Sri Lanka and beyond.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 text-center container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to start shopping?</h2>
        <Link 
          to="/" 
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-medium transition-colors duration-300 shadow-lg hover:shadow-xl"
        >
          Browse Collection
        </Link>
      </div>
    </div>
  );
};

export default About;