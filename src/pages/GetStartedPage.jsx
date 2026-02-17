import "./GetStartedPage.css";
import GetStarted from "../components/GetStarted";

export default function GetStartedPage() {
  return (
    <main className="getstarted-page">
      <section className="getstarted-hero">
        <div className="getstarted-wrap">
          <h1>Start Using Agent Kenzen Today</h1>
          <p className="subtitle">Bring intelligent automation to your medical practice in just a few steps.</p>
          {/* Reuse the GetStarted component content for consistency */}
          <GetStarted />
        </div>
      </section>
    </main>
  );
}
