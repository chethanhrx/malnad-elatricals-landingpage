import React from 'react';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import styles from '../home/HomeSections.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <Link href="/" className="mb-md" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>
              <Zap size={24} color="var(--brand-energy)" fill="currentColor" />
              <span>Malnad <span style={{ color: 'var(--brand-energy)' }}>Electricals</span></span>
            </Link>
            <p className="text-body mt-4">
              Premium engineering and craftsmanship for your home. We handle the systems that keep your life moving.
            </p>
          </div>
          
          <div>
            <h4 className="text-heading-2 mb-md" style={{ fontSize: '1.125rem' }}>Services</h4>
            <Link href="/services/electrical" className={styles.footerLink}>Electrical Wiring</Link>
            <Link href="/services/solar" className={styles.footerLink}>Solar Installation</Link>
            <Link href="/services/motor-borewell" className={styles.footerLink}>Borewell Motors</Link>
            <Link href="/services/plumbing" className={styles.footerLink}>Plumbing</Link>
          </div>

          <div>
            <h4 className="text-heading-2 mb-md" style={{ fontSize: '1.125rem' }}>Company</h4>
            <Link href="/about" className={styles.footerLink}>About Us</Link>
            <Link href="/our-work" className={styles.footerLink}>Our Work</Link>
            <Link href="/reviews" className={styles.footerLink}>Reviews</Link>
            <Link href="/service-areas" className={styles.footerLink}>Service Areas</Link>
          </div>

          <div>
            <h4 className="text-heading-2 mb-md" style={{ fontSize: '1.125rem' }}>Contact</h4>
            <p className="text-body mb-sm">Garthikere, Thirthahalli<br />Karnataka, India</p>
            <Link href="tel:+910000000000" className={styles.footerLink}>+91 00000 00000</Link>
            <Link href="/contact" className="btn btn-primary" style={{ marginTop: '16px' }}>Get in Touch</Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Malnad Electricals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
