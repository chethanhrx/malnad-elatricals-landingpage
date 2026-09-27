import React from "react";
import { teamMembers } from "@/data/team";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Malnad Electricals",
  description: "Meet the dedicated 7-member team at Malnad Electricals. Local experts in electrical, solar, motor, and plumbing services in Thirthahalli.",
};

export default function AboutPage() {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "120px" }}>
        
        <div className="mb-4xl text-center">
          <h1 className="text-display-1 mb-md">THE TEAM BEHIND THE POWER</h1>
          <p className="text-body-large mx-auto" style={{ maxWidth: '800px' }}>
            We are a collective of 7 dedicated professionals rooted in Garthikere, Thirthahalli. 
            We combine world-class engineering standards with local understanding to bring reliable, 
            premium services to every home we touch.
          </p>
        </div>

        <section className="mb-4xl">
          <h2 className="text-display-2 mb-xl text-center">Our Core Team</h2>
          <div className="grid-3">
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Photo Placeholder */}
                <div style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  backgroundColor: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid var(--border-subtle)'
                }}>
                  {member.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={member.photoUrl} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em' }}>PHOTO PLACEHOLDER</span>
                  )}
                </div>
                
                {/* Content */}
                <div style={{ padding: 'var(--spacing-lg)' }}>
                  <h3 className="text-heading-2 mb-xs" style={{ fontSize: '1.25rem' }}>{member.name}</h3>
                  <div style={{ color: 'var(--brand-energy)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-md)' }}>
                    {member.role}
                  </div>
                  <p className="text-body" style={{ fontSize: '0.95rem' }}>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: 'var(--spacing-3xl)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
          <div className="grid-2 text-center" style={{ textAlign: 'left' }}>
            <div>
              <h2 className="text-display-2 mb-md">HOW WE WORK</h2>
              <p className="text-body-large mb-md">
                Our approach is rooted in craftsmanship and safety. Whether it&apos;s a completely new electrical installation, setting up a residential solar grid, or servicing a critical borewell motor, we follow a rigorous, engineering-first methodology.
              </p>
              <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <li>✓ Thorough site inspection and technical assessment.</li>
                <li>✓ Use of premium, highly-rated materials and components.</li>
                <li>✓ Precise execution following strict safety protocols.</li>
                <li>✓ Comprehensive testing and post-installation support.</li>
              </ul>
            </div>
            <div style={{ backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px', border: '1px solid var(--border-subtle)' }}>
               <span style={{ color: 'var(--text-muted)' }}>[TEAM IN ACTION PLACEHOLDER]</span>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
