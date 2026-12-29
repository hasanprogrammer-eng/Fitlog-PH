"use client";

import { IWorkout, usePlan } from "../context/PlanContext";

const WorkoutActions = ({ workout }: { workout: IWorkout }) => {
  const { addToPlan, saveWorkout } = usePlan();

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <button
        onClick={() => addToPlan(workout)}
        className="rounded-lg bg-lime-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-lime-300"
      >
        Add to today plan
      </button>

      <button
        onClick={() => saveWorkout(workout)}
        className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-lime-400"
      >
        ♡ Save for later
      </button>
    </div>
  );
};

export default WorkoutActions;