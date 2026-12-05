import { useState } from "react";
import {
  FileDown,
  GraduationCap,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import { googleScholarProfileUrl } from "../../data/socialLinks";
import styles from "./Navbar.module.css";

const externalLinks = [
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/arsalan-anwar-ai",
    icon: Linkedin,
  },
  {
    label: "GitHub profile",
    href: "https://github.com/arsalananwar11",
    icon: Github,
  },
  {
    label: "Download resume",
    href: "/Arsalan_Anwar_Resume.pdf",
    icon: FileDown,
  },
  {
    label: "Google Scholar profile",
    href: googleScholarProfileUrl,
    icon: GraduationCap,
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = window.location.pathname === "/";
  const experienceLink = isHome ? "#experience" : "/#experience";
  const contactLink = isHome ? "#contact" : "/#contact";
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Main navigation">
        <a className={styles.title} href="/" onClick={closeMenu}>
          Arsalan Anwar
        </a>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <ul
          className={`${styles.menuItems} ${menuOpen ? styles.menuOpen : ""}`}
          id="primary-navigation"
        >
          <li>
            <a href="/" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="/projects" onClick={closeMenu}>
              Projects
            </a>
          </li>
          <li>
            <a href="/research" onClick={closeMenu}>
              Research
            </a>
          </li>
          <li>
            <a href="/credentials" onClick={closeMenu}>
              Leadership &amp; Credentials
            </a>
          </li>
          <li>
            <a href={experienceLink} onClick={closeMenu}>
              Experience
            </a>
          </li>
          <li>
            <a href={contactLink} onClick={closeMenu}>
              Contact
            </a>
          </li>
          {externalLinks.map(({ label, href, icon: Icon }) => (
            <li className={styles.externalItem} key={label}>
              <a
                className={styles.iconLink}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                download={label === "Download resume"}
                onClick={closeMenu}
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
