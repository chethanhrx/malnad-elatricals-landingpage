import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Malnad Electricals",
  description: "Get in touch with Malnad Electricals for electrical, solar, motor, and plumbing services in Garthikere, Thirthahalli.",
};

export default function ContactPage() {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px" }}>
        
        <div className="mb-4xl text-center">
          <h1 className="text-display-1 mb-md">GET SERVICE</h1>
          <p className="text-body-large mx-auto" style={{ maxWidth: '800px' }}>
            Whether you need an urgent motor repair, a comprehensive electrical wiring quote, or a solar consultation, our team is ready to assist.
          </p>
        </div>

        <div className="grid-2" style={{ gap: 'var(--spacing-4xl)' }}>
          <div>
            <h2 className="text-heading-1 mb-xl">Contact Information</h2>
            
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
              <div style={{ color: 'var(--brand-energy)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '8px' }}>Phone</div>
              <a href="tel:+910000000000" className="text-heading-2 hover:text-brand-energy transition" style={{ display: 'block', color: 'var(--text-primary)' }}>+91 00000 00000</a>
            </div>
            
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
              <div style={{ color: 'var(--brand-energy)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '8px' }}>WhatsApp</div>
              <a href="https://wa.me/910000000000" className="text-heading-2" style={{ display: 'block', color: 'var(--text-primary)' }}>Message Us</a>
            </div>
            
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
              <div style={{ color: 'var(--brand-energy)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '8px' }}>Office / Base</div>
              <p className="text-heading-2 text-primary">
                Garthikere,<br />
                Thirthahalli, Karnataka<br />
                India
              </p>
            </div>
          </div>
          
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--spacing-2xl)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <h2 className="text-heading-2 mb-lg">Send an Enquiry</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Name</label>
                <input type="text" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-focus)', borderRadius: 'var(--radius-sm)', color: '#fff' }} placeholder="Your Name" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Phone / WhatsApp</label>
                <input type="tel" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-focus)', borderRadius: 'var(--radius-sm)', color: '#fff' }} placeholder="Your Number" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Service Required</label>
                <select style={{ width: '100%', padding: '12px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-focus)', borderRadius: 'var(--radius-sm)', color: '#fff' }}>
                  <option>Electrical</option>
                  <option>Solar</option>
                  <option>Motor & Borewell</option>
                  <option>Plumbing</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Details</label>
                <textarea rows={4} style={{ width: '100%', padding: '12px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-focus)', borderRadius: 'var(--radius-sm)', color: '#fff' }} placeholder="How can we help?"></textarea>
              </div>
              <button type="button" className="btn btn-primary" style={{ marginTop: '16px' }}>Submit Request</button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}
