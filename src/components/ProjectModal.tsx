"use client";

import Image from "next/image";
import { FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({
    open,
    onClose,
    project,
}: any) {
    return (
        <AnimatePresence>

            {open && (

                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="
                            fixed
                            inset-0
                            bg-black/80
                            backdrop-blur-md
                            z-[999]
                            "
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 40 }}
                        className="
                                fixed
                                left-1/2
                                top-1/2
                                -translate-x-1/2
                                -translate-y-1/2

                                z-[1000]

                                w-[95%]
                                max-w-[950px]

                                max-h-[90vh]
                                overflow-y-auto

                                bg-[#2B2E46]
                                border
                                border-white/10

                                rounded-3xl
                                "
                    >

                        <button
                            onClick={onClose}
                            className="
                                absolute
                                top-6
                                right-6
                                text-white
                            "
                        >
                            <FiX size={28} />
                        </button>

                        <div className="p-6 md:p-8">

                            <h2 className="text-4xl font-bold text-white mb-8">
                                {project.title}
                            </h2>

                            <div className="relative h-[280px] md:h-[380px] rounded-2xl overflow-hidden mb-8">

                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                />

                            </div>

                            <div className="bg-[#23263A] rounded-2xl border border-white/10 p-6">

                                <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                    Project Overview
                                </h3>

                                <p className="text-gray-300 leading-8">
                                    {project.overview}
                                </p>

                            </div>

                            <div className="space-y-10">

                                <div className="
                                            bg-[#23263A]
                                            border
                                            border-white/10
                                            rounded-2xl
                                            p-6
                                            ">
                                    <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                        The Problem
                                    </h3>

                                    <p className="text-gray-300 whitespace-pre-line leading-8">
                                        {project.problem}
                                    </p>
                                </div>

                                <div className="
                                        bg-[#23263A]
                                        border
                                        border-white/10
                                        rounded-2xl
                                        p-6
                                        ">
                                    <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                        Solution & Process
                                    </h3>

                                    <p className="text-gray-300 whitespace-pre-line leading-8">
                                        {project.solution}
                                    </p>
                                </div>

                                <div className="
                                        bg-[#23263A]
                                        border
                                        border-white/10
                                        rounded-2xl
                                        p-6
                                        ">
                                    <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                        Key Challenges
                                    </h3>

                                    <p className="text-gray-300 whitespace-pre-line leading-8">
                                        {project.challenges}
                                    </p>
                                </div>

                                <div className="
                                        bg-[#23263A]
                                        border
                                        border-white/10
                                        rounded-2xl
                                        p-6
                                        ">
                                    <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                        Future Scope
                                    </h3>

                                    <p className="text-gray-300 whitespace-pre-line leading-8">
                                        {project.future}
                                    </p>
                                </div>

                                <div
                                    className="
                                        bg-[#23263A]
                                        border
                                        border-white/10
                                        rounded-2xl
                                        p-6
                                    "
                                >

                                    <h3 className="text-yellow-400 text-xl font-bold mb-4">
                                        Technologies Used
                                    </h3>

                                    <div className="flex flex-wrap gap-3">

                                        {project.technologies?.map((tech: string) => (

                                            <span
                                                key={tech}
                                                className="
                                                    px-4
                                                    py-2
                                                    rounded-full
                                                    bg-yellow-400/10
                                                    text-yellow-400
                                                    text-sm
                                                    "
                                            >
                                                {tech}
                                            </span>

                                        ))}

                                    </div>

                                </div>

                            </div>

                        </div>

                        <div
                            className="
                                sticky
                                bottom-0
                                bg-[#2B2E46]
                                border-t
                                border-white/10

                                p-5

                                flex
                                justify-end
                                gap-4
                            "
                        >

                            <a
                                href={project.github}
                                target="_blank"
                                className="
                                        px-5
                                        py-3

                                        rounded-xl

                                        border
                                        border-white/10

                                        text-white

                                        hover:border-yellow-400
                                        "
                            >
                                Source Code
                            </a>

                            <a
                                href={project.live}
                                target="_blank"
                                className="
                                        px-5
                                        py-3

                                        rounded-xl

                                        bg-yellow-400
                                        text-black
                                        font-semibold
                                        "
                            >
                                Live Demo
                            </a>

                        </div>

                    </motion.div>
                </>
            )}

        </AnimatePresence>
    );
}