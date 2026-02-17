import "./Contact.css";
import agentLogo from "../assets/AgentKenzen.png";

export default function Contact() {
  return (
    <main className="contact-page">
      <header className="contact-hero">
        <div className="contact-hero-inner">
          <img src={agentLogo} alt="AgentKenzen" className="contact-hero-logo" />
          <div>
            <h1>Contact Agent Kenzen</h1>
            <p className="lead">Get in touch with us for demos, partnerships, or support.</p>
          </div>
        </div>
      </header>

      <section className="contact-grid">
        <div className="contact-card contact-info">
          <h2>Office</h2>
          <p>BANGALORE, INDIA</p>
          <address>
            #401, SS TRINITY, TRINITY COMPLEX<br />
            SOMPURAGATE, 562125
          </address>

          <h3>Phone</h3>
          <p>+91 9611209174</p>

          <h3>Email</h3>
          <p>
            <a href="mailto:fltyservicesltd@gmail.com">fltyservicesltd@gmail.com</a>
          </p>

          <h3>Hours</h3>
          <p>Mon — Fri: 9:00 AM — 6:00 PM</p>
        </div>

        <div className="contact-card contact-form">
          <h2>Send us a message</h2>
          <form className="form" onSubmit={(e) => e.preventDefault()}>
            <label>
              Name
              <input type="text" name="name" placeholder="Your full name" required />
            </label>

            <label>
              Email
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>

            <label>
              Message
              <textarea name="message" rows="6" placeholder="How can we help?" required />
            </label>

            <div className="form-actions">
              <button className="btn primary" type="submit">Send message</button>
            </div>
          </form>
        </div>
      </section>

      <section className="map-cta">
        <div className="map-placeholder">Map preview (replace with Google Maps or embed)</div>
      </section>
    </main>
  );
}
