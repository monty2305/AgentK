import "./About.css";

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-inner">
          <div className="about-content">
            <h1>About Agent Kenzen</h1>
            <p className="lead">
              Agent Kenzen is an AI-powered doctor assistant designed to simplify how
              healthcare professionals manage patient care, medical records, and
              clinical decisions.
            </p>

            <p>
              Modern healthcare generates enormous amounts of patient data, but
              accessing the right information at the right time remains difficult.
              Doctors often spend valuable hours searching through files,
              prescriptions, and reports instead of focusing on patients.
            </p>

            <p>
              Agent Kenzen solves this problem by combining conversational AI,
              intelligent medical search, and secure patient management into one
              unified platform. Doctors can simply ask questions in natural
              language and instantly receive accurate, context-aware medical
              information.
            </p>

            <h3>Our mission</h3>
            <p className="mission">
              Give doctors more time to care, and less time to manage data.
            </p>

            <p>
              Built with secure architecture and scalable cloud technology, Agent
              Kenzen is suitable for individual clinics, multi-doctor practices,
              and healthcare networks.
            </p>
          </div>

          <aside className="about-aside">
            <div className="about-card">
              <h4>Quick facts</h4>
              <ul>
                <li>Conversational AI for clinical workflows</li>
                <li>Secure, HIPAA-ready architecture</li>
                <li>Scales from single clinics to hospital networks</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
