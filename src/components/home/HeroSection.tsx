"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import styles from "./HeroSection.module.css";
import Link from "next/link";
import { motion } from "framer-motion";

// Dynamically import the 3D scene to prevent SSR issues and reduce initial bundle size
const HeroScene = dynamic(() => import("../canvas/HeroScene"), { 
  ssr: false,
  loading: () => <div className={styles.canvasWrapper} style={{ backgroundColor: '#0a0f14' }} />
});

export default function HeroSection() {
  return (
    <section className={styles.heroContainer}>
      <div className={styles.canvasWrapper}>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className={styles.overlay}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <span className={`${styles.subtitle} mb-sm`}>Malnad Electricals</span>
          <h1 className={`${styles.title} text-display-1`}>
            POWERING HOMES.<br />KEEPING LIFE MOVING.
          </h1>
          <p className={`${styles.description} text-body-large`}>
            Electrical, solar, motor, borewell and plumbing solutions for homes around Garthikere and Thirthahalli.
          </p>
          
          <div className={styles.ctaGroup}>
            <Link href="/contact" className="btn btn-primary">
              Get Service
            </Link>
            <Link href="#services" className="btn btn-secondary">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
