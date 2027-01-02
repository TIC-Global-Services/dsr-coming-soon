import Link from "next/link";
import Navbar from "@/components/Navigations/Navbar";
import Footer from "@/components/Landing/Footer";
import LiquidGrainBackground from "@/components/Reusable/LiquidGrainBackground";
import { notFoundPage as copy } from "@/data/Content/Pages";

export default function NotFound() {
  return (
    <div className="relative isolate min-h-svh bg-[#080909] text-[#fefefe]">
      <LiquidGrainBackground scenes={[{ at: 0, scene: "hero" }]} warp={0.72} grain={0.09} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(#0003,#0009_65%,#000b)]" />
      <div className="relative z-10"><Navbar /></div>
      <main className="relative z-1 flex min-h-[calc(100svh-102px)] flex-col items-center justify-center px-6 pt-6 pb-8 text-center max-[601px]:min-h-[calc(100svh-68px)] max-[601px]:px-5">
        <div aria-hidden="true" className="relative grid h-[clamp(140px,25svh,260px)] w-[min(780px,85vw)] place-items-center max-[601px]:h-[170px] max-[601px]:w-full min-[601px]:[@media(max-height:700px)]:h-[140px]">
          <span className="font-display text-[clamp(130px,20vw,240px)] leading-none font-semibold tracking-[-.065em] text-[#ffffff0a] [-webkit-text-stroke:1px_#ffffff30] max-[601px]:text-[155px] min-[601px]:[@media(max-height:700px)]:text-[160px]">{copy.code}</span>
        </div>
        <div className="relative mt-[22px] motion-safe:animate-appear max-[601px]:mt-3">
          <p className="flex items-center justify-center gap-2.5 text-[10px] tracking-[.2em] text-[#ffffffa6] uppercase">
            <span className="size-[5px] rounded-[50%] bg-[#e67579] shadow-[0_0_14px_#d54b55]" />{copy.eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(32px,4.2vw,60px)] leading-[1.08] font-normal tracking-[-.035em] min-[601px]:[@media(max-height:700px)]:text-[40px]">
            {copy.title}<br /><span className="text-[#ffffff90]">{copy.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[380px] text-[14px] leading-[1.7] text-[#ffffffa6] max-[601px]:text-[13px]">
            {copy.description}<br className="max-[601px]:hidden" /> {copy.invitation}
          </p>
          <Link href="/" className="group mt-7 inline-flex min-h-[52px] items-center gap-[30px] rounded-[100px] border border-[#ffffff40] py-2 pr-2 pl-6 font-display text-[14px] transition-[background-color,border-color] duration-300 ease-[ease] hover:border-[#e67579] hover:bg-[#ffffff0d] focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-[#f87073]">
            {copy.cta}
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-[50%] bg-[#fefefe] text-[#171717] transition-[background-color] duration-300 ease-[ease] group-hover:bg-[#f1b2b5]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </Link>
        </div>
        <p className="mt-[45px] flex items-center gap-5 text-[9px] tracking-[.13em] text-[#ffffff66] uppercase max-[601px]:mt-9 max-[601px]:gap-3 max-[601px]:text-[8px] min-[601px]:[@media(max-height:700px)]:mt-6">
          {copy.captionPlace} <span aria-hidden="true" className="text-[20px] text-[#ffffff80]">·</span> {copy.captionBrand}
        </p>
      </main>
      <div className="relative z-1"><Footer /></div>
    </div>
  );
}
