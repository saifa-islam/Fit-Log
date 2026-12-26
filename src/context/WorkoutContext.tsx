"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "react-toastify";
import type { Workout } from "@/components/Library";

interface WorkoutContextType {
    plan: Workout[];
    saved: Workout[];
    addToPlan: (workout: Workout) => void;
    addToSaved: (workout: Workout) => void;
    removeFromPlan: (id: number) => void;
    removeFromSaved: (id: number) => void;
}

const WorkoutContext = createContext<WorkoutContextType | null>(null);

export const WorkoutProvider = ({ children }: { children: ReactNode }) => {

    const [plan, setPlan] = useState<Workout[]>([]);
    const [saved, setSaved] = useState<Workout[]>([]);

    const addToPlan = (workout: Workout) => {

        if (plan.some(item => item.id === workout.id)) {
            toast.warning("Already added to plan!");
            return;
        }

        if (plan.length >= 5) {
            toast.warning("Maximum 5 workouts allowed!");
            return;
        }

        setPlan([...plan, workout]);
        toast.success("Added to today's plan!");
    };

    const addToSaved = (workout: Workout) => {

        if (saved.some(item => item.id === workout.id)) {
            toast.warning("Already saved!");
            return;
        }

        setSaved([...saved, workout]);
        toast.success("Workout saved!");
    };

    const removeFromPlan = (id: number) => {
        setPlan(plan.filter(item => item.id !== id));
        toast.success("Removed from plan!");
    };

    const removeFromSaved = (id: number) => {
        setSaved(saved.filter(item => item.id !== id));
        toast.success("Removed from saved list!");
    };

    return (
        <WorkoutContext.Provider value={{
            plan,
            saved,
            addToPlan,
            addToSaved,
            removeFromPlan,
            removeFromSaved
        }}>
            {children}
        </WorkoutContext.Provider>
    );
};

export const useWorkout = () => {
    const context = useContext(WorkoutContext);

    if (!context) {
        throw new Error("WorkoutProvider is missing");
    }

    return context;
};