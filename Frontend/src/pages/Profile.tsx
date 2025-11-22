import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getOrdersByUserId } from '../utils/mockData';
import { Order } from '../types';
import { PackageIcon, TruckIcon, CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
const Profile: React.FC = () => {
  const {
    user
  } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState('orders');
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (user) {
      const fetchedOrders = getOrdersByUserId(user.id);
      setOrders(fetchedOrders);
      setIsLoading(false);
    }
  }, [user]);
  const getOrderStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <PackageIcon size={20} className="text-yellow-500" />;
      case 'processing':
        return <PackageIcon size={20} className="text-blue-500" />;
      case 'shipped':
        return <TruckIcon size={20} className="text-indigo-500" />;
      case 'delivered':
        return <CheckCircleIcon size={20} className="text-green-500" />;
      case 'cancelled':
        return <AlertCircleIcon size={20} className="text-red-500" />;
      default:
        return <PackageIcon size={20} className="text-gray-500" />;
    }
  };
  const getOrderStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'processing':
        return 'Processing';
      case 'shipped':
        return 'Shipped';
      case 'delivered':
        return 'Delivered';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  };
  const getOrderStatusClass = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-indigo-100 text-indigo-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  if (!user) return null;
  if (isLoading) {
    return <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>;
  }
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Account</h1>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center space-x-4">
              <div className="bg-indigo-100 rounded-full p-3">
                <span className="text-xl font-bold text-indigo-600">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {user.name}
                </h2>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <button className={`w-full text-left px-6 py-4 border-l-4 ${activeTab === 'orders' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-transparent hover:bg-gray-50'}`} onClick={() => setActiveTab('orders')}>
              Orders
            </button>
            <button className={`w-full text-left px-6 py-4 border-l-4 ${activeTab === 'profile' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-transparent hover:bg-gray-50'}`} onClick={() => setActiveTab('profile')}>
              Profile Details
            </button>
            <button className={`w-full text-left px-6 py-4 border-l-4 ${activeTab === 'addresses' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-transparent hover:bg-gray-50'}`} onClick={() => setActiveTab('addresses')}>
              Addresses
            </button>
          </div>
        </div>
        {/* Main content */}
        <div className="flex-grow">
          {activeTab === 'orders' && <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                My Orders
              </h2>
              {orders.length === 0 ? <div className="text-center py-8">
                  <PackageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">
                    No orders yet
                  </h3>
                  <p className="text-gray-500">
                    You haven't placed any orders yet. Start shopping to see
                    your orders here.
                  </p>
                </div> : <div className="space-y-6">
                  {orders.map(order => <div key={order.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                        <div>
                          <p className="text-sm text-gray-500">
                            Order #{order.id.split('-')[1]}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="mt-2 sm:mt-0 flex items-center">
                          {getOrderStatusIcon(order.status)}
                          <span className={`ml-2 px-3 py-1 text-xs rounded-full ${getOrderStatusClass(order.status)}`}>
                            {getOrderStatusText(order.status)}
                          </span>
                        </div>
                      </div>
                      <div className="px-6 py-4">
                        <div className="space-y-4">
                          {order.items.map(item => <div key={item.productId} className="flex items-center">
                              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                              </div>
                              <div className="ml-4 flex-grow">
                                <h3 className="text-sm text-gray-800">
                                  {item.name}
                                </h3>
                                <p className="text-sm text-gray-500">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <p className="text-sm font-medium text-gray-900">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>)}
                        </div>
                      </div>
                      <div className="border-t border-gray-200 px-6 py-4 flex justify-between items-center">
                        <p className="text-sm text-gray-500">
                          {order.items.reduce((total, item) => total + item.quantity, 0)}{' '}
                          items
                        </p>
                        <p className="text-lg font-semibold text-indigo-600">
                          Total: ${order.totalAmount.toFixed(2)}
                        </p>
                      </div>
                    </div>)}
                </div>}
            </div>}
          {activeTab === 'profile' && <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Profile Details
              </h2>
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <input type="text" defaultValue={user.name} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input type="email" defaultValue={user.email} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input type="tel" placeholder="Enter your phone number" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">
                    Change Password
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2">
                        Current Password
                      </label>
                      <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-2">
                          New Password
                        </label>
                        <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                      </div>
                      <div>
                        <label className="block text-gray-700 text-sm font-medium mb-2">
                          Confirm New Password
                        </label>
                        <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button type="button" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-300">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>}
          {activeTab === 'addresses' && <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                My Addresses
              </h2>
              <div className="text-center py-8">
                <p className="text-gray-500">
                  You haven't added any addresses yet.
                </p>
                <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-300">
                  Add New Address
                </button>
              </div>
            </div>}
        </div>
      </div>
    </div>;
};
export default Profile;