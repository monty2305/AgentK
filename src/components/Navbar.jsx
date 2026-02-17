import "./Navbar.css";
import agentLogo from "../assets/AgentKenzen.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-wrap">
        <img src={agentLogo} alt="AgentKenzen logo" className="nav-logo" />
        <div className="logo">Agent Kenzen</div>
      </div>
      <ul className="menu">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}
