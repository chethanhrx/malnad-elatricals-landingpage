import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work | Malnad Electricals",
  description: "Explore our portfolio of electrical, solar, motor, and plumbing projects in Thirthahalli.",
};

export default function OurWorkPage() {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        <div className="mb-4xl text-center">
          <h1 className="text-display-1 mb-md">CRAFTSMANSHIP IN ACTION</h1>
          <p className="text-body-large mx-auto" style={{ maxWidth: '800px' }}>
            We take pride in our precision. Browse our recent residential projects across Thirthahalli, showcasing our standards in electrical wiring, solar installations, and motor setups.
          </p>
        </div>

        <div className="grid-2">
          {/* Project Placeholders for Future CMS integration */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <div style={{ aspectRatio: '16/9', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <span style={{ color: 'var(--text-muted)' }}>[PROJECT PHOTO]</span>
            </div>
            <div style={{ padding: 'var(--spacing-lg)' }}>
              <div style={{ color: 'var(--brand-energy)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '8px' }}>ELECTRICAL</div>
              <h3 className="text-heading-2 mb-sm">Modern Residence Wiring</h3>
              <p className="text-body mb-sm">Complete electrical layout and execution for a newly constructed 3-story home in Garthikere.</p>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Garthikere, Thirthahalli</span>
            </div>
          </div>
          
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            <div style={{ aspectRatio: '16/9', backgroundColor: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <span style={{ color: 'var(--text-muted)' }}>[PROJECT PHOTO]</span>
            </div>
            <div style={{ padding: 'var(--spacing-lg)' }}>
              <div style={{ color: 'var(--brand-energy)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '8px' }}>SOLAR</div>
              <h3 className="text-heading-2 mb-sm">Rooftop Solar Integration</h3>
              <p className="text-body mb-sm">A 5kW residential solar setup integrated seamlessly with the existing power grid.</p>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Thirthahalli Town</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
