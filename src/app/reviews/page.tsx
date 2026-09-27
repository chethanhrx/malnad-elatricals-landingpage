import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reviews | Malnad Electricals",
  description: "Read what our customers in Thirthahalli have to say about our electrical, solar, and motor services.",
};

export default function ReviewsPage() {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-primary">
      <div className="container" style={{ paddingTop: "100px", textAlign: 'center' }}>
        
        <div className="mb-4xl">
          <h1 className="text-display-1 mb-md">CLIENT FEEDBACK</h1>
          <p className="text-body-large mx-auto" style={{ maxWidth: '800px' }}>
            Trust is built on consistent quality. We are gathering reviews from our valued clients in the Malnad region to showcase our commitment to excellence.
          </p>
        </div>

        <div style={{ 
          padding: 'var(--spacing-4xl)', 
          backgroundColor: 'var(--bg-secondary)', 
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed var(--border-focus)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 className="text-heading-2 mb-md text-brand-energy">Reviews Coming Soon</h2>
          <p className="text-body">
            We strictly verify all customer testimonials before publishing them. 
            Check back soon to read real feedback from homeowners in Garthikere and Thirthahalli.
          </p>
        </div>

      </div>
    </main>
  );
}
