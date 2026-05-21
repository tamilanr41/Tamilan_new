import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Journey from "@/sections/Journey";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tamilan R — Full Stack Developer" },
      {
        name: "description",
        content:
          "Cinematic portfolio of Tamilan R — full stack developer building premium, animated web experiences with React, Node.js, and the MERN stack.",
      },
      { property: "og:title", content: "Tamilan R — Full Stack Developer" },
      {
        property: "og:description",
        content: "Premium futuristic portfolio. React, Node.js, animation, and design that feels alive.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <LoadingScreen onComplete={() => setLoaded(true)} />
      <CursorGlow />
      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Journey />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
