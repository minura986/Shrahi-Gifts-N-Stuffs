import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ShoppingCartIcon, TruckIcon, ShieldIcon, HeartIcon, MinusIcon, PlusIcon } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        // Fetch from your Backend API
        const response = await fetch(`http://localhost:8080/api/products/${id}`);
        
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
        } else {
          // Handle 404 or other errors
          console.error("Product not found in database");
          setProduct(null);
        }
      } catch (error) {
        console.error("Error connecting to backend:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (product && newQuantity > product.stock) return;
    setQuantity(newQuantity);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      navigate('/cart');
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-6">Sorry, the product you are looking for does not exist.</p>
        <button 
          onClick={() => navigate('/')} 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md transition-colors duration-300"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="md:w-1/2">
            <div className="h-96 md:h-[500px] relative bg-gray-100">
              <img 
                src={imageError || !product.image 
                  ? 'https://placehold.co/600x600?text=No+Image' 
                  : product.image
                }
                onError={() => setImageError(true)} 
                alt={product.name} 
                className="w-full h-full object-contain p-4" 
              />
              <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors duration-300">
                <HeartIcon size={20} className="text-gray-500 hover:text-red-500" />
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
            <div className="mb-4">
              <span className="text-sm text-indigo-600 font-medium capitalize px-3 py-1 bg-indigo-50 rounded-full">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 mt-4">{product.name}</h1>
            </div>

            <div className="mb-6 border-b border-gray-100 pb-6">
              <span className="text-3xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
              <div className="mt-4">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center mb-6">
                <span className="text-gray-700 mr-4 font-medium">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button 
                    onClick={() => handleQuantityChange(quantity - 1)} 
                    className="px-3 py-2 text-gray-600 hover:text-indigo-600 transition-colors hover:bg-gray-50" 
                    disabled={quantity <= 1}
                  >
                    <MinusIcon size={18} />
                  </button>
                  <span className="px-4 py-2 text-gray-800 border-l border-r border-gray-300 min-w-[40px] text-center font-medium">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => handleQuantityChange(quantity + 1)} 
                    className="px-3 py-2 text-gray-600 hover:text-indigo-600 transition-colors hover:bg-gray-50" 
                    disabled={quantity >= product.stock}
                  >
                    <PlusIcon size={18} />
                  </button>
                </div>
                <span className={`ml-4 text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? `${product.stock} items available` : 'Out of Stock'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:space-x-4 gap-3">
                <button 
                  onClick={handleAddToCart} 
                  disabled={product.stock === 0} 
                  className={`
                    flex-1 flex items-center justify-center px-8 py-3 rounded-full font-medium text-white shadow-lg transform transition-all duration-200 active:scale-95
                    ${product.stock === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/30'}
                  `}
                >
                  <ShoppingCartIcon size={20} className="mr-2" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button className="flex-1 px-8 py-3 border border-gray-300 rounded-full text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200">
                  Add to Wishlist
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-auto">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start">
                  <div className="p-2 bg-green-50 rounded-lg mr-3">
                    <TruckIcon size={20} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Free Shipping</h4>
                    <p className="text-sm text-gray-600">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 bg-blue-50 rounded-lg mr-3">
                    <ShieldIcon size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Secure Payment</h4>
                    <p className="text-sm text-gray-600">100% secure payment processing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;