"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import { projectDetails } from "@/data/projectDetails";




export default function ProjectsPage() {

  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section className="bg-[#23263A] min-h-screen pt-28 pb-16 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
            Featured Work
          </p>

          <h1 className="font-black leading-none flex items-center justify-center gap-3">

            <span className="text-white text-4xl md:text-5xl lg:text-6xl">
              MY
            </span>

            <span className="text-gray-500 text-4xl md:text-5xl lg:text-6xl">
              PROJECTS
            </span>

          </h1>

          <p
            className="
              max-w-[720px]
              mx-auto
              mt-6
              text-gray-400
              text-sm
              md:text-base
              leading-7
            "
          >
            A showcase of real-world projects focused on full-stack
            development, scalable architecture, and practical problem
            solving. Each project reflects my approach to building
            clean, efficient, and user-friendly digital products.
          </p>

        </div>

        <Link
          href="/services"
          className="block mt-16"
        >
          <div
            className="
                  bg-[#2B2E46]
                  border
                  border-yellow-400/30
                  rounded-[32px]

                  py-8
                  px-6

                  text-center

                  hover:border-yellow-400
                  hover:-translate-y-1

                  transition-all
                  duration-300
                "
          >

            <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
              Need Custom Development?
            </h2>

            <p
              className="
                text-gray-400
                max-w-[600px]
                mx-auto
                text-sm md:text-base
                leading-7
                mb-5
              "
            >
              Explore my services including MERN Stack
              development, SaaS solutions, API integrations,
              portfolio websites, and scalable web applications.
            </p>

            <span
              className="
                  inline-flex
                  px-5
                  py-2.5
                  rounded-full
                  border
                  border-yellow-400
                  text-yellow-400
                  text-sm
                  font-medium
                "
            >
              First consultancy is free!
            </span>

          </div>
        </Link>

        {/* Divider */}

        <div className="w-full h-px bg-white/10 mb-12" />

        {/* Projects */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                    group
                    bg-[#2B2E46]
                    rounded-3xl
                    overflow-hidden
                    border
                    border-white/10
                    h-full
                    hover:border-yellow-400/40
                    hover:-translate-y-2
                    transition-all
                    duration-500
                    "
            >

              <div className="relative h-[260px] overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="
                        object-cover
                        transition-all
                        duration-700
                        group-hover:scale-105
                      "
                />

              </div>

              <div className="p-6">

                <span className="text-yellow-400 font-semibold text-sm">
                  0{index + 1}
                </span>

                <h3 className="text-white text-2xl font-bold mt-3 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        bg-yellow-400/10
                        text-yellow-400
                      "
                    >
                      {item}
                    </span>
                  ))}

                </div>

                <div className="border-t border-white/10 pt-5">

                  <div className="flex items-center justify-between">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-white
                        text-sm
                        hover:text-yellow-400
                      "
                    >
                      Live Demo
                    </a>

                    <button
                      onClick={() => {
                        setSelectedProject(
                          index === 0
                            ? projectDetails.healthcare
                            : projectDetails.food
                        );

                        setOpen(true);
                      }}
                      className="
                            px-4
                            py-2
                            rounded-full
                            border
                            border-white/10
                            text-white
                            text-sm

                            hover:bg-yellow-400
                            hover:text-black

                            transition-all
                         "
                    >
                      View Details
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                          text-white
                          text-sm
                          hover:text-yellow-400
                        "
                    >
                      Source Code
                    </a>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>


      </div>

      <Link
        href="/contact"
        className="
                fixed
                bottom-8
                right-24
                z-50

                bg-black
                text-white

                px-6
                py-3

                rounded-full

                font-semibold

                hover:bg-yellow-400
                hover:text-black
                hover:scale-105

                transition-all
              "
      >
        Book a Service →
      </Link>

      <ProjectModal
        open={open}
        onClose={() => setOpen(false)}
        project={selectedProject}
      />
    </section >

  )
}
