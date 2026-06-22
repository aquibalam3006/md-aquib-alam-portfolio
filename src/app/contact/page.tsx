"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    FiMail,
    FiGithub,
    FiLinkedin,
    FiCalendar,
    FiExternalLink,
} from "react-icons/fi";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setLoading(true);

        try {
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
                alert("Message sent successfully 🚀");

                setName("");
                setEmail("");
                setSubject("");
                setMessage("");
            } else {
                alert("Failed to send message");
            }
        } catch (error) {
            alert("Something went wrong");
        }

        setLoading(false);
    };
    return (
        <section className="bg-[#23263A] min-h-screen pt-24 pb-16">
            <div className="max-w-[1300px] mx-auto px-5 md:px-8">

                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-[850px] mx-auto mb-12"
                >
                    <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
                        Start A Project
                    </p>

                    <h1 className="font-black leading-none mb-6">
                        <span className="block text-white text-4xl md:text-5xl lg:text-6xl">
                            LET'S MAKE IT
                        </span>

                        <span className="block text-gray-500 text-4xl md:text-5xl lg:text-6xl">
                            HAPPEN.
                        </span>
                    </h1>

                    <p className="text-gray-400 text-base md:text-lg leading-8 max-w-[700px] mx-auto">
                        Whether you need a full-stack web application,
                        SaaS platform, MERN project, portfolio website,
                        or technical consultation, let's discuss your
                        idea and build something impactful together.
                    </p>

                    <div className="mt-8">
                        <span className="inline-block px-5 py-2.5 rounded-full border border-yellow-400 text-yellow-400 text-sm font-medium">
                            Your first consultancy session is absolutely free.
                        </span>
                    </div>

                    <p className="mt-8 text-gray-500 uppercase tracking-[4px] text-xs">
                        Available weekends (Saturday & Sunday) · Fast response within 24 hours
                    </p>

                    <div className="flex flex-wrap justify-center gap-5 mt-10">

                        <a
                            href="https://calendly.com/mdaquib3006/30min"
                            target="_blank"
                            className="
                                bg-yellow-400
                                text-black
                                px-6
                                py-3
                                rounded-xl
                                font-semibold
                                hover:scale-105
                                transition-all
                            "
                        >
                            Book 15-Min Call →
                        </a>

                        <a
                            href="https://docs.google.com/forms/d/e/1FAIpQLSfKMNVj_ZgI8yW2L05zks21_9iBCLWbu-FkJG_6OpZ6L9FiyA/viewform"
                            target="_blank"
                            className="
                                border
                                border-yellow-400
                                text-yellow-400
                                px-8
                                py-4
                                rounded-2xl
                                font-semibold
                                hover:bg-yellow-400
                                hover:text-black
                                transition-all
                            "
                        >
                            Fill Appointment Form →
                        </a>

                    </div>
                </motion.div>
                <div className="w-full h-[1px] bg-white/10 mt-10" />

                {/* Content */}
                <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="
                            bg-[#2B2E46]
                            rounded-3xl
                            p-6 lg:p-8
                            border border-white/10
                        "
                    >
                        <h2 className="text-white text-2xl font-bold mb-3">
                            Drop me a line
                        </h2>

                        <p className="text-gray-400 mb-8">
                            Prefer email? Fill this out and I'll get back to you within 24 hours.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            <div className="grid md:grid-cols-2 gap-5">

                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                    className="
                                        w-full
                                        bg-[#23263A]
                                        border border-white/10
                                        rounded-xl
                                        px-4 py-3
                                        text-white
                                        outline-none
                                        focus:border-yellow-400
                                    "
                                />

                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    className="
                                        w-full
                                        bg-[#23263A]
                                        border border-white/10
                                        rounded-xl
                                        px-4 py-3
                                        text-white
                                        outline-none
                                        focus:border-yellow-400
                                    "
                                />

                            </div>

                            <input
                                type="text"
                                placeholder="Subject"
                                value={subject}
                                onChange={(e) =>
                                    setSubject(e.target.value)
                                }
                                className="
                                    w-full
                                    bg-[#23263A]
                                    border border-white/10
                                    rounded-xl
                                    px-4 py-3
                                    text-white
                                    outline-none
                                    focus:border-yellow-400
                                    "
                            />

                            <textarea
                                rows={5}
                                placeholder="Tell me about your project..."
                                value={message}
                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }
                                className="
                                    w-full
                                    bg-[#23263A]
                                    border border-white/10
                                    rounded-xl
                                    p-4
                                    text-white
                                    outline-none
                                    resize-none
                                    focus:border-yellow-400
                                    "
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="
                                    w-full
                                    bg-black
                                    text-white
                                    py-4
                                    rounded-xl
                                    font-semibold
                                    hover:bg-yellow-400
                                    hover:text-black
                                    transition-all
                                    "
                            >
                                {loading
                                    ? "Sending..."
                                    : "Send Message"}
                            </button>

                        </form>
                    </motion.div>

                    {/* Right Side */}
                    <div className="space-y-8">

                        {/* Direct Channels */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="
                                bg-[#2B2E46]
                                rounded-3xl
                                p-6
                                border border-white/10
                            "
                        >
                            <h3 className="text-white text-xl font-bold mb-6">
                                Direct Channels
                            </h3>

                            <div className="space-y-4">

                                <a
                                    href="mailto:mdaquibalam2002@gmail.com"
                                    className="flex items-center gap-4 p-3 rounded-xl bg-[#23263A] hover:border-yellow-400 border border-transparent transition-all"
                                >
                                    <FiMail className="text-yellow-400 text-xl" />

                                    <div>
                                        <p className="text-gray-400 text-xs">EMAIL</p>
                                        <p className="text-white">
                                            mdaquibalam2002@gmail.com
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href="https://linkedin.com/in/md-aquib-alam-290444311"
                                    target="_blank"
                                    className="flex items-center gap-4 p-3 rounded-xl bg-[#23263A] hover:border-yellow-400 border border-transparent transition-all"
                                >
                                    <FiLinkedin className="text-yellow-400 text-xl" />

                                    <div>
                                        <p className="text-gray-400 text-xs">LINKEDIN</p>
                                        <p className="text-white">
                                            Connect Professionally
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href="https://github.com/aquibalam3006"
                                    target="_blank"
                                    className="flex items-center gap-4 p-3 rounded-xl bg-[#23263A] hover:border-yellow-400 border border-transparent transition-all"
                                >
                                    <FiGithub className="text-yellow-400 text-xl" />

                                    <div>
                                        <p className="text-gray-400 text-xs">GITHUB</p>
                                        <p className="text-white">
                                            Check My Code
                                        </p>
                                    </div>
                                </a>

                            </div>
                        </motion.div>

                        {/* Schedule */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="
                bg-[#2B2E46]
                rounded-[32px]
                p-8
                border border-white/10
              "
                        >
                            <h3 className="text-white text-2xl font-bold mb-6">
                                Ready to schedule?
                            </h3>

                            <div className="space-y-4">

                                <a
                                    href="https://calendly.com/mdaquib3006/30min"
                                    target="_blank"
                                    className="
                                            flex
                                            justify-between
                                            items-center
                                            bg-yellow-400
                                            text-black
                                            px-5
                                            py-3
                                            rounded-xl
                                            font-semibold
                                        "
                                >
                                    Book 15-Min Call
                                    <FiCalendar />
                                </a>

                                <a
                                    href="https://docs.google.com/forms/d/e/1FAIpQLSfKMNVj_ZgI8yW2L05zks21_9iBCLWbu-FkJG_6OpZ6L9FiyA/viewform"
                                    target="_blank"
                                    className="
                    flex
                    justify-between
                    items-center
                    border border-yellow-400
                    text-yellow-400
                    px-6
                    py-4
                    rounded-xl
                    font-semibold
                    hover:bg-yellow-400
                    hover:text-black
                    transition-all
                  "
                                >
                                    Fill Appointment Form
                                    <FiExternalLink />
                                </a>

                            </div>
                        </motion.div>

                    </div>

                </div>

            </div>
        </section>
    );
}