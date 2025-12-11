import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-8">Welcome to Paradise Nursery</h1>
        <p className="text-2xl mb-10">Discover the beauty of house plants</p>
        <Link
          to="/products"
          className="bg-green-700 hover:bg-green-800 text-white text-xl px-10 py-5 rounded-lg rounded-lg"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}