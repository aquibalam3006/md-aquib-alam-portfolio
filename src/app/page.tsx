import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import ProjectsBanner from "@/sections/ProjectsBanner";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import ServiceCTA from "@/sections/ServiceCTA";
import Toolkit from "@/sections/Toolkit";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";


export default function Home() {
  return (
    <main className="bg-[#23263A] min-h-screen">
      <Navbar />
      <Hero />
      <ProjectsBanner />
      <About />
      <Projects />
      <ServiceCTA />
      <Toolkit />
      <Testimonials />
      <Contact />
    </main>
  );
}