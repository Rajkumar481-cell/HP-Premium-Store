import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { ShoppingBag, Trash2, CreditCard } from 'lucide-react';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  return (
    <li className="flex items-center gap-4 p-6 border-b border-gray-200 hover:bg-gray-50 rounded-xl">
      <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-xl" />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold line-clamp-1 mb-1">{item.title}</h3>
        <p className="text-2xl font-bold">${item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>-</button>
        <span className="w-12 text-center font-semibold">{item.quantity}</span>
        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
      </div>
      <div className="text-xl font-bold">${(item.price * item.quantity).toFixed(0)}</div>
      <button onClick={() => dispatch(removeFromCart(item.id))} className="p-2 hover:bg-red-100 hover:text-red-600 rounded-full transition-colors">
        <Trash2 className="w-5 h-5" />
      </button>
    </li>
  );
};

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-4xl font-bold mb-12">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-400 mb-6" />
          <h2 className="text-2xl font-semibold mb-4 text-gray-600">Your cart is empty</h2>
          <p>Browse our premium HP products</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ul className="space-y-4">
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
          </div>
          <div className="glass-card p-8 h-fit sticky top-24">
            <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span>${total.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="h-px bg-gray-200" />
              <div className="flex justify-between text-3xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(0)}</span>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <input className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" placeholder="Coupon code" />
              <button className="w-full btn-primary text-lg py-4">Apply Coupon</button>
            </div>
            <button className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-2">
              <CreditCard className="w-6 h-6" />
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
