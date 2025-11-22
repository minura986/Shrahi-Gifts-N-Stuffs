import { Product, Order } from '../types';
// Initialize mock data
export const initializeMockData = () => {
  // Only initialize if data doesn't exist yet
  if (!localStorage.getItem('products')) {
    const mockProducts: Product[] = [{
      id: '1',
      name: 'Premium Wireless Headphones',
      price: 199.99,
      description: 'Experience crystal clear sound with our premium wireless headphones. Features active noise cancellation and 30-hour battery life.',
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 15
    }, {
      id: '2',
      name: 'Smart Fitness Watch',
      price: 149.99,
      description: 'Track your fitness goals with this advanced smart watch. Features heart rate monitoring, GPS, and 7-day battery life.',
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 20
    }, {
      id: '3',
      name: 'Organic Cotton T-Shirt',
      price: 29.99,
      description: 'Comfortable and eco-friendly organic cotton t-shirt. Available in multiple colors.',
      category: 'clothing',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 50
    }, {
      id: '4',
      name: 'Designer Sunglasses',
      price: 129.99,
      description: 'Stylish designer sunglasses with UV protection. Perfect for any occasion.',
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 30
    }, {
      id: '5',
      name: 'Leather Wallet',
      price: 59.99,
      description: 'Genuine leather wallet with multiple card slots and RFID protection.',
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 40
    }, {
      id: '6',
      name: 'Portable Bluetooth Speaker',
      price: 79.99,
      description: 'Waterproof portable speaker with amazing sound quality and 12-hour battery life.',
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 25
    }, {
      id: '7',
      name: 'Stainless Steel Water Bottle',
      price: 24.99,
      description: 'Eco-friendly double-walled insulated water bottle. Keeps drinks cold for 24 hours or hot for 12 hours.',
      category: 'home',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 60
    }, {
      id: '8',
      name: 'Ceramic Coffee Mug Set',
      price: 39.99,
      description: 'Set of 4 handcrafted ceramic coffee mugs in assorted colors.',
      category: 'home',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 35
    }, {
      id: '9',
      name: 'Yoga Mat',
      price: 45.99,
      description: 'Premium non-slip yoga mat made from eco-friendly materials.',
      category: 'sports',
      image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 45
    }, {
      id: '10',
      name: 'Smartphone Stand',
      price: 19.99,
      description: 'Adjustable aluminum stand compatible with all smartphones and small tablets.',
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 55
    }, {
      id: '11',
      name: 'Denim Jacket',
      price: 89.99,
      description: 'Classic denim jacket that never goes out of style. Available in multiple sizes.',
      category: 'clothing',
      image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 30
    }, {
      id: '12',
      name: 'Scented Candle Set',
      price: 34.99,
      description: 'Set of 3 luxury scented candles with long burn time.',
      category: 'home',
      image: 'https://images.unsplash.com/photo-1608181831718-cf2b4cf61572?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      stock: 40
    }];
    localStorage.setItem('products', JSON.stringify(mockProducts));
  }
  // Initialize empty orders array if it doesn't exist
  if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
  }
  // Initialize empty users array if it doesn't exist
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
  }
};
// Get all products
export const getProducts = (): Product[] => {
  return JSON.parse(localStorage.getItem('products') || '[]');
};
// Get product by ID
export const getProductById = (id: string): Product | null => {
  const products = getProducts();
  return products.find(product => product.id === id) || null;
};
// Create a new order
export const createOrder = (order: Omit<Order, 'id' | 'date'>): Order => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const newOrder = {
    ...order,
    id: `order-${Date.now()}`,
    date: new Date().toISOString()
  };
  orders.push(newOrder);
  localStorage.setItem('orders', JSON.stringify(orders));
  // Update product stock
  const products = getProducts();
  order.items.forEach(item => {
    const productIndex = products.findIndex(p => p.id === item.productId);
    if (productIndex !== -1) {
      products[productIndex].stock -= item.quantity;
    }
  });
  localStorage.setItem('products', JSON.stringify(products));
  return newOrder;
};
// Get orders by user ID
export const getOrdersByUserId = (userId: string): Order[] => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  return orders.filter((order: Order) => order.userId === userId);
};
// Get all orders (admin)
export const getAllOrders = (): Order[] => {
  return JSON.parse(localStorage.getItem('orders') || '[]');
};
// Update order status (admin)
export const updateOrderStatus = (orderId: string, status: Order['status']): boolean => {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const orderIndex = orders.findIndex((order: Order) => order.id === orderId);
  if (orderIndex === -1) return false;
  orders[orderIndex].status = status;
  localStorage.setItem('orders', JSON.stringify(orders));
  return true;
};
// Update product (admin)
export const updateProduct = (product: Product): boolean => {
  const products = getProducts();
  const productIndex = products.findIndex(p => p.id === product.id);
  if (productIndex === -1) return false;
  products[productIndex] = product;
  localStorage.setItem('products', JSON.stringify(products));
  return true;
};
// Add new product (admin)
export const addProduct = (product: Omit<Product, 'id'>): Product => {
  const products = getProducts();
  const newProduct = {
    ...product,
    id: `product-${Date.now()}`
  };
  products.push(newProduct);
  localStorage.setItem('products', JSON.stringify(products));
  return newProduct;
};
// Delete product (admin)
export const deleteProduct = (productId: string): boolean => {
  const products = getProducts();
  const filteredProducts = products.filter(p => p.id !== productId);
  if (filteredProducts.length === products.length) return false;
  localStorage.setItem('products', JSON.stringify(filteredProducts));
  return true;
};