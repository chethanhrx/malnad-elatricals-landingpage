import React from 'react';
import { Shield, Wrench, Users, Clock } from 'lucide-react';
import styles from './HomeSections.module.css';

export default function WhyUsSection() {
  const reasons = [
    {
      icon: <Shield size={32} color="var(--brand-energy)" />,
      title: "Trust & Reliability",
      desc: "Our systems are built to last. We use premium materials and rigorous engineering standards."
    },
    {
      icon: <Wrench size={32} color="var(--brand-energy)" />,
      title: "Expert Craftsmanship",
      desc: "Detailed, precise work on everything from panel boards to intricate motor windings."
    },
    {
      icon: <Users size={32} color="var(--brand-energy)" />,
      title: "Local Human Team",
      desc: "A dedicated 7-member team deeply rooted in Thirthahalli, ready to serve our community."
    },
    {
      icon: <Clock size={32} color="var(--brand-energy)" />,
      title: "Timely Maintenance",
      desc: "Preventative care and rapid troubleshooting when you need us most."
    }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="grid-2">
          <div>
            <h2 className="text-display-2 mb-md">WHY MALNAD ELECTRICALS?</h2>
            <p className="text-body-large mb-lg">
              We don't just fix problems; we engineer solutions. Our holistic approach to your home's infrastructure ensures that your electrical, solar, motor, and plumbing systems operate seamlessly together.
            </p>
            <p className="text-body-large">
              Based in Garthikere, Thirthahalli, we bring world-class technical standards to local residential projects.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)' }}>
            {reasons.map((reason, idx) => (
              <div key={idx} style={{ padding: 'var(--spacing-lg)', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ marginBottom: 'var(--spacing-sm)' }}>{reason.icon}</div>
                <h4 className="text-heading-2 mb-xs" style={{ fontSize: '1.125rem' }}>{reason.title}</h4>
                <p className="text-body" style={{ fontSize: '0.875rem' }}>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
