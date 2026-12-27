import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import profile from "../data/profile.json";

type HeaderProps = {
  dark: boolean;
  onToggleTheme: () => void;
};

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#work"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

/** Responsive site navigation and theme control. */
export default function Header({ dark, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" aria-label="Go to homepage">
          <span className="brand-mark">A<span>.</span></span>
          <span className="brand-name">{profile.name.toUpperCase()}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </>
  );
}
