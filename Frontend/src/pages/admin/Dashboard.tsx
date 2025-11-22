import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllOrders, getProducts } from '../../utils/mockData';
import { Order, Product } from '../../types';
import { BarChartIcon, PackageIcon, ShoppingCartIcon, UsersIcon } from 'lucide-react';
const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Fetch data
    const fetchedOrders = getAllOrders();
    const fetchedProducts = getProducts();
    setOrders(fetchedOrders);
    setProducts(fetchedProducts);
    setIsLoading(false);
  }, []);
  const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const lowStockProducts = products.filter(product => product.stock < 5);
  // Get recent orders
  const recentOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  if (isLoading) {
    return <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>;
  }
  return <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="space-x-4">
          <Link to="/admin/products" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-300">
            Manage Products
          </Link>
          <Link to="/admin/orders" className="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 px-4 py-2 rounded-md font-medium transition-colors duration-300">
            View All Orders
          </Link>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
          <div className="bg-indigo-100 p-3 rounded-full">
            <ShoppingCartIcon size={24} className="text-indigo-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-gray-500 text-sm">Total Sales</h2>
            <p className="text-2xl font-bold text-gray-800">
              ${totalSales.toFixed(2)}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
          <div className="bg-green-100 p-3 rounded-full">
            <PackageIcon size={24} className="text-green-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-gray-500 text-sm">Total Orders</h2>
            <p className="text-2xl font-bold text-gray-800">{totalOrders}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <BarChartIcon size={24} className="text-blue-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-gray-500 text-sm">Products</h2>
            <p className="text-2xl font-bold text-gray-800">{totalProducts}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
          <div className="bg-purple-100 p-3 rounded-full">
            <UsersIcon size={24} className="text-purple-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-gray-500 text-sm">Users</h2>
            <p className="text-2xl font-bold text-gray-800">
              {JSON.parse(localStorage.getItem('users') || '[]').length}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Recent Orders
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map(order => <tr key={order.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link to={`/admin/orders?id=${order.id}`} className="text-indigo-600 hover:text-indigo-800">
                        #{order.id.split('-')[1]}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : order.status === 'shipped' ? 'bg-blue-100 text-blue-800' : order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' : order.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}
                      `}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                  </tr>)}
                {recentOrders.length === 0 && <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                      No orders yet
                    </td>
                  </tr>}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-gray-200">
            <Link to="/admin/orders" className="text-indigo-600 hover:text-indigo-800 font-medium">
              View All Orders
            </Link>
          </div>
        </div>
        {/* Low Stock Products */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Low Stock Products
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {lowStockProducts.map(product => <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap flex items-center">
                      <img src={product.image} alt={product.name} className="h-10 w-10 rounded-md mr-3 object-cover" />
                      <span className="text-sm font-medium text-gray-900 truncate max-w-xs">
                        {product.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${product.stock === 0 ? 'bg-red-100 text-red-800' : product.stock < 5 ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}
                      `}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${product.price.toFixed(2)}
                    </td>
                  </tr>)}
                {lowStockProducts.length === 0 && <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                      No low stock products
                    </td>
                  </tr>}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-gray-200">
            <Link to="/admin/products" className="text-indigo-600 hover:text-indigo-800 font-medium">
              Manage Inventory
            </Link>
          </div>
        </div>
      </div>
    </div>;
};
export default AdminDashboard;