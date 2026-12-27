import Navbar from "./data/componenets/Navbar";
import Hero from "./data/sections/Hero";
import About from "./data/sections/about";
import Expertise from "./data/sections/Expertise";
import Experience from "./data/sections/experiance";
import Research from "./data/sections/Research";
import Projects from "./data/sections/projects";
import Education from "./data/sections/Education";
import Certifications from "./data/sections/certifications";
import Contact from "./data/sections/contact";
import Footer from "./data/sections/footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Research />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
