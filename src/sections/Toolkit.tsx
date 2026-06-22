"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { toolkit } from "@/data/toolkit";

export default function Toolkit() {
  return (
    <section className="bg-[#23263A] py-12 lg:py-16 overflow-hidden">

      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Heading */}

        {/* Heading */}

        <div className="mb-12">

          <div className="flex flex-col xl:flex-row xl:justify-between xl:items-end gap-6">

            <div>
              <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
                The Tech Behind The Work
              </p>

              <h2 className="font-black leading-none">
                <span className="block text-white text-5xl md:text-6xl xl:text-7xl">
                  MY
                </span>

                <span className="block text-gray-500 text-5xl md:text-6xl xl:text-7xl">
                  TOOLKIT
                </span>
              </h2>
            </div>

          </div>

          {/* Divider */}

          <div className="w-full h-px bg-white/10 mt-10" />

        </div>

        {/* Grid */}

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-5
            gap-4
            lg:gap-5
          "
        >

          {toolkit.map((tool, index) => (

            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.04,
              }}
              className="
                group
                bg-[#2B2E46]
                border
                border-white/10
                rounded-xl
                p-4
                md:p-5

                flex
                flex-col
                items-center
                justify-center

                hover:-translate-y-2
                hover:border-yellow-400/40
                hover:shadow-[0_0_30px_rgba(250,204,21,0.12)]

                transition-all
                duration-300
              "
            >

              <div className="relative w-12 h-12 md:w-14 md:h-14 mb-4">

                <Image
                  src={tool.icon}
                  alt={tool.name}
                  fill
                  sizes="64px"
                  className="
                    object-contain
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                />

              </div>

              <p
                className="
                  text-gray-300
                  text-sm
                  font-medium
                  text-center

                  group-hover:text-yellow-400
                  transition-all
                "
              >
                {tool.name}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}