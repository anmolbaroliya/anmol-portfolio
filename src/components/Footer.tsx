/** Minimal footer with copyright and back-to-top link. */
export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#home" aria-label="Back to homepage"><span className="brand-mark">A<span>.</span></span></a>
      <span>© {new Date().getFullYear()} Anmol Baroliya. Built with intention.</span>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
    </footer>
  );
}
