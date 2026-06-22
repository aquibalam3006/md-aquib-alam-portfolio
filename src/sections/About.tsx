"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import CountUp from "react-countup";
import Link from "next/link";

export default function About() {
    return (
        <section className="bg-[#23263A] text-white pt-16 pb-10 lg:pt-20 lg:pb-12 overflow-hidden">
            <div className="max-w-[1250px] mx-auto px-5 md:px-8">

                {/* Heading */}

                <div className="flex flex-col xl:flex-row xl:justify-between xl:items-start gap-8 mb-16">

                    <div>
                        <p className="uppercase tracking-[8px] text-yellow-400 text-sm mb-5">
                            WHO I AM
                        </p>

                        <h2 className="font-black leading-[0.9]">
                            <span className="block text-white text-5xl md:text-6xl xl:text-[82px]">
                                ABOUT
                            </span>

                            <span className="block text-gray-500 text-5xl md:text-6xl xl:text-[82px]">
                                ME
                            </span>
                        </h2>
                    </div>

                    <p
                        className="
                            max-w-[420px]
                            text-gray-400
                            text-sm
                            lg:text-base
                            leading-7
                            xl:text-right
                            xl:mt-6
                            ml-auto
                        "
                    >
                        Turning complex problems into elegant digital solutions through
                        clean code, scalable systems, and user-focused development.
                    </p>

                </div>

                <div className="border-t border-white/10 pt-12 lg:pt-16">

                    <div className="grid xl:grid-cols-[260px_430px_360px] gap-10 xl:gap-12">

                        {/* Image Section */}

                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >

                            <Image
                                src="/images/profile 2.jpeg"
                                alt="Aquib Alam"
                                width={350}
                                height={500}
                                className="
                                rounded-2xl
                                object-cover
                                w-full
                                h-auto
                                border
                                border-white/10
                                "
                            />

                            <div className="grid grid-cols-2 mt-6 gap-4">

                                <div
                                    className="
                                    bg-[#2B2E46]
                                    p-4 lg:p-5
                                    rounded-2xl
                                    border
                                    border-white/10
                                    hover:border-yellow-400/40
                                    transition-all
                                    "
                                >
                                    <h3 className="text-3xl lg:text-4xl font-bold text-yellow-400">
                                        <CountUp end={5} duration={2} />+
                                    </h3>

                                    <p className="text-gray-400 text-sm lg:text-base mt-2">
                                        Projects Completed
                                    </p>
                                </div>

                                <div
                                    className="
                                        bg-[#2B2E46]
                                        p-4 lg:p-5
                                        rounded-2xl
                                        border
                                        border-white/10
                                        hover:border-yellow-400/40
                                        transition-all
                                        "
                                >
                                    <h3 className="text-3xl lg:text-4xl font-bold text-yellow-400">
                                        <CountUp end={2} duration={2} />+
                                    </h3>

                                    <p className="text-gray-400 text-sm lg:text-base mt-2">
                                        Years Experience
                                    </p>
                                </div>

                            </div>

                        </motion.div>

                        {/* Introduction */}

                        <div>

                            <h3 className="text-4xl xl:text-[52px] font-black tracking-tight mb-8">
                                INTRODUCTION
                            </h3>

                            <p className="text-gray-200 text-[17px] leading-[2.2] font-normal mb-10">
                                I’m a final-year B.Tech Computer Science Engineering student
                                (AKTU, graduating June 2026), focused on building full-stack
                                systems that solve real operational problems — not just demo
                                projects.
                            </p>

                            <p className="text-gray-300 text-[17px] leading-[2.2] font-normal ">
                                I build SaaS platforms, web applications, and backend systems
                                with a strong focus on structure, scalability, and real-world
                                usability.
                            </p>

                            <p className="text-gray-300 text-[17px] leading-[2.2] font-normal">
                                I believe in clean architecture, performance optimization, and
                                intuitive user experiences. If it's slow, I optimize it; if it's
                                broken, I fix it.
                            </p>

                        </div>

                        {/* Journey */}

                        <div>

                            <h3 className="text-2xl lg:text-3xl font-bold mb-10 lg:mb-12">
                                My Journey
                            </h3>

                            <div className="relative border-l border-white/20 pl-10 space-y-12">

                                <div className="relative">

                                    <div
                                        className="
                                            absolute
                                            -left-[18px]
                                            top-2
                                            w-3
                                            h-3
                                            rounded-full
                                            bg-yellow-400
                                            border-4
                                            border-[#23263A]
                                        "
                                    />

                                    <h4 className="text-xl font-bold mb-3">
                                        2022
                                    </h4>

                                    <p className="text-gray-400 leading-8 text-[15px]">
                                        Started my journey into web development, building
                                        foundational projects with React and Node.js.
                                    </p>

                                </div>

                                <div className="relative">

                                    <div
                                        className="
                                            absolute
                                            -left-[18px]
                                            top-2
                                            w-3
                                            h-3
                                            rounded-full
                                            bg-yellow-400
                                            border-4
                                            border-[#23263A]
                                        "
                                    />

                                    <h4 className="text-xl font-bold mb-3">
                                        2023
                                    </h4>

                                    <p className="text-gray-400 leading-8 text-[15px]">
                                        Began taking on freelance work, successfully delivering
                                        e-commerce websites and portfolio projects for clients.
                                    </p>

                                </div>

                                <div className="relative">

                                    <div
                                        className="
                                                absolute
                                                -left-[18px]
                                                top-2
                                                w-3
                                                h-3
                                                rounded-full
                                                bg-yellow-400
                                                border-4
                                                border-[#23263A]
                                            "
                                    />

                                    <h4 className="text-xl font-bold mb-3">
                                        2023+
                                    </h4>

                                    <p className="text-gray-400 leading-8 text-[15px]">
                                        Secured internships annually, gaining hands-on experience
                                        in both Full-Stack and Machine Learning environments.
                                    </p>

                                </div>

                            </div>

                            <Link
                                href="/work-experience"
                                className="
                                    mt-8
                                    text-yellow-400
                                    font-semibold
                                    hover:translate-x-2
                                    transition-all
                                "
                            >
                                View my work experience & education →
                            </Link>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}