"use client";

import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import {
    FaGithub,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";

export default function Hero() {
    return (
        <section className="h-[88vh] lg:h-[92vh] bg-[#23263A] overflow-hidden">
            <div className="max-w-[1300px] mx-auto px-5 md:px-8 pt-6 lg:pt-8">

                <div className="grid lg:grid-cols-[0.85fr_1fr_0.85fr] gap-6 lg:gap-8 items-center">

                    {/* LEFT */}
                    <div
                        className="
                            relative
                            z-30
                            text-center
                            lg:text-left
                            order-2
                            lg:order-1
                            lg:-mr-40
                            xl:-mr-52
                            "
                    >

                        <h1 className="text-white font-bold leading-[0.9] text-[56px] sm:text-[70px] lg:text-[82px] xl:text-[92px] whitespace-nowrap">
                            Md Aquib
                        </h1>

                        <h1 className="text-white font-bold leading-[0.9] text-[56px] sm:text-[70px] lg:text-[82px] xl:text-[92px]">
                            Alam
                            <span className="text-yellow-400">.</span>
                        </h1>

                        <div className="w-16 h-1 bg-yellow-400 mt-6 lg:mt-8 mb-8 lg:mb-10 mx-auto lg:mx-0" />

                        <div className="flex justify-center lg:justify-start gap-8 text-white text-3xl mt-6">

                            <a
                                href="https://github.com/aquibalam3006"
                                target="_blank"
                            >
                                <FaGithub className="hover:text-yellow-400 transition" />
                            </a>

                            <a
                                href="#"
                                target="_blank"
                            >
                                <FaInstagram className="hover:text-yellow-400 transition" />
                            </a>

                            <a
                                href="https://linkedin.com/in/md-aquib-alam-290444311"
                                target="_blank"
                            >
                                <FaLinkedinIn className="hover:text-yellow-400 transition" />
                            </a>

                        </div>

                    </div>

                    {/* IMAGE */}
                    <div
                        className="
                            relative
                            flex
                            justify-center
                            items-end
                            order-1
                            lg:order-2
                            lg:-ml-40
                            xl:-ml-52
                            mt-2
                            lg:mt-4
                        "
                    >

                        <div
                            className="
                                absolute
                                w-[300px]
                                h-[300px]
                                lg:w-[500px]
                                lg:h-[500px]
                                rounded-full
                                bg-blue-500/20
                                blur-[120px]
                                bottom-10
                                "
                        />

                        <Image
                            src="/images/profile.png"
                            alt="Md Aquib Alam"
                            width={900}
                            height={1100}
                            priority
                          className="
                                relative
                                z-10
                                w-full
                                max-w-[600px]
                                lg:max-w-[680px]
                                h-auto
                                object-contain
                                translate-y-2
                                drop-shadow-[0_0_60px_rgba(0,0,0,0.5)]
                                "
                        />

                    </div>

                    {/* RIGHT */}
                    <div className="relative max-w-[520px] text-center lg:text-left mx-auto lg:mx-0 order-3 lg:-ml-12 xl:-ml-16">

                        {/* Projects Counter */}
                        <div
                            className="
                            absolute
                            top-0
                            right-0
                            text-right
                            hidden
                            lg:block
                            "
                        >

                            <h3 className="text-3xl font-bold text-white leading-none">
                                5+
                            </h3>

                            <p className="text-gray-400 mt-2 text-sm">
                                Projects Completed
                            </p>

                        </div>

                        {/* Hello */}
                        <h2 className="text-white text-5xl md:text-6xl xl:text-[82px] font-extralight leading-none mb-6">
                            Hello
                        </h2>

                        {/* Typewriter */}
                        <div className="text-lg md:text-2xl text-gray-300 mb-8 flex flex-wrap justify-center lg:justify-start gap-2">

                            <span>— I'm a</span>

                            <TypeAnimation
                                sequence={[
                                    "Full Stack Developer",
                                    2000,
                                    "Frontend Developer",
                                    2000,
                                    "Problem Solver",
                                    2000,
                                    "Freelancer",
                                    2000,
                                    "UI/UX Enthusiast",
                                    2000,
                                ]}
                                wrapper="span"
                                speed={40}
                                repeat={Infinity}
                                className="font-bold text-yellow-400"
                            />

                        </div>

                        <div className="space-y-4 mb-12">

                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <span className="text-yellow-400 text-xl">✓</span>
                                <p className="text-gray-300">
                                    Building functional and scalable web apps
                                </p>
                            </div>

                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <span className="text-yellow-400 text-xl">✓</span>
                                <p className="text-gray-300">
                                    Expertise in MongoDB, Express, React, Node.js
                                </p>
                            </div>

                            <div className="flex items-center justify-center lg:justify-start gap-3">
                                <span className="text-yellow-400 text-xl">✓</span>
                                <p className="text-gray-300">
                                    Focus on clean architecture and performance
                                </p>
                            </div>

                        </div>

                        <div className="flex justify-center lg:justify-start">

                            <button
                                className="
                                        group
                                        text-white
                                        font-semibold
                                        text-lg lg:text-xl
                                        border-b
                                        border-white
                                        pb-1
                                        hover:text-yellow-400
                                        hover:border-yellow-400
                                        transition-all
                                        "
                            >
                                {/* Wanna know how? */}

                                {/* <span className="ml-2 group-hover:ml-4 transition-all duration-300">
                                    →
                                </span> */}

                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}