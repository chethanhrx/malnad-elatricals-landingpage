import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Areas | Malnad Electricals",
  description: "Providing premium electrical, solar, and plumbing services in Garthikere, Thirthahalli, and surrounding Malnad regions.",
};

export default function ServiceAreasPage() {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        <div className="mb-4xl text-center">
          <h1 className="text-display-1 mb-md">WHERE WE WORK</h1>
          <p className="text-body-large mx-auto" style={{ maxWidth: '800px' }}>
            Rooted in Garthikere, we proudly serve the broader Thirthahalli region with rapid response times and local expertise.
          </p>
        </div>

        <div className="grid-2">
          <div style={{ padding: 'var(--spacing-2xl)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'inline-block', padding: 'var(--spacing-xs) var(--spacing-sm)', backgroundColor: 'var(--brand-energy)', color: '#000', fontSize: '0.75rem', fontWeight: 700, borderRadius: 'var(--radius-sm)', marginBottom: 'var(--spacing-md)' }}>PRIMARY BASE</div>
            <h2 className="text-display-2 mb-sm">Garthikere</h2>
            <p className="text-body-large mb-md">Our headquarters and immediate service zone. We can deploy our team rapidly for emergencies in this area.</p>
          </div>
          
          <div style={{ padding: 'var(--spacing-2xl)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'inline-block', padding: 'var(--spacing-xs) var(--spacing-sm)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-focus)', fontSize: '0.75rem', fontWeight: 700, borderRadius: 'var(--radius-sm)', marginBottom: 'var(--spacing-md)' }}>REGIONAL AREA</div>
            <h2 className="text-display-2 mb-sm">Thirthahalli</h2>
            <p className="text-body-large mb-md">We extend our full suite of electrical, solar, motor, and plumbing services throughout the Thirthahalli taluk.</p>
          </div>
        </div>

      </div>
    </main>
  );
}
