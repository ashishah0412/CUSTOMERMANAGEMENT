import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        Customer Manager
      </div>

      <ul className="navbar-links">
        <li>
          <a href="/">Dashboard</a>
        </li>
        <li>
          <a
            href="https://aws.amazon.com"
            target="_blank"
            rel="noreferrer"
          >
            AWS
          </a>
        </li>
      </ul>
    </nav>
  );
}
