"use client";

import React, { useEffect, useState } from 'react';
import WorkoutCard from './WorkoutCard';

export interface Workout {
    id: number;
    name: string;
    image: string;
    muscleGroups: string[];
    equipment: string;
    difficulty: string;
    duration: number;
    caloriesBurned: number;
    sets: number;
    reps: string;
    rating: number;
    description: string;
    instructions: string[];
}

const Library = () => {

    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('https://api.abcz.workers.dev/api/fitlog')
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to load workouts');
                }
                return res.json();
            })
            .then(data => setWorkouts(data))
            .catch(() => setError('Failed to load workouts'))
            .finally(() => setLoading(false));
    }, []);

    return (
        <section id="library" className="max-w-7xl mx-auto px-4 py-10">

            <h2 className="font-heading text-3xl text-white">
                THE LIBRARY
            </h2>

            <p className="text-gray-400 text-sm mt-2">
                Twelve lifts covering every major muscle group.
            </p>

            {/* Loading */}
            {loading && (
                <div className="flex justify-center py-10">
                    <span className="loading loading-spinner loading-lg text-[#C4FF00]"></span>
                </div>
            )}

            {/* Error */}
            {error && <p className="text-red-400">{error}</p>}

            {/* Workout Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                {workouts.map(workout => (
                    <WorkoutCard
                        key={workout.id}
                        workout={workout}
                    />
                ))}

            </div>

        </section>
    );
};

export default Library;