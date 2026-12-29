
import Products from "../components/products";
import { IWorkout } from "../context/PlanContext";

const ProductCard = async () => {
  const res = await fetch('https://api.abcz.workers.dev/api/fitlog');

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await res.json();

  return (
    <div>
      <div className="mt-12">
        <p className="font-bold ml-8 text-3xl">THE LIBRARY</p>
        <p className="ml-8 mb-5 text-gray-400">Twelve lifts covering every major mucle group</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((product:IWorkout) => (
          <Products
            key={product.id}
            data={product}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
