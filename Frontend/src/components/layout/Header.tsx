import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon, LogOutIcon, LayoutDashboardIcon } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="/logo.png" 
            alt="ShopEase Logo" 
            className="h-10 w-auto object-contain" 
          />
          <span className="text-2xl font-bold text-indigo-600 group-hover:text-indigo-700 transition-colors">
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
            Home
          </Link>
          
          {/* NEW: About Link */}
          <Link to="/about" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
            About
          </Link>
          
          {/* Categories Dropdown */}
          <div className="relative group h-full py-2">
            <button className="text-gray-700 hover:text-indigo-600 transition-colors font-medium flex items-center">
              Categories
            </button>
            {/* Dropdown Content */}
            <div className="absolute left-0 top-full mt-0 w-48 bg-white shadow-lg rounded-md py-2 hidden group-hover:block border border-gray-100">
              <Link to="/?category=electronics" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                Electronics
              </Link>
              <Link to="/?category=clothing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                Clothing
              </Link>
              <Link to="/?category=accessories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                Accessories
              </Link>
              <Link to="/?category=home" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                Home
              </Link>
              <Link to="/?category=sports" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                Sports
              </Link>
            </div>
          </div>
        </nav>

        {/* Right Side Icons */}
        <div className="flex items-center space-x-6">
          {/* Cart Icon */}
          <Link to="/cart" className="relative text-gray-700 hover:text-indigo-600 transition-colors">
            <ShoppingCartIcon size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User Profile / Login */}
          {user ? (
            <div className="relative group py-2 hidden md:block">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                   {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon size={16}/>}
                </div>
                <span className="font-medium max-w-[100px] truncate">{user.name}</span>
              </button>
              
              {/* User Dropdown */}
              <div className="absolute right-0 top-full mt-0 w-56 bg-white shadow-lg rounded-md py-2 hidden group-hover:block border border-gray-100">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                
                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                  My Profile
                </Link>
                
                {user.role === 'admin' && (
                  <Link to="/admin" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                    <LayoutDashboardIcon size={16} className="mr-2" />
                    Admin Dashboard
                  </Link>
                )}
                
                <button onClick={handleLogout} className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                  <LogOutIcon size={16} className="mr-2" />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="hidden md:flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors font-medium">
              <UserIcon size={22} />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-700 hover:text-indigo-600 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 z-40">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link to="/" className="block py-2 text-gray-700 font-medium border-b border-gray-50" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            
            {/* NEW: Mobile About Link */}
            <Link to="/about" className="block py-2 text-gray-700 font-medium border-b border-gray-50" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
            
            <div className="py-2">
              <p className="font-semibold text-gray-900 mb-2">Categories</p>
              <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                <Link to="/?category=electronics" className="block text-gray-600 hover:text-indigo-600" onClick={() => setMobileMenuOpen(false)}>Electronics</Link>
                <Link to="/?category=clothing" className="block text-gray-600 hover:text-indigo-600" onClick={() => setMobileMenuOpen(false)}>Clothing</Link>
                <Link to="/?category=accessories" className="block text-gray-600 hover:text-indigo-600" onClick={() => setMobileMenuOpen(false)}>Accessories</Link>
              </div>
            </div>

            {user ? (
              <div className="pt-4 border-t border-gray-100">
                 <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                 </div>
                 <Link to="/profile" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>My Profile</Link>
                 {user.role === 'admin' && (
                    <Link to="/admin" className="block py-2 text-indigo-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Admin Dashboard</Link>
                 )}
                 <button onClick={handleLogout} className="block w-full text-left py-2 text-red-600">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="block w-full text-center bg-indigo-600 text-white py-3 rounded-md font-medium mt-4" onClick={() => setMobileMenuOpen(false)}>
                Sign In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;