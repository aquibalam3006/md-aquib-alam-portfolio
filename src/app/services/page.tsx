"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "Website Development",
    description:
      "Modern, responsive, and high-performance websites tailored for businesses, startups, and personal brands.",
    icon: "01",
  },
  {
    title: "MERN Stack Applications",
    description:
      "Scalable full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
    icon: "02",
  },
  {
    title: "SaaS Development",
    description:
      "Complete SaaS solutions with authentication, dashboards, subscriptions, and cloud deployment.",
    icon: "03",
  },
  {
    title: "Backend & API Development",
    description:
      "Secure REST APIs, database architecture, authentication systems, and server-side logic.",
    icon: "04",
  },
  {
    title: "Hosting & Deployment",
    description:
      "Production deployment on Vercel, VPS, cloud platforms, domain setup, and server configuration.",
    icon: "05",
  },
  {
    title: "Email Configuration",
    description:
      "Professional business email setup, SMTP integration, and automated email workflows.",
    icon: "06",
  },
  {
    title: "Technical Consulting",
    description:
      "Guidance on architecture, performance optimization, technology selection, and project planning.",
    icon: "07",
  },
  {
    title: "Software Issue Fixing",
    description:
      "Debugging, performance improvements, bug fixing, and maintenance for existing applications.",
    icon: "08",
  },
];

export default function Services() {
  return (
    <section className="bg-[#23263A] pt-28 lg:pt-32 pb-14 lg:pb-20 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Heading */}

        <div className="mb-10">

          <div className="text-center mb-8">

            <p className="uppercase tracking-[6px] text-yellow-400 text-xs md:text-sm mb-3">
              What I Offer
            </p>

            <h2 className="font-black leading-none text-3xl md:text-4xl lg:text-5xl">
              <span className="text-white">MY </span>

              <span className="text-gray-500">
                SERVICES
              </span>
            </h2>

          </div>
        </div>

        {/* Intro Content */}

        <div className="max-w-[900px] mx-auto text-center mb-10">

          <p className="text-gray-300 text-lg md:text-xl leading-9 mb-5">
            I specialize in crafting high-performance web applications
            that solve real-world problems. Whether you need a custom
            dashboard, a full-stack solution, or a scalable digital product,
            I have the expertise to bring your vision to life.
          </p>

          <p className="text-gray-500 text-base md:text-lg leading-8">
            Each service reflects a structured approach—from planning and
            development to deployment and ownership—so you get systems that
            are built to last, not just to launch.
          </p>

        </div>

        {/* Divider */}


        <div className="w-full h-[1px] bg-white/10 mb-10" />

        {/* Services Grid */}

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

          {services.map((service, index) => (

            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              className="
                group
                bg-[#2B2E46]
                border
                border-white/10
                rounded-2xl
                p-6

                hover:border-yellow-400/40
                hover:-translate-y-1
                hover:shadow-[0_0_30px_rgba(250,204,21,0.08)]

                transition-all
                duration-300
              "
            >

              <div
                className="
                  w-12
                  h-12
                  rounded-xl

                  bg-yellow-400/10
                  text-yellow-400

                  flex
                  items-center
                  justify-center

                  text-sm
                  font-bold

                  mb-5
                "
              >
                {service.icon}
              </div>

              <h3 className="text-white text-xl font-bold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {service.description}
              </p>

            </motion.div>

          ))}

        </div>

        {/* CTA */}

        <div
          className="
            mt-12
            bg-[#2B2E46]
            border
            border-white/10
            rounded-3xl
            p-8
            text-center
          "
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to build something amazing?
          </h3>

          <p className="text-gray-400 max-w-[650px] mx-auto leading-7 mb-8">
            Whether you need a complete web application,
            SaaS platform, API integration, or technical consulting,
            let's discuss your project.
          </p>

          <Link
            href="/contact"
            className="
              inline-flex
              items-center
              gap-3

              bg-black
              text-white

              px-8
              py-4

              rounded-xl
              font-semibold

              hover:bg-yellow-400
              hover:text-black

              transition-all
            "
          >
            Book Free Consultation →
          </Link>
        </div>

      </div>
    </section>
  );
}