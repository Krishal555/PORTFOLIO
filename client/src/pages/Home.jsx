import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";
// import AboutSection from "../components/AboutSection/AboutSection";
// import ProjectsSection from "../components/ProjectsSection/ProjectsSection";
// import ContactSection from "../components/ContactSection/ContactSection";

function Home() {
  return (
    <div>
      <section id="home">
        <HeroSection />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="projects">
        <ProjectsSection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>
    </div>
  );
}

export default Home;
