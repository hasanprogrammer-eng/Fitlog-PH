
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { toast } from "react-toastify";

export interface IWorkout {
  id: number;
  name: string;
  image: string;
  description?: string;
  equipment?: string;
  difficulty?: string;
  sets?: number;
  reps?: string;
  duration?: string | number;
  caloriesBurned?: number;
  rating?: number;
  instructions?: string[];
  category?: string;
}

interface PlanContextType {
  plan: IWorkout[];
  saved: IWorkout[];

  addToPlan: (workout: IWorkout) => void;
  saveWorkout: (workout: IWorkout) => void;

  removeFromPlan: (id: number) => void;
  removeFromSaved: (id: number) => void;
}

const PlanContext = createContext<PlanContextType | undefined>(
  undefined
);

export const PlanProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [plan, setPlan] = useState<IWorkout[]>([]);
  const [saved, setSaved] = useState<IWorkout[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load data from localStorage
  useEffect(() => {
  const frame = requestAnimationFrame(() => {
    try {
      const storedPlan = localStorage.getItem("fitlog-plan");
      const storedSaved = localStorage.getItem("fitlog-saved");

      if (storedPlan) {
        setPlan(JSON.parse(storedPlan) as IWorkout[]);
      }

      if (storedSaved) {
        setSaved(JSON.parse(storedSaved) as IWorkout[]);
      }
    } catch (error) {
      console.error("Failed to load FitLog data:", error);
    } finally {
      setLoaded(true);
    }
  });

  return () => cancelAnimationFrame(frame);
}, []);

  // Save data to localStorage
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem("fitlog-plan", JSON.stringify(plan));
    localStorage.setItem("fitlog-saved", JSON.stringify(saved));
  }, [plan, saved, loaded]);

  // Add workout to today's plan
  const addToPlan = (workout: IWorkout) => {
    console.log("added workout data", workout )
    if (plan.some((item) => item.id === workout.id)) {
      toast.info("Workout already in today's plan!");
      return;
    }

    setPlan((prev) => [...prev, workout]);

    toast.success(`${workout.name} added to today's plan!`);
  };

  // Save workout for later
  const saveWorkout = (workout: IWorkout) => {
    if (saved.some((item) => item.id === workout.id)) {
      toast.info("Workout already saved!");
      return;
    }

    setSaved((prev) => [...prev, workout]);

    toast.success(`${workout.name} saved for later!`);
  };

  // Remove workout from today's plan
  const removeFromPlan = (id: number) => {
    setPlan((prev) => prev.filter((workout) => workout.id !== id));

    toast.success("Workout removed from today's plan!");
  };

  // Remove workout from saved list
  const removeFromSaved = (id: number) => {
    setSaved((prev) => prev.filter((workout) => workout.id !== id));

    toast.success("Workout removed from saved list!");
  };

  return (
    <PlanContext.Provider
      value={{
        plan,
        saved,
        addToPlan,
        saveWorkout,
        removeFromPlan,
        removeFromSaved,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
};

// Custom Hook
export const usePlan = () => {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error("usePlan must be used inside PlanProvider");
  }

  return context;
};
