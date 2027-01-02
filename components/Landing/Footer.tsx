import FooterForm from "@/components/Forms/FooterForm";
import FooterWordmark from "./FooterWordmark";
import Link from "next/link";
import Image from "next/image";
import { footerCopy } from "@/data/Content/Footer";
import { legalLinks, socialLinks } from "@/data/Content/Links";

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate flex min-h-svh flex-col items-center overflow-hidden px-[50px] pt-[max(112px,14svh)] pb-[3svh] font-display text-[#fefefe] max-md:px-5 max-md:pt-[max(84px,11svh)] max-md:pb-3"
    >
      <div className="w-[min(100%,672px)] text-center opacity-[var(--chapter-reveal,1)]" data-chapter-copy>
        <p className="mb-1.5 text-[11px] uppercase">{footerCopy.eyebrow}</p>
        <h2 id="footer-heading" className="text-[40px] leading-[1.1] font-bold tracking-[-0.02em] uppercase max-md:text-[clamp(25px,6.6vw,40px)]">
          {footerCopy.headingLines[0]}<br />{footerCopy.headingLines[1]} <span className="text-[#c42b2c]">{footerCopy.headingAccent}</span>
        </h2>
        <FooterForm />
      </div>
      {/* Takes whatever height is left, so the form and bottom bar always fit on screen. */}
      {/* The absolute child gives Chrome a definite height for the wordmark's cqh units. */}
      <div className="relative w-full flex-1">
        <div className="absolute inset-0 flex items-end justify-center [container-type:size]">
          <FooterWordmark />
        </div>
      </div>
      <div className="mt-3 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-6 text-[11px] text-[#a8a8a8] uppercase max-md:grid-cols-1 max-md:justify-items-center max-md:gap-1">
        <div className="flex gap-5">
          {legalLinks.map(({ name, href }) => <Link key={href} href={href}>{name}</Link>)}
        </div>
        <div className="flex items-center gap-[30px]" aria-label="DSR Group social channels">
          {socialLinks.map(({ name, label, href, icon, width }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className="grid min-h-11 min-w-8 cursor-pointer place-items-center rounded-[50%] transition-[opacity,background-color] duration-250 ease-[ease] hover:bg-[#ffffff15] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f87073]"
            >
              <Image src={icon} width={width} height={18} alt={name} />
            </a>
          ))}
        </div>
        <p className="text-right max-md:text-center">© {footerCopy.year} <span className="text-[#c42b2c]">{footerCopy.brand}</span> {footerCopy.rights}</p>
      </div>
    </footer>
  );
}
