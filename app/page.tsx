import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import WhatIBuild from "@/components/WhatIBuild";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

// Home page: all portfolio sections in order.
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <WhatIBuild />
      <Education />
      <Contact />
    </>
  );
}
