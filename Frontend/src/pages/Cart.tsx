import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import { ShoppingBagIcon, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
const Cart: React.FC = () => {
  const {
    items,
    totalPrice,
    clearCart
  } = useCart();
  const navigate = useNavigate();
  const handleContinueShopping = () => {
    navigate('/');
  };
  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };
  if (items.length === 0) {
    return <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-lg w-full">
          <div className="flex justify-center mb-4">
            <ShoppingBagIcon size={64} className="text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <button onClick={handleContinueShopping} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md transition-colors duration-300">
            Start Shopping
          </button>
        </div>
      </div>;
  }
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Your Shopping Cart
      </h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="border-b border-gray-200 pb-4 mb-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">
                  Items ({items.length})
                </h2>
                <button onClick={() => clearCart()} className="text-red-500 hover:text-red-700 transition-colors duration-300 text-sm">
                  Clear Cart
                </button>
              </div>
            </div>
            <div className="space-y-0">
              {items.map(item => <CartItem key={item.productId} item={item} />)}
            </div>
            <div className="mt-6 flex justify-between">
              <button onClick={handleContinueShopping} className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors duration-300">
                <ArrowLeftIcon size={16} className="mr-2" />
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{totalPrice >= 50 ? 'Free' : '$4.99'}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${(totalPrice * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-indigo-600">
                    $
                    {(totalPrice + (totalPrice >= 50 ? 0 : 4.99) + totalPrice * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={handleProceedToCheckout} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-md font-medium flex items-center justify-center transition-colors duration-300">
              Proceed to Checkout
              <ArrowRightIcon size={16} className="ml-2" />
            </button>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Free shipping on orders over $50
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default Cart;