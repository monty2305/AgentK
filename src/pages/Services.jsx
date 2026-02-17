import "./Services.css";

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-inner">
          <div className="services-content">
            <h1>What We Offer</h1>
            <div className="service-list">
              <article className="service-card">
                <h3>AI Doctor Assistant</h3>
                <p>
                  Ask medical-record questions in plain language and receive
                  instant, intelligent responses based on patient history,
                  visits, and prescriptions.
                </p>
              </article>

              <article className="service-card">
                <h3>Smart Patient Management</h3>
                <p>
                  Create, organize, and track complete patient profiles,
                  including visits, treatments, reports, and follow-ups—all in
                  one place.
                </p>
              </article>

              <article className="service-card">
                <h3>Prescription & Treatment Tracking</h3>
                <p>
                  Manage complex prescriptions, dosage schedules, medical
                  tests, and treatment plans with clarity and accuracy.
                </p>
              </article>

              <article className="service-card">
                <h3>Medical Report Intelligence</h3>
                <p>
                  Upload lab reports, scans, and documents. Agent Kenzen
                  extracts key information and makes it searchable through AI.
                </p>
              </article>

              <article className="service-card">
                <h3>Family Health Linking</h3>
                <p>
                  Connect family members under unified medical records to
                  support better diagnosis, hereditary insights, and coordinated
                  care.
                </p>
              </article>

              <article className="service-card">
                <h3>Secure Healthcare Infrastructure</h3>
                <p>
                  Enterprise-grade security with encrypted data, role-based
                  access, and strict patient privacy protection.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
