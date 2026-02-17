import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";
import LearnMore from "./pages/LearnMore";
import GetStartedPage from "./pages/GetStartedPage";
import { useEffect, useState } from "react";

function App() {
  const [path, setPath] = useState(typeof window !== "undefined" ? window.location.pathname : "/");

  useEffect(() => {
    function onPop() {
      setPath(window.location.pathname);
    }

    // respond to back/forward and manual pushState events
    window.addEventListener("popstate", onPop);

    return () => {
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <>
      <Navbar />
      {path === "/contact" ? (
        <Contact />
      ) : path === "/about" ? (
        <About />
      ) : path === "/services" ? (
        <Services />
      ) : path === "/learn" ? (
        <LearnMore />
      ) : path === "/get-started" ? (
        <GetStartedPage />
      ) : (
        <Hero />
      )}
    </>
  );
}

export default App;
