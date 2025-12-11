import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto py-12 px-4 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12 text-green-800">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-2xl mb-8">Your cart is empty</p>
          <Link to="/products" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-6 mb-8">
            {cart.map(item => <CartItem key={item.id} item={item} />)}
          </div>

          <div className="text-right">
            <p className="text-3xl font-bold text-green-800 mb-8">
              Total: ${total.toFixed(2)}
            </p>
            <div className="space-x-4">
              <Link to="/products" className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg">
                Continue Shopping
              </Link>
              <button className="bg-green-700 hover:bg-green-800 text-white px-12 py-3 rounded-lg text-xl">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}