import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon, ShoppingBagIcon } from 'lucide-react';
const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();
  const orderNumber = `ORD-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
  return <div className="container mx-auto px-4 py-12 flex flex-col items-center">
      <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-lg w-full">
        <div className="flex justify-center mb-4">
          <CheckCircleIcon size={64} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Order Placed Successfully!
        </h2>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been received and is being
          processed.
        </p>
        <div className="bg-gray-50 rounded-md p-4 mb-6">
          <p className="text-sm text-gray-500">Order Number</p>
          <p className="text-lg font-medium text-gray-800">{orderNumber}</p>
        </div>
        <div className="space-y-4">
          <button onClick={() => navigate('/profile')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-md font-medium transition-colors duration-300">
            View Order Status
          </button>
          <button onClick={() => navigate('/')} className="w-full bg-white border border-gray-300 hover:border-gray-400 text-gray-700 py-3 rounded-md font-medium transition-colors duration-300 flex items-center justify-center">
            <ShoppingBagIcon size={18} className="mr-2" />
            Continue Shopping
          </button>
        </div>
      </div>
    </div>;
};
export default OrderSuccess;