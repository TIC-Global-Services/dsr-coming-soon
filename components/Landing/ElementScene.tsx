import AmenityCarousel, { type Amenity } from "@/components/Reusable/AmenityCarousel";

type ElementSceneProps = {
  id: string;
  number: string;
  name: string;
  title: string;
  description: string;
  amenities: readonly Amenity[];
  next?: { id: string; label: string };
};

export default function ElementScene({
  id,
  number,
  name,
  title,
  description,
  amenities,
  next,
}: ElementSceneProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
    >
      <div className="grid min-h-svh content-end gap-4 px-4 pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] font-display text-[#fefefe] sm:gap-5 sm:px-6 lg:grid-cols-2 lg:items-start lg:px-[50px] lg:pb-[9svh]">
        <div data-chapter-copy className="order-1 opacity-[var(--chapter-reveal,1)] lg:order-0">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            {number} / 05 · {name}
          </p>
          <h2 id={`${id}-heading`} className="text-[clamp(1.6rem,7vw,2rem)] leading-tight tracking-tight sm:text-[40px]">
            {title}
          </h2>
          <p className="mt-2 max-w-md text-[13px] leading-snug text-white/90 sm:text-base">
            {description}
          </p>
          {next && (
            <a
              href={`#go-${next.id}`}
              className="mt-2 inline-flex min-h-10 items-center gap-2 text-[11px] font-semibold tracking-widest uppercase transition-colors hover:text-[#ff9b9d] compact:hidden"
            >
              Next: {next.label}
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
        <AmenityCarousel amenities={amenities} name={name} />
      </div>
    </section>
  );
}
