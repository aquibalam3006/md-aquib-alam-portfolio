"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!name || !email || !subject || !message) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (res.ok) {
        toast.success("Message sent successfully 🎉");

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Failed to send message");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#23263A] py-12 lg:py-16 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col xl:flex-row xl:justify-between xl:items-end gap-6">

            <div>

              <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
                Start A Project
              </p>

              <h2 className="font-black leading-none">
                <span className="block text-white text-5xl md:text-6xl xl:text-7xl">
                  READY TO
                </span>

                <span className="block text-gray-500 text-5xl md:text-6xl xl:text-7xl">
                  COLLABORATE?
                </span>
              </h2>

            </div>

          </div>

          <div className="w-full h-px bg-white/10 mt-10" />

        </motion.div>

        {/* Content */}

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-white text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Ready to build
              <br />
              something amazing?
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-7 max-w-[500px]">
              Whether you want to discuss a project,
              need help, or explore startup ideas,
              feel free to send a quick message.
            </p>

            <div className="w-20 h-[2px] bg-yellow-400 my-8 lg:my-10" />

            <p className="text-gray-400 text-base md:text-lg leading-7 max-w-[500px] mb-10">
              I usually respond within 24 hours.
              For detailed discussions, project
              planning, and long-term collaboration,
              visit the full contact page.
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
                md:px-10

                py-4
                md:py-5

                rounded-2xl
                font-semibold

                hover:bg-yellow-400
                hover:text-black
                hover:scale-105

                transition-all
              "
            >
              Go To Full Contact Page →
            </Link>
          </motion.div>

          {/* Right Side Form */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              bg-[#2B2E46]
              border
              border-white/10

              rounded-2xl

              p-5
              md:p-6
            "
          >

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full

                  bg-[#23263A]
                  border
                  border-white/10

                  rounded-xl

                  px-4
                  py-3.5

                  text-white

                  outline-none

                  focus:border-yellow-400
                  focus:shadow-[0_0_20px_rgba(250,204,21,0.15)]

                  transition-all
                "
              />

              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full

                  bg-[#23263A]
                  border
                  border-white/10

                  rounded-xl

                  px-4
                  py-3.5

                  text-white

                  outline-none

                  focus:border-yellow-400
                  focus:shadow-[0_0_20px_rgba(250,204,21,0.15)]

                  transition-all
                "
              />

              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="
                  w-full

                  bg-[#23263A]
                  border
                  border-white/10

                  rounded-xl

                  px-4
                  py-3.5

                  text-white

                  outline-none

                  focus:border-yellow-400
                  focus:shadow-[0_0_20px_rgba(250,204,21,0.15)]

                  transition-all
                "
              />

              <textarea
                rows={4}
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="
                  w-full

                  bg-[#23263A]
                  border
                  border-white/10

                  rounded-xl

                  p-5

                  text-white

                  outline-none
                  resize-none

                  focus:border-yellow-400
                  focus:shadow-[0_0_20px_rgba(250,204,21,0.15)]

                  transition-all
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full

                  bg-black
                  text-white

                  py-3.5

                  rounded-xl

                  font-semibold
                  text-base
                  md:text-lg

                  hover:bg-yellow-400
                  hover:text-black
                  hover:scale-[1.02]

                  transition-all

                  disabled:opacity-50
                  disabled:cursor-not-allowed
                "
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>

            <div className="border-t border-white/10 mt-8 pt-8 text-center">

              <p className="text-gray-400 mb-4">
                Need a meeting or detailed discussion?
              </p>

              <Link
                href="/contact"
                className="
                  text-yellow-400
                  font-semibold
                  hover:underline
                "
              >
                Go To Full Contact Page →
              </Link>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}