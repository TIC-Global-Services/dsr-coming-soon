import ElementParticles from "@/components/Landing/ElementParticles";
import ElementScene from "@/components/Landing/ElementScene";
import Footer from "@/components/Landing/Footer";
import Hero from "@/components/Landing/Hero";
import InfinityModel from "@/components/Landing/InfinityModel";
import InfinityPanels from "@/components/Landing/InfinityPanels";
import ProjectLocation from "@/components/Landing/ProjectLocation";
import ProjectOverview from "@/components/Landing/ProjectOverview";
import Navbar from "@/components/Navigations/Navbar";
import LiquidGrainBackground from "@/components/Reusable/LiquidGrainBackground";
import { elements, infinityBackgroundTrack } from "@/data/Content/InfinityJourney";

export default function Home() {
  return (
    <div className="relative isolate min-h-dvh bg-black">
      <LiquidGrainBackground scenes={infinityBackgroundTrack} warp={0.72} grain={0.09} />
      <ElementParticles />
      <InfinityModel />
      <div className="pointer-events-none sticky top-0 z-10 h-0 [&_nav]:pointer-events-auto">
        <Navbar />
      </div>
      <InfinityPanels chapters={[
        { id: "intro", fadeIn: [0, 0], fadeOut: [0.037, 0.086], content: <Hero /> },
        ...elements.map(({ fadeIn, fadeOut, anchor, ...element }, index) => {
          const next = elements[index + 1];
          return {
            id: element.id,
            fadeIn,
            fadeOut,
            anchor,
            content: <ElementScene {...element} next={next ? { id: next.id, label: next.name } : { id: "overview", label: "Project at a glance" }} />,
          };
        }),
        { id: "overview", fadeIn: [0.788, 0.825], fadeOut: [0.87, 0.91], anchor: 0.843, content: <ProjectOverview /> },
        { id: "location", fadeIn: [0.919, 0.947], fadeOut: [0.958, 0.977], anchor: 0.95, content: <ProjectLocation /> },
        { id: "footer", fadeIn: [0.977, 0.997], anchor: 1, content: <Footer /> },
      ]} />
    </div>
  );
}
