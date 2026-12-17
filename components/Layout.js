import Link from "next/link";
import { useContext } from "react";
import { AppContext } from "../context/ThemeContext";
import styles from "../styles/Home.module.css";

export default function Layout({ children }) {
  const { toggleTheme, theme } = useContext(AppContext);
  const dark = theme === "theme-dark";

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <header className={styles.nav}>
        <div className={`${styles.shell} ${styles.navInner}`}>
          <Link href="/">
            <a className={styles.brand}>Joe Puzzo</a>
          </Link>
          <nav className={styles.navLinks} aria-label="Primary">
            <a href="/#work">Work</a>
            <a href="/#experience">Experience</a>
            <a href="/#lab">Lab</a>
            <a href="/#about">About</a>
            <a href="/resume.pdf">Resume</a>
          </nav>
          <button
            type="button"
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <p>Joe Puzzo</p>
          <nav aria-label="Social">
            <a href="https://github.com/joepuzzo" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/joe-puzzo-97612657"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://www.youtube.com/@robotjs" target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a href="mailto:jgpuzzo2@gmail.com">Email</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
