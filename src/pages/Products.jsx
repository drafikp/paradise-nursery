import PlantCard from '../components/PlantCard';
import { plants } from '../data/plants';

export default function Products() {
  const aromatic = plants.filter(p => p.category === "aromatic");
  const medicinal = plants.filter(p => p.category === "medicinal");

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center text-center mb-12 text-green-800">Our Plants</h1>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-green-700 mb-8">Aromatic Plants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aromatic.map(plant => <PlantCard key={plant.id} plant={plant} />)}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-green-700 mb-8">Medicinal Plants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {medicinal.map(plant => <PlantCard key={plant.id} plant={plant} />)}
        </div>
      </section>
    </div>
  );
}