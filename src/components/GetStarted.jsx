import "./GetStarted.css";

export default function GetStarted() {
  return (
    <section className="getstarted" id="get-started">
      <div className="getstarted-inner">
        <h2>Start Using Agent Kenzen Today</h2>
        <p className="gs-lead">Bring intelligent automation to your medical practice in just a few steps.</p>

        <div className="gs-steps">
          <article className="gs-step">
            <div className="step-num">1</div>
            <h3>Step 1 — Create Your Account</h3>
            <p>Sign up securely and set up your doctor or clinic profile.</p>
          </article>

          <article className="gs-step">
            <div className="step-num">2</div>
            <h3>Step 2 — Add Patients & Records</h3>
            <p>Import or create patient profiles, visits, prescriptions, and reports.</p>
          </article>

          <article className="gs-step">
            <div className="step-num">3</div>
            <h3>Step 3 — Ask Anything</h3>
            <p>Use conversational AI to retrieve insights, manage treatments, and streamline daily workflows.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
