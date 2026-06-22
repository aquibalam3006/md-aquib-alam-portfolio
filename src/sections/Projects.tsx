"use client";

import Image from "next/image";
import Link from "next/link";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section className="bg-[#23263A] pt-10 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      <div className="max-w-[1250px] mx-auto px-5 md:px-8">

        {/* Heading */}

        <div className="flex flex-col xl:flex-row justify-between xl:items-end gap-8 mb-14 lg:mb-20">

          <div>
            <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
              Featured Works
            </p>

            <h2 className="font-black leading-none">
              <span className="block text-white text-4xl md:text-5xl xl:text-[78px]">
                RECENT
              </span>

              <span className="block text-gray-500 text-4xl md:text-5xl xl:text-[78px]">
                PROJECTS
              </span>
            </h2>
          </div>

          <p className="max-w-[380px] text-gray-400 text-[15px] leading-7 xl:text-right">
            Building functional, scalable MERN Stack applications
            with a focus on performance, clean architecture and
            user experience.
          </p>

        </div>
        <div className="w-full h-px bg-white/10 mb-10 lg:mb-12" />

        {/* Project Cards */}

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="
                group
                bg-[#2B2E46]
                rounded-3xl
                overflow-hidden
                border
                border-white/10
                hover:-translate-y-2
                hover:border-yellow-400/40
                hover:shadow-[0_15px_40px_rgba(0,0,0,0.35)]
                transition-all
                duration-500
              "
            >

              {/* Image */}

              <div className="relative h-[190px] sm:h-[220px] lg:h-[240px] overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 700px"
                  className="
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-105
                  "
                />

              </div>

              {/* Content */}

              <div className="p-5 lg:p-6">

                {/* Tech Stack */}

                <div className="flex flex-wrap gap-2 mb-5">

                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-3
                        py-1
                        text-xs
                        rounded-full
                        bg-yellow-400/10
                        text-yellow-400
                      "
                    >
                      {item}
                    </span>
                  ))}

                </div>

                {/* Title */}

                <h3 className="text-white text-xl lg:text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                {/* Description */}

                <p className="text-gray-400 text-[15px] leading-7 mb-6">
                  {project.description}
                </p>

                {/* Links */}

                <div className="border-t border-white/10 pt-5">

                  <div className="flex flex-wrap items-center gap-6">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        items-center
                        gap-2
                        text-white
                        font-semibold
                        hover:text-yellow-400
                        transition-all
                      "
                    >
                      <FiExternalLink size={18} />
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        items-center
                        gap-2
                        text-gray-300
                        font-semibold
                        hover:text-yellow-400
                        transition-all
                      "
                    >
                      <FiGithub size={18} />
                      Source Code
                    </a>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}

        <div className="mt-12 flex justify-center">

          <Link
            href="/projects"
            className="
                bg-black
                text-white

                px-8
                py-3

                rounded-xl

                font-medium
                text-sm

                flex
                items-center
                gap-4

                hover:bg-yellow-400
                hover:text-black

                transition-all
                duration-300
              "
          >
            <span className="whitespace-nowrap">
              Explore all projects, case studies, and detailed breakdowns of how each system was built.
            </span>

            <span className="text-lg">
              →
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}