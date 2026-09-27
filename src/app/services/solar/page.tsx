import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solar Services | Malnad Electricals",
  description: "Residential solar installation, servicing, maintenance, troubleshooting, and solar electrical connections in Thirthahalli.",
};

export default function SolarServicePage() {
  const features = [
    "Residential solar installation",
    "Solar servicing",
    "Solar maintenance",
    "Solar troubleshooting",
    "Solar electrical connections",
    "System inspection",
    "Related solar work"
  ];

  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        {/* Service Hero */}
        <div className="grid-2 mb-4xl" style={{ gap: 'var(--spacing-3xl)' }}>
          <div>
            <div style={{ color: 'var(--brand-energy)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 'var(--spacing-md)' }}>SERVICE 02</div>
            <h1 className="text-display-1 mb-md">SOLAR ENERGY</h1>
            <p className="text-body-large mb-lg">
              Capture the power of the sun. We design, install, and maintain high-efficiency residential solar systems that provide sustainable energy for the modern Malnad home.
            </p>
            <a href="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--brand-energy)', color: '#000' }}>Request Consultation</a>
          </div>
          <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-subtle)' }}>
             <span style={{ color: 'var(--text-muted)' }}>[SOLAR INSTALLATION PLACEHOLDER]</span>
          </div>
        </div>

        {/* Detailed Offerings */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--spacing-3xl)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
          <h2 className="text-heading-1 mb-xl text-center">Comprehensive Solutions</h2>
          <div className="grid-3">
            {features.map((feature, idx) => (
              <div key={idx} style={{ padding: 'var(--spacing-md)', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ color: 'var(--brand-energy)', marginRight: 'var(--spacing-sm)' }}>✓</span>
                <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
