import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plumbing Services | Malnad Electricals",
  description: "Water lines, pipes, connections, installation, repair, maintenance, and pump plumbing in Thirthahalli.",
};

export default function PlumbingServicePage() {
  const features = [
    "Plumbing",
    "Water-line work",
    "Pipe work",
    "Water connections",
    "Plumbing installation",
    "Plumbing repair",
    "Plumbing maintenance",
    "Pump & water-system plumbing"
  ];

  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        {/* Service Hero */}
        <div className="grid-2 mb-4xl" style={{ gap: 'var(--spacing-3xl)' }}>
          <div>
            <div style={{ color: 'var(--brand-water)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 'var(--spacing-md)' }}>SERVICE 04</div>
            <h1 className="text-display-1 mb-md">PREMIUM PLUMBING</h1>
            <p className="text-body-large mb-lg">
              Seamless water management. From basic pipe work and connections to comprehensive water-line installations that integrate perfectly with your pumping systems.
            </p>
            <a href="/contact" className="btn btn-primary" style={{ backgroundColor: 'var(--brand-water)', color: '#fff' }}>Request Plumber</a>
          </div>
          <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-subtle)' }}>
             <span style={{ color: 'var(--text-muted)' }}>[PLUMBING PLACEHOLDER]</span>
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
