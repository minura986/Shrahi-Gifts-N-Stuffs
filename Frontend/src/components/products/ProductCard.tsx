import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, EyeIcon } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product
}) => {
  const {
    addToCart
  } = useCart();
  
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 relative">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img 
          src={imageError || !product.image 
            ? 'https://placehold.co/600x400?text=No+Image' 
            : product.image
          } 
          alt={product.name} 
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        
        {/* Overlay Buttons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
          
          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full flex items-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg font-medium"
          >
            <ShoppingCartIcon size={18} className="mr-2" />
            Add to Cart
          </button>

          {/* View Product Button */}
          <Link 
            to={`/product/${product.id}`}
            className="bg-white hover:bg-gray-100 text-gray-900 py-2 px-6 rounded-full flex items-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-lg font-medium delay-75"
          >
            <EyeIcon size={18} className="mr-2" />
            View Details
          </Link>

        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors duration-300 truncate">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-indigo-600">
            ${product.price.toFixed(2)}
          </span>
          <span className={`text-sm ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-orange-500' : 'text-red-600'}`}>
            {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;