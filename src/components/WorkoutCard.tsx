import React from 'react';
import Link from 'next/link';
import { FiClock, FiStar } from 'react-icons/fi';
import { FaFire } from 'react-icons/fa';
import type { Workout } from './Library';

const WorkoutCard = ({ workout }: { workout: Workout }) => {
    return (
        <Link href={`/workouts/${workout.id}`}>

            <div className="card bg-[#17181C] border border-[#25262A] rounded-2xl overflow-hidden h-full hover:border-[#C4FF00] transition-colors">

                {/* Card Image */}
                <figure className="aspect-[2/1] overflow-hidden">
                    <img
                        src={workout.image}
                        alt={workout.name}
                        className="w-full h-full object-cover"
                    />
                </figure>

                <div className="card-body p-6 gap-0">

                    {/* Muscle Groups */}
                    <div className="flex flex-wrap gap-2">
                        {workout.muscleGroups.map((muscle, index) => (
                            <span
                                key={index}
                                className="bg-[#C4FF00] text-black text-[11px] font-bold px-3 py-1 rounded-full uppercase leading-none"
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>

                    {/* Workout Title */}
                    <h2 className="card-title font-heading text-white text-xl uppercase mt-4">
                        {workout.name}
                    </h2>

                    {/* Equipment */}
                    <p className="text-[#9CA3AF] text-sm mt-1">
                        {workout.equipment}
                    </p>

                    {/* Divider */}
                    <hr className="border-[#25262A] mt-4 mb-3" />

                    {/* Workout Information */}
                    <div className="flex flex-wrap items-center gap-4 text-[#9CA3AF] text-xs">

                        <span className="flex items-center gap-1.5">
                            <FiClock />
                            {workout.duration} min
                        </span>

                        <span className="flex items-center gap-1.5">
                            <FaFire />
                            {workout.caloriesBurned} kcal
                        </span>

                        <span className="flex items-center gap-1.5">
                            <FiStar />
                            {workout.rating}
                        </span>

                    </div>

                </div>
            </div>

        </Link>
    );
};

export default WorkoutCard;