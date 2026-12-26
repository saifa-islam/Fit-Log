import Image from 'next/image';
import React from 'react';

const Hero = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 mt-6 lg:mt-12">

            <div className="hero bg-[#17181C] border border-[#292A30] rounded-2xl">

                <div className="hero-content w-full flex-col lg:flex-row-reverse justify-between gap-8 px-6 py-10 lg:px-14 lg:py-14">

                    {/* Hero Image */}
                    <div className="w-full lg:w-2/5 flex justify-center">
                        <Image
                            src="/banner.png"
                            alt="Workout illustration"
                            width={350}
                            height={350}
                            className="w-[220px] md:w-[280px] lg:w-[350px] h-auto object-contain"
                        />
                    </div>

                    {/* Hero Text */}
                    <div className="w-full lg:w-3/5">

                        <p className="text-[#C4FF00] text-xs font-semibold tracking-widest mb-5">
                            WORKOUT LIBRARY
                        </p>

                        <h1 className="text-white font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-none">
                            TRAIN WITH INTENT. LOG EVERY SET.
                        </h1>

                        <p className="text-[#9CA3AF] text-sm lg:text-base leading-relaxed max-w-lg py-5">
                            FitLog is a dark, no-nonsense gym companion:
                            pick a lift, lock it into today's plan,
                            and watch the week's work add up.
                        </p>

                        <a
                            href="#library"
                            className="btn bg-[#C4FF00] text-black border-none rounded-md text-xs font-bold px-6 hover:bg-[#B5EB00]"
                        >
                            BROWSE WORKOUTS
                        </a>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;