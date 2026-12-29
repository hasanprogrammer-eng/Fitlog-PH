import ProductCard from "../homepage/ProductCard";

const WorkoutDetailPage = () => {
  return (
    <main className="min-h-screen bg-[#0B0C0F] py-10">
      <div className="mx-auto max-w-7xl px-5">
        <h1 className="mb-8 text-3xl font-bold text-white">
          Workout Library
        </h1>

        <ProductCard />
      </div>
    </main>
  );
};

export default WorkoutDetailPage;