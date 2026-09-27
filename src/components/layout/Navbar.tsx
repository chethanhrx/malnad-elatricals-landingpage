"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";
import clsx from "clsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={clsx(styles.navbar, scrolled && styles.scrolled)}>
      <div className={clsx("container", styles.navContainer)}>
        <Link href="/" className={styles.logo}>
          <Zap size={24} className={styles.logoAccent} fill="currentColor" />
          <span>Malnad <span className={styles.logoAccent}>Electricals</span></span>
        </Link>

        <nav className={styles.navLinks}>
          <Link href="/services/electrical" className={styles.navLink}>Electrical</Link>
          <Link href="/services/solar" className={styles.navLink}>Solar</Link>
          <Link href="/services/motor-borewell" className={styles.navLink}>Motor & Borewell</Link>
          <Link href="/services/plumbing" className={styles.navLink}>Plumbing</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="/our-work" className={styles.navLink}>Our Work</Link>
          <Link href="/contact" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Service</Link>
        </nav>

        <button 
          className={styles.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu implementation would go here (omitted for brevity, can be expanded later) */}
    </header>
  );
}
