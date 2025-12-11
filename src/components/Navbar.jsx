import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaShoppingCart } from 'react-icons/fa';

export default function Navbar() {
  const cartItems = useSelector(state => state.cart.length)

  return (
    <nav className="bg-green-800 text-white p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Paradise Nursery</Link>
        <div className="space-x-8">
          <Link to="/" className="hover:text-green-200">Home</Link>
          <Link to="/products" className="hover:text-green-200">Plants</Link>
          <Link to="/cart" className="relative">
            <FaShoppingCart size={24} />
            {cartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                {cartItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}