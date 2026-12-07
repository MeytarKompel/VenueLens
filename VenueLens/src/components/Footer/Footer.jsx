import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <hr />
      <p>All rights reserved &copy; 2026 VenueLens.</p>
      <p> Designed and developed by Meytar Kompel.</p>
      <a
        href="https://github.com/MeytarKompel/VenueLens"
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        <img src="/images/github.png" alt="GitHub" className="github-icon" />{" "}
        GitHub
      </a>
    </footer>
  );
}
