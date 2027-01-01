import { useEffect } from "react";
import AOS from "aos";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./Navbar/Navbar";
import { Hero } from "./hero/Hero";
import { About } from "../src/about/About";
import { Skills } from "./skills/Skills";
import { Contact } from "./contact/Contact";
import { WorkExperience } from "./work experience/work";
import { Footer } from "./Footer/Footer";
// import { Projects } from "./projects/Projects";

export const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <LanguageProvider>
      <ThemeProvider>
        <main className="main_container">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          {/* <Projects /> */}
          <WorkExperience />
          <Contact />
          <Footer />
        </main>
      </ThemeProvider>
    </LanguageProvider>
  );
};
