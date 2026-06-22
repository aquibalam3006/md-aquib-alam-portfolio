"use client";

import Link from "next/link";

export default function ServiceCTA() {
  return (
    <section className="bg-[#23263A] py-8 lg:py-10">

      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Divider */}

        <div className="w-full h-px bg-white/10 mb-8" />

        {/* CTA */}

        <div className="flex justify-center">

          <Link
            href="/services"
            className="
              bg-black
              text-white
              px-10
              py-4
              rounded-2xl
              text-base
              md:text-lg
              font-semibold
              flex
              items-center
              gap-3

              hover:bg-yellow-400
              hover:text-black
              hover:scale-105

              transition-all
              duration-300
            "
          >
            Book a Service / Learn More

            <span className="text-xl">
              →
            </span>

          </Link>

        </div>

      </div>

    </section>
  );
}