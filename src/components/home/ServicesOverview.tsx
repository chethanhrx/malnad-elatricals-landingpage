import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './HomeSections.module.css';

export default function ServicesOverview() {
  const services = [
    {
      title: "Electrical",
      desc: "Complete house wiring, panel boards, and fault finding.",
      href: "/services/electrical",
      color: "var(--brand-energy)",
    },
    {
      title: "Solar",
      desc: "Installation, maintenance, and troubleshooting for residential energy.",
      href: "/services/solar",
      color: "var(--brand-energy)",
    },
    {
      title: "Motor & Borewell",
      desc: "Pump installation, motor winding, and system maintenance.",
      href: "/services/motor-borewell",
      color: "var(--brand-water)",
    },
    {
      title: "Plumbing",
      desc: "Water-line work, connections, and seamless installation.",
      href: "/services/plumbing",
      color: "var(--brand-water)",
    }
  ];

  return (
    <section className={`section ${styles.servicesSection}`} id="services">
      <div className="container">
        <div className="mb-3xl">
          <h2 className="text-display-2 mb-sm">OUR EXPERTISE</h2>
          <p className="text-body-large">Comprehensive solutions for the modern home.</p>
        </div>

        <div className="grid-4">
          {services.map((service, idx) => (
            <Link href={service.href} key={idx} className={styles.serviceCard}>
              <div className={styles.serviceCardBg} />
              <div className={styles.serviceCardContent}>
                <h3 className="text-heading-2 mb-sm" style={{ color: service.color }}>{service.title}</h3>
                <p className="text-body mb-md">{service.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
