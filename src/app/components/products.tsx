
import Image from "next/image";
import Link from "next/link";

interface IProduct {
  id: number;
  name: string;
  image: string;
}

const Products = ({ data }: { data: IProduct }) => {
  const { id,name, image } = data;

  return (
    <div className="mx-8">
    <section className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-[#17181D] transition-all duration-300 hover:border-lime-400/50 hover:-translate-y-1">
    <Link href={`../workouts/${id}`}className="block cursor-pointer">
      {/* Product Image */}
      <div className="relative h-80 w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">

        {/* Category Badges */}
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-lime-400 px-3 py-1 text-[10px] font-extrabold uppercase text-black">
            Chest
          </span>

          <span className="rounded-full bg-lime-400 px-3 py-1 text-[10px] font-extrabold uppercase text-black">
            Arms
          </span>
        </div>

        {/* Title */}
        <h2 className="mb-1 text-base font-extrabold uppercase tracking-wide text-white">
          {name}
        </h2>

        {/* Description */}
        <p className="text-xs text-gray-500">
          Barbell, Bench
        </p>

        {/* Divider */}
        <div className="my-3 border-t border-white/5"></div>

        {/* Workout Information */}
        <div className="flex items-center justify-between text-xs text-gray-400">

          <span className="flex items-center gap-1.5">
            <span>◷</span>
            25 min
          </span>

          <span className="flex items-center gap-1.5">
            <span>🔥</span>
            180 kcal
          </span>

          <span className="flex items-center gap-1.5">
            <span>☆</span>
            4.8
          </span>

        </div>
      </div>
      </Link>
    </section>
    </div>
  );
};

export default Products;
