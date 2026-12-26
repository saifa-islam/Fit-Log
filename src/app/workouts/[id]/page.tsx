"use client";
//import { useWorkout } from "/context/WorkoutContext";
import React, { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { FiCalendar, FiBookmark } from 'react-icons/fi';
import type { Workout } from '@/components/Library';
import { useWorkout } from '@/context/WorkoutContext';

const WorkoutDetails = () => {

    const { id } = useParams();

    const { addToPlan, addToSaved } = useWorkout();
    const [workout, setWorkout] = useState<Workout | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('https://api.abcz.workers.dev/api/fitlog')
            .then(res => {
                if (!res.ok) throw new Error('Failed to load workout');
                return res.json();
            })
            .then((data: Workout[]) => {
                const singleWorkout = data.find(
                    item => item.id === Number(id)
                );

                setWorkout(singleWorkout || null);
            })
            .catch(() => setError('Failed to load workout'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-[#C4FF00]"></span>
            </div>
        );
    }

    if (error || !workout) {
        return (
            <p className="text-center text-white py-20">
                {error || 'Workout not found'}
            </p>
        );
    }

    const details = [
        { label: 'Equipment', value: workout.equipment },
        { label: 'Difficulty', value: workout.difficulty },
        { label: 'Sets', value: workout.sets },
        { label: 'Reps', value: workout.reps },
        { label: 'Duration', value: `${workout.duration} min` },
        { label: 'Calories', value: `${workout.caloriesBurned} kcal` },
        { label: 'Rating', value: workout.rating },
    ];

    return (
        <section className="max-w-7xl mx-auto px-4 py-10 lg:py-12">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">

                {/* Left Side - Image */}
                <div>
                    <img
                        src={workout.image}
                        alt={workout.name}
                        className="w-full aspect-[4/5] object-cover rounded-2xl"
                    />
                </div>

                {/* Right Side - Details */}
                <div>

                    {/* Workout Name */}
                    <h1 className="font-heading text-3xl lg:text-4xl text-white uppercase">
                        {workout.name}
                    </h1>

                    {/* Description */}
                    <p className="text-gray-400 text-sm lg:text-base leading-relaxed mt-3">
                        {workout.description}
                    </p>

                    {/* Muscle Groups */}
                    <div className="flex flex-wrap gap-2 mt-5">

                        {workout.muscleGroups.map((muscle, index) => (
                            <span
                                key={index}
                                className="bg-[#C4FF00] text-black text-xs font-semibold px-4 py-1 rounded-full"
                            >
                                {muscle}
                            </span>
                        ))}

                    </div>

                    {/* Details Table */}
                    <div className="bg-[#171B23] border border-[#25262A] rounded-xl overflow-hidden mt-7">

                        {details.map((detail, index) => (
                            <div
                                key={index}
                                className="flex justify-between items-center gap-4 px-5 py-4 border-b last:border-b-0 border-[#25262A]"
                            >
                                <span className="text-gray-400 text-xs font-semibold uppercase">
                                    {detail.label}
                                </span>

                                <span className="text-gray-200 text-sm text-right">
                                    {detail.value}
                                </span>
                            </div>
                        ))}

                    </div>

                    {/* Instructions */}
                    <div className="mt-8">

                        <h2 className="text-white text-lg font-bold">
                            INSTRUCTIONS
                        </h2>

                        <ol className="list-decimal list-inside text-gray-400 text-sm space-y-3 mt-4">
                            {workout.instructions.map((instruction, index) => (
                                <li key={index}>
                                    {instruction}
                                </li>
                            ))}
                        </ol>

                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-8">

                    <button
    onClick={() => addToPlan(workout)}
    className="btn bg-[#C4FF00] text-black border-none rounded-xl hover:bg-[#B5EB00]"
>
    <FiCalendar />
    Add to today's plan
</button>

<button
    onClick={() => addToSaved(workout)}
    className="btn bg-transparent text-gray-200 border border-[#35363A] rounded-xl hover:bg-[#25262A]"
>
    <FiBookmark />
    Save for later
</button>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default function WorkoutDetailsPage() {
    return (
        <Suspense fallback={
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg text-[#C4FF00]"></span>
            </div>
        }>
            <WorkoutDetails />
        </Suspense>
    );
}