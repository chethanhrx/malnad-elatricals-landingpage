import React from 'react';
import styles from './HomeSections.module.css';

export default function IntroSection() {
  return (
    <section className={`section ${styles.introSection}`}>
      <div className="container">
        <div className="text-center mb-2xl">
          <h2 className="text-display-2 mb-md">ONE HOME. MANY SYSTEMS.</h2>
          <p className="text-body-large" style={{ maxWidth: '800px', margin: '0 auto' }}>
            We understand that a modern home is a complex ecosystem. Electricity, solar power, water supply, and plumbing are all interconnected. At Malnad Electricals, we bring premium engineering and craftsmanship to every system that keeps your life moving.
          </p>
        </div>
        
        <div className="grid-4 text-center">
          <div className={styles.systemFeature}>
            <h3 className="text-heading-2 text-brand-energy mb-sm">01</h3>
            <h4 className="text-heading-2 mb-sm">Power</h4>
            <p className="text-body">Flawless electrical wiring and panel installations.</p>
          </div>
          <div className={styles.systemFeature}>
            <h3 className="text-heading-2 text-brand-energy mb-sm">02</h3>
            <h4 className="text-heading-2 mb-sm">Solar</h4>
            <p className="text-body">Sustainable energy systems for the modern roof.</p>
          </div>
          <div className={styles.systemFeature}>
            <h3 className="text-heading-2 text-brand-water mb-sm">03</h3>
            <h4 className="text-heading-2 mb-sm">Motors</h4>
            <p className="text-body">Reliable borewell pumps and motor servicing.</p>
          </div>
          <div className={styles.systemFeature}>
            <h3 className="text-heading-2 text-brand-water mb-sm">04</h3>
            <h4 className="text-heading-2 mb-sm">Water</h4>
            <p className="text-body">Seamless plumbing and water-line connections.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
