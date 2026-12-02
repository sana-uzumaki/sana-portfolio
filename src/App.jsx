import { useEffect } from "react";

import Navbar from "./navbar.jsx";
import PageLoader from "./PageLoader.jsx";
import CursorRing from "./CursorRing.jsx";
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Achievements from "./Achievements.jsx";
import Contacts from "./Contacts.jsx";
import Footer from "./Footer.jsx";

import {
  initPortfolioInteractions,
  initCursorInteractions,
} from "./portfolioInteractions.js";

export default function App() {
  useEffect(() => {
    initPortfolioInteractions();
    initCursorInteractions();
  }, []);

  return (
    <>
      <PageLoader />
      <CursorRing />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-primary focus:text-on-primary focus:font-label focus:text-label-md"
      >
        Skip to content
      </a>

      <div
        className="min-h-screen flex flex-col"
        data-stitch-vh="min-h-[1024px]===min-h-screen"
      >
        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Contacts />
        </main>

        <Footer />
      </div>
    </>
  );
}
