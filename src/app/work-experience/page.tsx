"use client";

import { motion } from "framer-motion";

export default function WorkExperiencePage() {
    return (
        <section className="bg-[#23263A] min-h-screen text-white py-12 lg:py-16">
            <div className="max-w-[1100px] mx-auto px-5 md:px-8">

                {/* Heading */}

                <div className="flex justify-center mb-10">

                    <div className="text-center">

                        <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
                            Career & Education
                        </p>

                        <h1 className="font-black leading-none flex items-center justify-center gap-4">

                            <span className="text-white text-3xl md:text-4xl lg:text-5xl">
                                WORK
                            </span>

                            <span className="text-gray-500 text-3xl md:text-4xl lg:text-5xl">
                                JOURNEY
                            </span>

                        </h1>

                    </div>

                </div>

                {/* Divider */}

                <div className="border-t border-white/10 pt-14">

                    <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-12">

                        {/* Experience */}

                        <div>

                            <h2 className="text-2xl lg:text-3xl font-bold mb-8">
                                Experience
                            </h2>

                            <div className="relative border-l border-white/15 pl-8 space-y-8">

                                {/* Softpro */}

                                <div className="relative">

                                    <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-yellow-400" />

                                    <p className="text-yellow-400 text-xs font-medium tracking-wide mb-2">
                                        Jul 2024 – Nov 2024
                                    </p>

                                    <h3 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                        Full Stack Web Developer Intern
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-4">
                                        Softpro India
                                    </p>

                                    <p className="text-gray-300 text-[15px] leading-7 max-w-[520px]">
                                        Developed and deployed a full-stack web application using the
                                        MERN stack, contributing to both the interactive React.js
                                        frontend and the robust Node.js/Express.js backend.
                                    </p>

                                </div>

                                {/* YBI */}

                                <div className="relative">

                                    <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-yellow-400" />

                                    <p className="text-yellow-400 text-xs font-medium tracking-wide mb-2">
                                        Aug 2023 – Oct 2023
                                    </p>

                                    <h3 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                        Machine Learning & Data Science Intern
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-4">
                                        YBI Foundation
                                    </p>

                                    <p className="text-gray-300 text-[15px] leading-7 max-w-[520px]">
                                        Engineered complete machine learning pipelines, from data
                                        preprocessing and feature engineering with Pandas to model
                                        development using Scikit-Learn.
                                    </p>

                                </div>

                            </div>

                        </div>
                        {/* Education */}

                        <div>

                            <h2 className="text-2xl lg:text-3xl font-bold mb-8">
                                Education
                            </h2>

                            <div className="relative border-l border-white/15 pl-8 space-y-8">

                                {/* B.Tech */}

                                <div className="relative">

                                    <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-yellow-400" />

                                    <p className="text-yellow-400 text-xs font-medium tracking-wide mb-2">
                                        Sep 2022 – Oct 2026
                                    </p>

                                    <h3 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                        Bachelor of Technology
                                    </h3>

                                    <p className="text-white mb-2">
                                        Computer Science Engineering
                                    </p>

                                    <p className="text-gray-400 text-sm mb-4">
                                        Babu Banarsi Das Institute of Technology,
                                        Ghaziabad
                                    </p>

                                </div>

                                {/* 12th */}

                                <div className="relative">

                                    <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-yellow-400" />

                                    <p className="text-yellow-400 text-xs font-medium tracking-wide mb-2">
                                        May 2018 – Mar 2019
                                    </p>

                                    <h3 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                        Class XII
                                    </h3>

                                    <p className="text-white">
                                        BSEB, Patna
                                    </p>

                                    <p className="text-gray-400 text-sm mb-4">
                                        SUPAUL S.S. SCHOOL, SUPAUL
                                    </p>

                                    <p className="text-yellow-400 mt-2">
                                        Percentage: 71%
                                    </p>

                                </div>

                                {/* 10th */}

                                <div className="relative">

                                    <div className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full bg-yellow-400" />

                                    <p className="text-yellow-400 text-xs font-medium tracking-wide mb-2">
                                        May 2016 – Jun 2017
                                    </p>

                                    <h3 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                        Class X
                                    </h3>

                                    <p className="text-white">
                                        BSEB, Patna
                                    </p>

                                    <p className="text-gray-400 text-sm mb-4">
                                        WILLIAMS HIGH SCHOOL, SUPAUL
                                    </p>

                                    <p className="text-yellow-400 mt-2">
                                        Percentage: 73.2%
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}