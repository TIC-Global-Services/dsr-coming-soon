import Image from "next/image";
import Link from "next/link";
import EarlyAccessButton from "./EarlyAccessButton";
import SoundButton from "./SoundButton";

export default function Navbar() {
  return (
    <header className="px-4 pt-4 sm:px-6 sm:pt-6 lg:px-[50px] lg:pt-[50px]">
      <nav
        aria-label="Main navigation"
        className="flex h-[52px] items-center justify-between gap-2"
      >
        <Link
          href="/"
          aria-label="DSR Group Infinity home"
          className="flex shrink-0 items-center gap-2 sm:gap-5"
        >
          <Image
            src="/assets/logo/dsr_logo.png"
            alt=""
            width={210}
            height={82}
            loading="eager"
            className="h-auto w-[46px] sm:w-[70px]"
          />
          <span aria-hidden="true" className="grid w-0 place-content-center">
            <Image
              src="/assets/icons/navbar-divider.svg"
              alt=""
              width={28}
              height={1}
              className="max-w-none rotate-90"
            />
          </span>
          <Image
            src="/assets/logo/dsr_infinity_logo.png"
            alt=""
            width={285}
            height={211}
            loading="eager"
            className="h-auto w-[46px] sm:w-[70px]"
          />
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <EarlyAccessButton />
          <SoundButton src="/assets/audio/landing-ambient.mp3" />
        </div>
      </nav>
    </header>
  );
}
