import React from "react";
import Hero from "./components/Hero";
import Work from "./components/Work";
import DevTeam from "./components/DevTeam";
import Experience from "./components/Experience";
import More from "./components/More";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-night text-snow">
      <Hero />
      <main>
        <Work />
        <DevTeam />
        <Experience />
        <More />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
