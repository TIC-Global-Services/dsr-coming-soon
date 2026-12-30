import FooterWordmark from "./FooterWordmark";
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} aria-labelledby="footer-heading">
      <div className={styles.signup} data-chapter-copy>
        <p className={styles.eyebrow}>Step into what’s next.</p>
        <h2 id="footer-heading">Be first to<br />experience the <span>extraordinary</span></h2>
        <div className={styles.form}>
          <label className="sr-only" htmlFor="updates-email">Email address</label>
          <input id="updates-email" type="email" autoComplete="email" placeholder="Enter your email address" />
          <button type="button" disabled title="Email updates registration opens soon">Get Updates</button>
        </div>
      </div>
      <FooterWordmark />
      <div className={styles.bottom}>
        <div className={styles.legal}><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-service">Terms of Service</Link></div>
        <div className={styles.socials} aria-label="DSR Group social channels">
          <a href="https://www.facebook.com/DSRInfra" target="_blank" rel="noopener noreferrer" aria-label="DSR Group on Facebook (opens in a new tab)"><Image src="/assets/footer/facebook.svg" width={12} height={18} alt="Facebook" /></a>
          <a href="https://x.com/dsrinfra" target="_blank" rel="noopener noreferrer" aria-label="DSR Group on X (opens in a new tab)"><Image src="/assets/footer/x.svg" width={18} height={18} alt="X" /></a>
          <a href="https://www.instagram.com/dsr_infrastructure/" target="_blank" rel="noopener noreferrer" aria-label="DSR Group on Instagram (opens in a new tab)"><Image src="/assets/footer/instagram.svg" width={16} height={18} alt="Instagram" /></a>
        </div>
        <p>© 2026 <span>Infinity by DSR.</span> All rights reserved.</p>
      </div>
    </footer>
  );
}
