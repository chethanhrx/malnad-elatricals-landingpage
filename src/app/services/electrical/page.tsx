import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Electrical Services | Malnad Electricals",
  description: "Complete house wiring, new electrical installation, lighting, switches, MCB, panel boards, fault finding, and maintenance in Thirthahalli.",
};

export default function ElectricalServicePage() {
  const features = [
    "Complete house electrical wiring",
    "New electrical installation",
    "Electrical repair & maintenance",
    "Lighting installation",
    "Switches and sockets",
    "MCB and distribution boards",
    "Panel boards",
    "Electrical fault finding",
    "Electrical troubleshooting"
  ];

  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        {/* Service Hero */}
        <div className="grid-2 mb-4xl" style={{ gap: 'var(--spacing-3xl)' }}>
          <div>
            <div style={{ color: 'var(--brand-energy)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 'var(--spacing-md)' }}>SERVICE 01</div>
            <h1 className="text-display-1 mb-md">ELECTRICAL ENGINEERING</h1>
            <p className="text-body-large mb-lg">
              The nervous system of your home. We provide flawless electrical wiring, precise panel board installations, and rigorous fault finding to ensure your home remains safe and powered.
            </p>
            <a href="/contact" className="btn btn-primary">Schedule Inspection</a>
          </div>
          <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-subtle)' }}>
             <span style={{ color: 'var(--text-muted)' }}>[ELECTRICAL WORK PLACEHOLDER IMAGE]</span>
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
