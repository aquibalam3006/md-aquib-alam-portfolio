"use client";
import Link from "next/link";

export default function ProjectsBanner() {
  const projects = [
    "FOOD DELIVERY APP",
    "HEALTHCARE APP",
    "PORTFOLIO WEBSITE",
    "E-COMMERCE WEBSITE - TWO GOOD CO.",
    "WEATHER PROJECT",
    "NYI KIRAN NGO",
  ];

  return (
    <section className="relative bg-[#ECECEC] overflow-hidden border-y border-gray-300">

      {/* Scrolling Text */}
      <div className="whitespace-nowrap py-2 animate-marquee">
        {[...projects, ...projects].map((project, index) => (
          <span
            key={index}
            className="mx-8 text-xl lg:text-2xl font-bold tracking-wide text-gray-400 uppercase"
          >
            {project}
          </span>
        ))}
      </div>

      {/* Center Button */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <Link
          href="/projects"
          className="
              inline-flex
              items-center

              bg-black
              text-white

              px-6
              lg:px-8

              py-2.5

              rounded-full

              text-sm
              lg:text-base

              font-semibold

              shadow-lg

              hover:scale-105
              hover:bg-yellow-400
              hover:text-black

              transition-all
              duration-300
            "
        >
          VIEW ALL PROJECTS →
        </Link>
      </div>

    </section>
  );
}