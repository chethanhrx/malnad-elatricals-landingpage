import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import styles from "./MobileStickyCTA.module.css";
import clsx from "clsx";

export default function MobileStickyCTA() {
  return (
    <div className={styles.stickyContainer}>
      <Link href="tel:+910000000000" className={clsx(styles.actionBtn, styles.actionBtnPrimary)}>
        <Phone size={22} />
        <span>Call Now</span>
      </Link>
      
      <Link href="https://wa.me/910000000000" className={styles.actionBtn} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={22} />
        <span>WhatsApp</span>
      </Link>
      
      <Link href="/contact" className={styles.actionBtn}>
        <MapPin size={22} />
        <span>Directions</span>
      </Link>
    </div>
  );
}
