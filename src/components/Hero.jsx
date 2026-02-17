import "./Hero.css";
import { useEffect, useRef } from "react";
import agentLogo from "../assets/AgentKenzen.png";
import chatImage from "../assets/chatgpt-illustration.png";

export default function Hero() {
  const visualRef = useRef(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;

    function onScroll() {
      // small parallax effect driven by scrollY
      const offset = Math.min(Math.max(window.scrollY * 0.08, -30), 40);
      el.style.setProperty("--parallax", `${offset}px`);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero">
      {/* Decorative animated background */}
      <div className="hero-bg" aria-hidden>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
        <div className="gradient-overlay" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-title">Agent Kenzen – Your Intelligent Doctor Assistant</h1>
          <p className="subheading">
            Transform the way doctors manage patient care with conversational AI,
            smart medical records, and instant clinical insights.
          </p>

          <p className="lead">Spend less time searching files and more time treating patients.</p>

          <p className="tagline">Built for modern healthcare. Powered by AI. Designed for real clinical workflows.</p>

          <div className="hero-cta">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.history.pushState({}, "", "/get-started");
                  // notify the app to re-read the current path
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }
              }}
            >
              Get Started
            </button>

            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.history.pushState({}, "", "/learn");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }
              }}
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-visual" ref={visualRef} aria-hidden>
          <span className="hero-visual-overlay" aria-hidden />
          <img
            src={chatImage}
            alt="Doctor assistant illustration"
            className="hero-illustration"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
