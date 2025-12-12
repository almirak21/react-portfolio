import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";

const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Certificates = lazy(() => import("./components/Certificates"));
const Contact = lazy(() => import("./components/Contact"));

export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="loader">Loading...</div>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Certificates />
        <Contact />
      </Suspense>
    </>
  );
}
