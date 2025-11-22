import React from 'react';
import { Link } from 'react-router-dom';
import { MinusIcon, PlusIcon, TrashIcon } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';
interface CartItemProps {
  item: CartItemType;
}
const CartItem: React.FC<CartItemProps> = ({
  item
}) => {
  const {
    updateQuantity,
    removeFromCart
  } = useCart();
  return <div className="flex flex-col sm:flex-row items-center py-4 border-b border-gray-200">
      <div className="w-full sm:w-24 h-24 mb-4 sm:mb-0 flex-shrink-0">
        <Link to={`/product/${item.productId}`}>
          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-md" />
        </Link>
      </div>
      <div className="flex-grow sm:ml-6 w-full">
        <div className="flex flex-col sm:flex-row sm:justify-between">
          <Link to={`/product/${item.productId}`} className="text-lg font-medium text-gray-800 hover:text-indigo-600 transition-colors mb-2 sm:mb-0">
            {item.name}
          </Link>
          <span className="text-lg font-bold text-indigo-600">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-3">
          <div className="flex items-center mb-3 sm:mb-0">
            <span className="text-gray-600 mr-4">
              ${item.price.toFixed(2)} each
            </span>
            <div className="flex items-center border border-gray-300 rounded-md">
              <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-3 py-1 text-gray-600 hover:text-indigo-600 transition-colors" aria-label="Decrease quantity">
                <MinusIcon size={16} />
              </button>
              <span className="px-3 py-1 text-gray-800 border-l border-r border-gray-300 min-w-[40px] text-center">
                {item.quantity}
              </span>
              <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:text-indigo-600 transition-colors" aria-label="Increase quantity">
                <PlusIcon size={16} />
              </button>
            </div>
          </div>
          <button onClick={() => removeFromCart(item.productId)} className="flex items-center text-red-500 hover:text-red-700 transition-colors" aria-label="Remove item">
            <TrashIcon size={18} className="mr-1" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </div>;
};
export default CartItem;