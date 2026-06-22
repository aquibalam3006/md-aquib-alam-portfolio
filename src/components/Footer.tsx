"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const pathname = usePathname();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <footer className="bg-[#1E2133] border-t border-white/10 relative overflow-hidden">

        <div className="max-w-[1300px] mx-auto px-5 md:px-8 py-10 lg:py-14">
          
          <div className="w-full h-px bg-white/10 mb-10" />

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-10">

            {/* About */}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >

              <h3 className="text-white text-3xl lg:text-4xl font-black mb-4">
                <span className="text-yellow-400">
                  Md Aquib Alam
                </span>
              </h3>

              <p className="text-gray-300 text-base mb-2">
                Full Stack Developer
              </p>

              <p className="text-gray-400 text-sm leading-6 max-w-[260px]">
                Building functional and scalable
                digital products.
              </p>

              <a
                href="mailto:mdaquibalam2002@gmail.com"
                className="
                  inline-block
                  mt-5
                  text-yellow-400
                  font-medium
                  hover:underline
                "
              >
                mdaquibalam2002@gmail.com
              </a>

            </motion.div>

            {/* Navigation */}

            <div>

              <h4 className="text-white font-bold text-base mb-4">
                Navigation
              </h4>

              <div className="flex flex-col gap-2 text-sm">

                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`
                      transition-all
                      hover:text-yellow-400

                      ${
                        pathname === link.href
                          ? "text-yellow-400 font-medium"
                          : "text-gray-400"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                ))}

              </div>

            </div>

            {/* Services */}

            <div>

              <h4 className="text-white font-bold text-base mb-4">
                Services
              </h4>

              <div className="flex flex-col gap-2 text-sm text-gray-400">

                <span>Full Stack Development</span>
                <span>MERN Stack Applications</span>
                <span>SaaS Development</span>
                <span>API Integration</span>
                <span>Technical Consulting</span>

              </div>

            </div>

            {/* Connect */}

            <div>

              <h4 className="text-white font-bold text-lg mb-5">
                Connect
              </h4>

              <div className="flex gap-4 mb-6">

                <a
                  href="https://github.com/aquibalam3006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-11 h-11

                    rounded-xl
                    bg-[#2B2E46]

                    flex
                    items-center
                    justify-center

                    text-white

                    hover:bg-yellow-400
                    hover:text-black
                    hover:scale-105

                    transition-all
                  "
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://linkedin.com/in/md-aquib-alam-290444311"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-11 h-11

                    rounded-xl
                    bg-[#2B2E46]

                    flex
                    items-center
                    justify-center

                    text-white

                    hover:bg-yellow-400
                    hover:text-black
                    hover:scale-105

                    transition-all
                  "
                >
                  <FaLinkedinIn size={20} />
                </a>

              </div>

              <button
                onClick={scrollToTop}
                className="
                  text-yellow-400
                  font-semibold
                  tracking-[1px]
                  text-sm

                  hover:translate-x-1
                  transition-all
                "
              >
                BACK TO TOP ↑
              </button>

            </div>

          </div>

          {/* Bottom */}

          <div
            className="
              border-t
              border-white/10

              mt-8

              pt-5

              flex
              flex-col
              md:flex-row

              justify-between
              items-center

              gap-4
            "
          >

            <p className="text-gray-400 text-sm text-center md:text-left">

              © 2026

              <span className="font-bold text-white ml-1">
                Md Aquib Alam
              </span>

              . All Rights Reserved.

            </p>

            <div className="flex gap-5 md:gap-8 text-sm">

              <span className="text-gray-500 hover:text-yellow-400 cursor-pointer">
                Privacy Policy
              </span>

              <span className="text-gray-500 hover:text-yellow-400 cursor-pointer">
                Terms
              </span>

              <Link
                href="/contact"
                className="text-gray-500 hover:text-yellow-400"
              >
                Contact
              </Link>

            </div>

          </div>

        </div>

      </footer>

      {/* Floating Button */}

      <button
        onClick={scrollToTop}
        className="
          fixed

          bottom-5
          right-5

          md:bottom-8
          md:right-8

          z-50

          w-12 h-12

          rounded-full

          bg-yellow-400
          text-black

          shadow-xl

          flex
          items-center
          justify-center

          hover:scale-110

          transition-all
        "
      >
        <FiArrowUp size={18} />
      </button>

    </>
  );
}