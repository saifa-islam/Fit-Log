"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useWorkout } from '../context/WorkoutContext';

const Navbar = () => {

    const pathname = usePathname();
    const { plan, saved } = useWorkout();

    return (
        <nav className="bg-[#0E0F11] border-b border-[#25262A]">

            <div className="navbar max-w-7xl mx-auto px-4 lg:px-6">

                {/* Navbar Start */}
                <div className="navbar-start">

                    {/* Mobile Dropdown */}
                    <div className="dropdown lg:hidden">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost text-white px-2"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </div>

                        <ul
                            tabIndex={-1}
                            className="menu dropdown-content bg-[#17181C] text-white rounded-lg z-50 mt-3 w-40 p-2 shadow"
                        >
                            <li>
                                <Link href="/">Workouts</Link>
                            </li>

                            <li>
                                <Link href="/my-plan">My Plan</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src="/logo.png"
                            width={28}
                            height={28}
                            alt="FitLog Logo"
                        />

                        <span className="font-heading text-white font-bold text-lg">
                            FITLOG
                        </span>
                    </Link>

                </div>

                {/* Desktop Navigation */}
                <div className="navbar-center hidden lg:flex">

                    <ul className="flex items-center gap-4 text-sm">

                        <li>
                            <Link
                                href="/"
                                className={`px-4 py-2 rounded-full ${
                                    pathname === '/'
                                        ? 'bg-[#202911] text-[#C4FF00]'
                                        : 'text-[#A1A1AA]'
                                }`}
                            >
                                Workouts
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="/my-plan"
                                className={`px-4 py-2 rounded-full ${
                                    pathname === '/my-plan'
                                        ? 'bg-[#202911] text-[#C4FF00]'
                                        : 'text-[#A1A1AA]'
                                }`}
                            >
                                My Plan
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* Navbar End */}
                <div className="navbar-end gap-3 lg:gap-6">

                    {/* Plan Count */}
                    <Link
                        href="/my-plan"
                        className="flex items-center gap-2"
                    >
                        <span className="text-xs text-white">
                            Plan
                        </span>

                        <span className="bg-[#C4FF00] text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                            {plan.length}
                        </span>
                    </Link>

                    {/* Saved Count */}
                    <Link
                        href="/my-plan?tab=saved"
                        className="flex items-center gap-2"
                    >
                        <span className="text-xs text-[#A1A1AA]">
                            Saved
                        </span>

                        <span className="border border-[#25262A] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                            {saved.length}
                        </span>
                    </Link>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;