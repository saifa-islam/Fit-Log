"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useWorkout } from "@/context/WorkoutContext";
import { FiClock, FiStar, FiX, FiCheck } from "react-icons/fi";
import { toast } from "react-toastify";

const MyPlan = () => {

    const {
        plan,
        saved,
        removeFromPlan,
        removeFromSaved
    } = useWorkout();

    const searchParams = useSearchParams();

    const activeTab = searchParams.get("tab") === "saved"
        ? "saved"
        : "plan";

    const [sortBy, setSortBy] = useState("duration");

    const workouts = activeTab === "plan" ? plan : saved;

    const totalMinutes = plan.reduce(
        (total, workout) => total + workout.duration, 0
    );

    const sortedWorkouts = [...workouts].sort((a, b) => {
        if (sortBy === "duration") {
            return a.duration - b.duration;
        }

        if (sortBy === "rating") {
            return b.rating - a.rating;
        }

        if (sortBy === "name") {
            return a.name.localeCompare(b.name);
        }

        return 0;
    });

    const handleDone = (id: number) => {
        removeFromPlan(id);
    };

    return (
        <section className="max-w-7xl mx-auto px-4 lg:px-6 py-10 min-h-[75vh]">

            {/* Heading */}
            <h1 className="font-heading text-3xl text-white">
                MY PLAN
            </h1>

            <p className="text-gray-400 text-sm mt-2">
                Manage your planned and saved workouts.
            </p>

            {/* Summary */}
            <div className="grid grid-cols-2 bg-[#15181D] border border-[#25262A] rounded-xl p-6 mt-6">

                <div className="border-r border-[#25262A]">
                    <p className="text-gray-400 text-sm">
                        Exercises
                    </p>

                    <h2 className="font-heading text-4xl text-[#C4FF00] mt-2">
                        {plan.length}
                    </h2>
                </div>

                <div className="pl-6">
                    <p className="text-gray-400 text-sm">
                        Minutes
                    </p>

                    <h2 className="font-heading text-4xl text-white mt-2">
                        {totalMinutes}
                    </h2>
                </div>

            </div>

            {/* Tabs and Sorting */}
            <div className="flex flex-wrap justify-between items-center gap-4 mt-8">

                <div className="inline-flex bg-[#17181C] border border-[#25262A] rounded-lg p-1">

                    <Link
                        href="/my-plan"
                        className={`px-5 py-2 text-sm rounded-md ${
                            activeTab === "plan"
                                ? "bg-[#292E38] text-white"
                                : "text-gray-400"
                        }`}
                    >
                        Today&apos;s Plan
                    </Link>

                    <Link
                        href="/my-plan?tab=saved"
                        className={`px-5 py-2 text-sm rounded-md ${
                            activeTab === "saved"
                                ? "bg-[#292E38] text-white"
                                : "text-gray-400"
                        }`}
                    >
                        Saved
                    </Link>

                </div>

                <div className="flex items-center gap-3">

                    <span className="text-gray-400 text-sm">
                        Sort By
                    </span>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="select select-sm bg-[#17181C] text-white border-[#25262A] rounded-lg"
                    >
                        <option value="duration">Duration</option>
                        <option value="rating">Rating</option>
                        <option value="name">Name</option>
                    </select>

                </div>

            </div>

            {/* Empty State */}
            {sortedWorkouts.length === 0 ? (

                <div className="border border-dashed border-[#292A30] rounded-xl mt-6 min-h-72 flex flex-col justify-center items-center text-center p-6">

                    <h2 className="font-heading text-xl text-white">
                        NOTHING HERE YET
                    </h2>

                    <p className="text-gray-400 text-sm mt-2">
                        Browse the library to explore workouts.
                    </p>

                    <Link
                        href="/#library"
                        className="btn bg-[#C4FF00] text-black border-none rounded-full mt-5"
                    >
                        Go to workouts
                    </Link>

                </div>

            ) : (

                <div className="space-y-4 mt-6">

                    {sortedWorkouts.map(workout => (

                        <div
                            key={workout.id}
                            className="flex flex-col md:flex-row md:items-center gap-4 bg-[#15181D] border border-[#25262A] rounded-2xl p-4"
                        >

                            {/* Image */}
                            <img
                                src={workout.image}
                                alt={workout.name}
                                className="w-full md:w-36 h-40 md:h-20 object-cover rounded-xl"
                            />

                            {/* Information */}
                            <div className="flex-1">

                                <h2 className="font-heading text-lg text-white uppercase">
                                    {workout.name}
                                </h2>

                                <p className="text-gray-400 text-xs mt-1">
                                    {workout.equipment}
                                </p>

                                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-2">

                                    <span className="flex items-center gap-1">
                                        <FiClock className="text-[#C4FF00]" />
                                        {workout.duration} min
                                    </span>

                                    <span className="flex items-center gap-1">
                                        <FiStar className="text-[#C4FF00]" />
                                        {workout.rating}
                                    </span>

                                </div>

                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3">

                                {/* View Details */}
                                <Link
                                    href={`/workouts/${workout.id}`}
                                    className="btn btn-sm rounded-full bg-transparent border-[#35363A] text-white"
                                >
                                    View Details
                                </Link>

                                {/* Mark as Done - Only Today's Plan */}
                                {activeTab === "plan" && (
                                    <button
                                        onClick={() => handleDone(workout.id)}
                                        className="btn btn-sm rounded-full bg-[#C4FF00] text-black border-none"
                                    >
                                        <FiCheck />
                                        Mark as Done
                                    </button>
                                )}

                                {/* X Remove Button */}
                                <button
                                    aria-label="Remove workout"
                                    onClick={() =>
                                        activeTab === "plan"
                                            ? removeFromPlan(workout.id)
                                            : removeFromSaved(workout.id)
                                    }
                                    className="btn btn-ghost btn-sm text-gray-400 hover:text-red-400"
                                >
                                    <FiX size={18} />
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>
    );
};

export default function MyPlanPage() {
    return (
        <Suspense fallback={
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-[#C4FF00]"></span>
            </div>
        }>
            <MyPlan />
        </Suspense>
    );
}