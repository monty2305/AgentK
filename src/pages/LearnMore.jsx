import "./LearnMore.css";

export default function LearnMore() {
  return (
    <main className="learn-page">
      <section className="learn-hero">
        <div className="learn-inner">
          <div className="learn-content">
            <h1>How Agent Kenzen Works</h1>

            <p>
              Agent Kenzen uses an intelligent AI workflow that:
            </p>

            <ul className="workflow">
              <li><strong>Understands the doctor’s question</strong></li>
              <li><strong>Identifies the correct patient and medical context</strong></li>
              <li><strong>Retrieves relevant clinical data securely</strong></li>
              <li><strong>Delivers a clear, structured response in seconds</strong></li>
            </ul>

            <p>
              This transforms traditional record-searching into a simple
              conversation-based experience.
            </p>

            <h2>Why Doctors Choose Agent Kenzen</h2>

            <ul className="benefits">
              <li>Save hours of administrative work every day</li>
              <li>Reduce missed medical details and prescription errors</li>
              <li>Access complete patient history instantly</li>
              <li>Improve overall quality of patient care</li>
              <li>Scale efficiently from clinic to healthcare network</li>
            </ul>

            <p>
              Agent Kenzen isn’t just software—it’s a digital clinical assistant
              built for the future of healthcare.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
