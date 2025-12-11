import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function PlantCard({ plant }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
      <img src={plant.img} alt={plant.name} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-green-800">{plant.name}</h3>
        <p className="text-gray-600 mt-2">{plant.desc}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-green-700">${plant.price}</span>
          <button
            onClick={() => dispatch(addToCart(plant))}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}