type ElementSceneProps = {
  id: string;
  number: string;
  name: string;
  title: string;
  description: string;
  amenities: readonly string[];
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
      <div className="grid min-h-svh content-end gap-5 px-4 pt-28 pb-[9svh] font-display text-[#fefefe] sm:px-6 lg:grid-cols-2 lg:items-start lg:px-[50px]">
        <div data-chapter-copy>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            {number} / 05 · {name}
          </p>
          <h2 id={`${id}-heading`} className="text-3xl leading-none tracking-tight sm:text-[40px]">
            {title}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-snug text-white/90 sm:text-base">
            {description}
          </p>
          {next && (
            <a
              href={`#go-${next.id}`}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase hover:underline"
            >
              Next: {next.label}
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
        <ul data-chapter-cards className="grid grid-cols-3 gap-2 sm:gap-4">
          {amenities.map((amenity) => (
            <li
              key={amenity}
              className="flex min-h-20 flex-col justify-between gap-2 rounded-lg border border-white/15 bg-white/5 p-2 text-xs backdrop-blur-sm sm:min-h-32 sm:p-4 sm:text-sm"
            >
              <span className="self-end rounded-full bg-black/35 px-2 py-0.5 text-[9px] uppercase">
                Soon
              </span>
              {amenity}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
