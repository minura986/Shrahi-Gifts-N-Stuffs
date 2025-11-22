import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FacebookIcon, 
  InstagramIcon, 
  PhoneIcon, 
  MailIcon, 
  MapPinIcon, 
  VideoIcon, 
  MessageCircleIcon,
  ShoppingBagIcon
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Shrahi Store</h3>
            <p className="text-gray-400 mb-4">
              Your destination for unique gifts and stuffs. We deliver exceptional 
              shopping experiences directly to you.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61576180484183" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon size={24} />
              </a>
              <a 
                href="https://www.instagram.com/shrahi_gifts_n_stuffs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={24} />
              </a>
              <a 
                href="https://www.tiktok.com/@shrahi_gifts_n_stuffs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="TikTok"
              >
                {/* Using VideoIcon as generic for TikTok */}
                <VideoIcon size={24} />
              </a>
            </div>
          </div>

          {/* WhatsApp & Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Shop & Connect</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://www.whatsapp.com/catalog/94759543607" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-400 hover:text-green-400 transition-colors"
                >
                  <ShoppingBagIcon size={18} className="mr-2" />
                  Browse WhatsApp Catalog
                </a>
              </li>
              <li>
                <a 
                  href="https://whatsapp.com/channel/0029VazBDmwK0IBjbFjOsA2n" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-400 hover:text-green-400 transition-colors"
                >
                  <MessageCircleIcon size={18} className="mr-2" />
                  Join WhatsApp Channel
                </a>
              </li>
             
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">

              <li>
                <a href="/About" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPinIcon size={20} className="text-indigo-400 mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Sri Lanka
                </span>
              </li>
              <li className="flex items-center">
                <PhoneIcon size={20} className="text-indigo-400 mr-2 flex-shrink-0" />
                <span className="text-gray-400">+94 75 954 3607</span>
              </li>
              <li className="flex items-center">
                <MailIcon size={20} className="text-indigo-400 mr-2 flex-shrink-0" />
                <a href="mailto:shrahi.gifts@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  shrahi.gifts@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Shrahi Store. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;