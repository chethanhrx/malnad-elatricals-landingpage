import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motor & Borewell Services | Malnad Electricals",
  description: "Borewell motors, water pumps, installation, repair, motor winding, servicing, starters, and pumping systems in Thirthahalli.",
};

export default function MotorServicePage() {
  const features = [
    "Borewell motor installation & removal",
    "Water pump installation",
    "Motor repair & winding",
    "Motor servicing",
    "Motor starter & panel work",
    "Pump troubleshooting",
    "Borewell electrical work",
    "Water pumping system maintenance"
  ];

  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        {/* Service Hero */}
        <div className="grid-2 mb-4xl" style={{ gap: 'var(--spacing-3xl)' }}>
          <div>
            <div style={{ color: 'var(--brand-water)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 'var(--spacing-md)' }}>SERVICE 03</div>
            <h1 className="text-display-1 mb-md">MOTORS & BOREWELLS</h1>
            <p className="text-body-large mb-lg">
              Reliable water access is critical. We specialize in the installation, precision winding, and rapid troubleshooting of borewell motors and water pumping systems. 
            </p>
            <a href="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--brand-water)', color: '#fff' }}>Get Support</a>
          </div>
          <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-subtle)' }}>
             <span style={{ color: 'var(--text-muted)' }}>[MOTOR REPAIR PLACEHOLDER]</span>
          </div>
        </div>

        {/* Detailed Offerings */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--spacing-3xl)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
          <h2 className="text-heading-1 mb-xl text-center">Comprehensive Solutions</h2>
          <div className="grid-3">
            {features.map((feature, idx) => (
              <div key={idx} style={{ padding: 'var(--spacing-md)', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ color: 'var(--brand-water)', marginRight: 'var(--spacing-sm)' }}>✓</span>
                <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
