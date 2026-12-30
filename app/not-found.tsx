import Link from "next/link";
import Navbar from "@/components/Navigations/Navbar";
import Footer from "@/components/Landing/Footer";
import LiquidGrainBackground from "@/components/Reusable/LiquidGrainBackground";
import styles from "./not-found.module.css";

export default function NotFound() {
  return <div className={styles.page}>
    <LiquidGrainBackground scenes={[{ at: 0, scene: "hero" }]} warp={0.72} grain={0.09} />
    <div className={styles.shade} />
    <div className={styles.nav}><Navbar /></div>
    <main className={styles.main}>
      <div className={styles.art} aria-hidden="true">
        <span className={styles.number}>404</span>

      </div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span />A moment outside the loop</p>
        <h1>Some paths end.<br /><span>Possibilities don’t.</span></h1>
        <p className={styles.description}>This page isn’t here, but something extraordinary is.<br className={styles.desktopBreak} /> Let’s take you back to Infinity.</p>
        <Link href="/" className={styles.home}>Return to Infinity<span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span></Link>
      </div>
      <p className={styles.caption}>Kondapur, Hyderabad <span aria-hidden="true">·</span> Infinity by DSR</p>
    </main>
    <div className={styles.footer}><Footer /></div>
  </div>;
}
