import { useDispatch } from 'react-redux';
import { increment, decrement, removeFromCart } from '../features/cart/cartSlice';

export default function CartItem({ item}) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
      <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded" />
      <div className="flex-1">
        <h3 className="font-bold text-lg">{item.name}</h3>
        <p className="text-gray-600">${item.price} each</p>
        <p className="text-xl font-bold text-green-700 mt-2">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => dispatch(decrement(item.id))} className="w-8 h-8 bg-red-500 text-white rounded">-</button>
        <span className="text-xl font-bold">{item.quantity}</span>
        <button onClick={() => dispatch(increment(item.id))} className="w-8 h-8 bg-green-600 text-white rounded">+</button>
      </div>
      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
      >
        Delete
      </button>
    </div>
  );
}