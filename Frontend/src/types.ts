export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
}
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
}
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  shippingAddress: Address;
  paymentMethod: string;
}
export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
export interface FilterOptions {
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | null;
}