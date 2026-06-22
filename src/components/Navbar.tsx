"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`
          fixed
          top-0
          left-0
          w-full
          z-50
          transition-all
          duration-300
          ${scrolled
            ? "bg-[#23263A]/95 backdrop-blur-xl border-b border-white/10"
            : "bg-[#23263A]/70 backdrop-blur-md"
          }
        `}
      >
        <div className="max-w-[1500px] mx-auto px-6 lg:px-8">

          <div className="h-16 lg:h-[68px] flex items-center justify-between">

            {/* Logo */}

            <Link
              href="/"
              className="text-xl lg:text-2xl font-bold"
            >
              <span className="text-white">Md</span>{" "}
              <span className="text-yellow-400">
                Aquib Alam
              </span>
            </Link>

            {/* Right Side */}

            <div className="flex items-center gap-6 lg:gap-10">

              <Link
                href="/contact"
                className="
                    hidden
                    md:block
                    text-[15px]
                    font-medium
                    text-white
                    hover:text-yellow-400
                    transition
                    "
              >
                Contact
              </Link>

              <Link
                href="/contact"
                className="
                    hidden
                    md:block
                    text-[15px]
                    font-medium
                    text-white
                    border-b
                    border-white/60
                    hover:text-yellow-400
                    hover:border-yellow-400
                    transition
                    "
              >
                Book Appointment
              </Link>

              <button
                onClick={() => setOpen(true)}
                className="
                  text-white
                  hover:text-yellow-400
                  transition
                "
              >
                <FiMenu size={28} />
              </button>

            </div>

          </div>

        </div>
      </header>

      {/* Drawer */}

      <AnimatePresence>

        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="
                fixed
                inset-0
                bg-black/70
                backdrop-blur-sm
                z-[90]
              "
            />

            <motion.aside
              initial={{ x: 350 }}
              animate={{ x: 0 }}
              exit={{ x: 350 }}
              transition={{ duration: 0.3 }}
              className="
                fixed
                top-0
                right-0
                h-screen
                w-[280px]
                lg:w-[300px]
                bg-[#1A1D2E]
                border-l
                border-white/10
                z-[100]
                overflow-y-auto
              "
            >
              <div className="p-6">

                {/* Top */}

                <div className="flex items-center justify-between mb-8">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-yellow-400
                      text-black
                      font-black
                      text-lg
                      flex
                      items-center
                      justify-center
                    "
                  >
                    AA
                  </div>

                  <button
                    onClick={() => setOpen(false)}
                    className="
                      text-white
                      hover:text-yellow-400
                    "
                  >
                    <FiX size={30} />
                  </button>

                </div>

                {/* Resume */}

                <a
                  href="/resume/Aquib_Alam_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                          w-full
                          flex
                          items-center
                          justify-center

                          py-3
                          mb-8

                          rounded-xl

                          bg-yellow-400
                          text-black
                          font-semibold

                          hover:scale-[1.02]
                          transition-all
                        "
                >
                  View Resume
                </a>

                {/* Links */}

                <div className="flex flex-col gap-5">

                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Home
                  </Link>

                  <Link
                    href="/#about"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    About Me
                  </Link>

                  <Link
                    href="/projects"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Projects
                  </Link>

                  <Link
                    href="/services"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Services
                  </Link>

                  <Link
                    href="/testimonials"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Testimonials
                  </Link>

                  <Link href="/work-experience"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Experience
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="text-white text-lg font-medium hover:text-yellow-400"
                  >
                    Contact
                  </Link>

                </div>

                {/* Social */}

                <div className="border-t border-white/10 mt-8 pt-6">

                  <div className="flex gap-6">

                    <a
                      href="https://github.com/aquibalam3006"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-white
                        hover:text-yellow-400
                        transition
                      "
                    >
                      <FaGithub size={24} />
                    </a>

                    <a
                      href="https://linkedin.com/in/md-aquib-alam-290444311"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-white
                        hover:text-yellow-400
                        transition
                      "
                    >
                      <FaLinkedinIn size={24} />
                    </a>

                  </div>

                </div>

              </div>

            </motion.aside>
          </>
        )}

      </AnimatePresence>
    </>
  );
}