
"use client";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePlan } from "@/app/context/PlanContext";

const MyPlanPage = () => {
  const { plan, saved, removeFromPlan, removeFromSaved } = usePlan();
    const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"plan" | "saved">(
    searchParams.get('tab')==="saved"?"saved":"plan"
  )
  const [completed, setCompleted] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState("duration");

  const currentList = activeTab === "plan" ? plan : saved;

  const sortedList = [...currentList].sort((a, b) => {
    if (sortBy === "duration") {
      return Number(a.duration ?? 0) - Number(b.duration ?? 0);
    }

    if (sortBy === "calories") {
      return Number(a.caloriesBurned ?? 0) - Number(b.caloriesBurned ?? 0);
    }

    return a.name.localeCompare(b.name);
  });

  const totalMinutes = plan.reduce(
  (total, workout) => {
    const minutes = Number.parseFloat(
      String(workout.duration ?? 0)
    );

    return total + (Number.isNaN(minutes) ? 0 : minutes);
  },
  0
);

  const totalCalories = plan.reduce(
  (total, workout) => {
    const calories = Number.parseFloat(
      String(workout.caloriesBurned ?? 0)
    );

    return total + (Number.isNaN(calories) ? 0 : calories);
  },
  0
);

  return (
    <main className="min-h-screen bg-[#0B0C0F] px-5 py-10 text-white md:px-8 pb-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold uppercase">
            My Plan
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Cap of five lifts for today. Finish them, then load more.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/5 bg-[#17181D] p-5 sm:grid-cols-3 sm:p-7">

          <div>
            <p className="text-xs text-gray-400">Exercises</p>
            <h2 className="mt-1 text-3xl font-extrabold text-lime-400">
              {plan.length}
            </h2>
          </div>

          <div className="border-t border-white/5 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <p className="text-xs text-gray-400">Minutes</p>
            <h2 className="mt-1 text-3xl font-extrabold">
              {totalMinutes}
            </h2>
          </div>

          <div className="border-t border-white/5 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <p className="text-xs text-gray-400">Calories</p>
            <h2 className="mt-1 text-3xl font-extrabold">
              {totalCalories}
            </h2>
          </div>
        </div>

        {/* Tabs and Sorting */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

          <div className="flex rounded-xl border border-white/10 bg-[#17181D] p-1">
            <button
              onClick={() => setActiveTab("plan")}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                activeTab === "plan"
                  ? "bg-[#252830] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Today&apos;s Plan
            </button>

            <button
              onClick={() => setActiveTab("saved")}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                activeTab === "saved"
                  ? "bg-[#252830] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Saved
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-gray-400" htmlFor="sort">
              Sort By
            </label>

            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-white/10 bg-[#17181D] px-3 py-2 text-sm text-white outline-none"
            >
              <option value="duration">Duration</option>
              <option value="calories">Calories</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {/* Workout List */}
        <div className="space-y-3">

          {sortedList.length === 0 ? (
            <div className="rounded-xl border border-white/5 bg-[#17181D] p-10 text-center">
              <p className="text-gray-400">
                {activeTab === "plan"
                  ? "No workouts added to today's plan yet."
                  : "No saved workouts yet."}
              </p>

              <Link
                href="/workouts"
                className="mt-5 inline-block rounded-lg bg-lime-400 px-5 py-3 text-sm font-bold text-black hover:bg-lime-300"
              >
                Browse Workouts
              </Link>
            </div>
          ) : (
            sortedList.map((workout) => (
              <div
                key={workout.id}
                className="flex flex-col gap-5 rounded-2xl border border-white/5 bg-[#17181D] p-4 transition hover:border-white/10 sm:flex-row sm:items-center sm:justify-between"
              >

                {/* Image and Info */}
                <div className="flex min-w-0 items-center gap-4">

                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-28">
                    <Image
                      src={workout.image}
                      alt={workout.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-extrabold uppercase text-white sm:text-base">
                      {workout.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      {workout.equipment ?? workout.category ?? "Workout"}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                      <span>◷ {workout.duration ?? 0} min</span>
                      <span>🔥 {workout.caloriesBurned ?? 0} kcal</span>
                      <span>☆ {workout.rating ?? "N/A"}</span>
                    </div>

                    {activeTab === "plan" &&
                      completed.includes(workout.id) && (
                        <p className="mt-2 text-xs font-bold text-lime-400">
                          Completed ✓
                        </p>
                      )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex shrink-0 flex-wrap items-center gap-2">

                  <Link
                    href={`/workouts/${workout.id}`}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:border-lime-400 hover:text-white"
                  >
                    View Details
                  </Link>

                  {activeTab === "plan" && (
                    <button
                      onClick={() =>
                        setCompleted((prev) =>
                          prev.includes(workout.id)
                            ? prev.filter((id) => id !== workout.id)
                            : [...prev, workout.id]
                        )
                      }
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        completed.includes(workout.id)
                          ? "bg-[#252830] text-lime-400"
                          : "bg-lime-400 text-black hover:bg-lime-300"
                      }`}
                    >
                      {completed.includes(workout.id)
                        ? "✓ Completed"
                        : "✓ Mark as Done"}
                    </button>
                  )}

                  <button
                    onClick={() =>
                      activeTab === "plan"
                        ? removeFromPlan(workout.id)
                        : removeFromSaved(workout.id)
                    }
                    className="px-2 py-2 text-gray-500 transition hover:text-red-400"
                    title="Remove workout"
                  >
                    ✕
                  </button>

                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </main>
  );
};

export default MyPlanPage;
