import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../utils/mockData';
import { CreditCardIcon, LockIcon } from 'lucide-react';
const Checkout: React.FC = () => {
  const {
    items,
    totalPrice,
    clearCart
  } = useCart();
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States'
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setShippingAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setPaymentInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsProcessing(true);
    // Simulate payment processing delay
    setTimeout(() => {
      try {
        // Create order
        createOrder({
          userId: user.id,
          items: items,
          totalAmount: calculateTotal(),
          status: 'pending',
          shippingAddress,
          paymentMethod
        });
        // Clear cart and redirect to success page
        clearCart();
        navigate('/order-success');
      } catch (error) {
        console.error('Error processing order:', error);
        setIsProcessing(false);
      }
    }, 1500);
  };
  const calculateSubtotal = () => {
    return totalPrice;
  };
  const calculateShipping = () => {
    return totalPrice >= 50 ? 0 : 4.99;
  };
  const calculateTax = () => {
    return totalPrice * 0.08;
  };
  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping() + calculateTax();
  };
  if (items.length === 0) {
    navigate('/cart');
    return null;
  }
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
        {/* Left Column - Forms */}
        <div className="lg:w-2/3 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Shipping Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input type="text" name="fullName" value={shippingAddress.fullName} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Street Address
                </label>
                <input type="text" name="street" value={shippingAddress.street} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  City
                </label>
                <input type="text" name="city" value={shippingAddress.city} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  State / Province
                </label>
                <input type="text" name="state" value={shippingAddress.state} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Postal Code
                </label>
                <input type="text" name="postalCode" value={shippingAddress.postalCode} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Country
                </label>
                <select name="country" value={shippingAddress.country} onChange={handleShippingChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
            </div>
          </div>
          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Payment Method
            </h2>
            <div className="space-y-4 mb-6">
              <div className="flex items-center">
                <input type="radio" id="credit-card" name="paymentMethod" value="credit-card" checked={paymentMethod === 'credit-card'} onChange={() => setPaymentMethod('credit-card')} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor="credit-card" className="ml-2 text-gray-700 flex items-center">
                  <CreditCardIcon size={20} className="mr-2" />
                  Credit / Debit Card
                </label>
              </div>
              <div className="flex items-center">
                <input type="radio" id="paypal" name="paymentMethod" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor="paypal" className="ml-2 text-gray-700">
                  PayPal
                </label>
              </div>
            </div>
            {paymentMethod === 'credit-card' && <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-800">
                    Card Details
                  </h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <LockIcon size={14} className="mr-1" />
                    Secure Payment
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Card Number
                    </label>
                    <input type="text" name="cardNumber" value={paymentInfo.cardNumber} onChange={handlePaymentChange} placeholder="1234 5678 9012 3456" required={paymentMethod === 'credit-card'} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Name on Card
                    </label>
                    <input type="text" name="cardName" value={paymentInfo.cardName} onChange={handlePaymentChange} required={paymentMethod === 'credit-card'} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Expiry Date
                    </label>
                    <input type="text" name="expiryDate" value={paymentInfo.expiryDate} onChange={handlePaymentChange} placeholder="MM/YY" required={paymentMethod === 'credit-card'} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      CVV
                    </label>
                    <input type="text" name="cvv" value={paymentInfo.cvv} onChange={handlePaymentChange} placeholder="123" required={paymentMethod === 'credit-card'} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Note: This is a demo site. No actual payment will be
                  processed.
                </p>
              </div>}
            {paymentMethod === 'paypal' && <div className="border-t border-gray-200 pt-4">
                <p className="text-gray-700 mb-4">
                  You will be redirected to PayPal to complete your payment.
                </p>
                <p className="text-sm text-gray-500">
                  Note: This is a demo site. No actual payment will be
                  processed.
                </p>
              </div>}
          </div>
        </div>
        {/* Right Column - Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Order Summary
            </h2>
            <div className="max-h-60 overflow-auto mb-4">
              {items.map(item => <div key={item.productId} className="flex items-center py-3 border-b border-gray-200 last:border-b-0">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="ml-4 flex-grow">
                    <h3 className="text-sm text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>)}
            </div>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>
                  {calculateShipping() === 0 ? 'Free' : `$${calculateShipping().toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${calculateTax().toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-indigo-600">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            <button type="submit" disabled={isProcessing} className={`
                w-full py-3 rounded-md font-medium text-white
                ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 transition-colors duration-300'}
                flex items-center justify-center
              `}>
              {isProcessing ? <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                  Processing...
                </> : `Place Order - $${calculateTotal().toFixed(2)}`}
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">
              By placing your order, you agree to our Terms of Service and
              Privacy Policy
            </p>
          </div>
        </div>
      </form>
    </div>;
};
export default Checkout;