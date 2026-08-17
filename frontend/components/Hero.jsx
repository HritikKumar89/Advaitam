export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
        alt="Nature-inspired luxury villa overlooking misty mountains"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-charcoal/20" />

      {/* Vertical scroll indicator — a real sequence: this hero is section 1 of 5 */}
      <div className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4 text-cream/70 z-10">
        <span className="text-[10px] tracking-widest2">01</span>
        <span className="h-16 w-px bg-cream/30" />
        <span className="text-[10px] tracking-widest2">05</span>
        <span className="text-[9px] tracking-widest2 [writing-mode:vertical-rl] mt-2">SCROLL</span>
      </div>

      <div className="relative z-10 flex h-full items-center px-6 md:px-12 lg:px-24">
        <div className="max-w-xl">
          <h1 className="font-display text-cream text-5xl md:text-6xl leading-[1.1]">
            Building <br />
            <span className="italic text-gold">Nature-Inspired</span> <br />
            Luxury Destinations
          </h1>
          <p className="mt-6 text-cream/80 text-base leading-relaxed max-w-md">
            Advaitam creates exceptional spaces that harmonize luxury, nature and timeless living.
          </p>
          <a href="#projects" className="link-arrow text-gold mt-8 group">
            Explore Our Projects
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
