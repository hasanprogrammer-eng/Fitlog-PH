
import Image from "next/image";
import { notFound } from "next/navigation";
import WorkoutActions from "@/app/components/WorkoutAction";
import { IWorkout } from "@/app/context/PlanContext";

const getWorkout = async (id: string): Promise<IWorkout | undefined> => {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch workouts");
  }

  const workouts: IWorkout[] = await res.json();

  return workouts.find((workout) => String(workout.id) === id);
};

const WorkoutDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const workout = await getWorkout(id);

  if (!workout) {
    notFound();
  }

  const details = [
    ["EQUIPMENT", workout.equipment],
    ["DIFFICULTY", workout.difficulty],
    ["SETS", workout.sets],
    ["REPS", workout.reps],
    ["DURATION", workout.duration],
    ["CALORIES", workout.caloriesBurned ? `${workout.caloriesBurned} kcal` : undefined],
    ["RATING", workout.rating],
  ];

  return (
    <main className="min-h-screen bg-[#0B0C0F] px-5 py-10 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2">

        {/* Workout Image */}
        <div className="relative h-112 overflow-hidden rounded-xl md:h-137">
          <Image
            src={workout.image}
            alt={workout.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Workout Information */}
        <div>
          <h1 className="text-3xl font-extrabold uppercase md:text-4xl">
            {workout.name}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            {workout.description}
          </p>

          {/* Categories */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-black">
              {workout.category || "WORKOUT"}
            </span>
          </div>

          {/* Details Table */}
          <div className="mt-5 overflow-hidden rounded-xl border border-white/5 bg-[#17181D]">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between border-b border-white/5 px-5 py-4 last:border-0"
              >
                <span className="text-xs font-semibold text-gray-400">
                  {label}
                </span>

                <span className="text-sm text-white">
                  {value ?? "Not specified"}
                </span>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div className="mt-7">
            <h2 className="mb-4 text-lg font-bold uppercase">
              Instructions
            </h2>

            <ol className="list-inside list-decimal space-y-3 text-sm text-gray-400">
              {workout.instructions?.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>

          {/* Add to Plan & Save Buttons */}
          <WorkoutActions workout={workout} />
        </div>
      </div>
    </main>
  );
};

export default WorkoutDetailsPage;
