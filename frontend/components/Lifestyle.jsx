const GALLERY = [
  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=500",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500",
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=500",
  "https://images.unsplash.com/photo-1476234251651-f353703a034d?w=500",
];

export default function Lifestyle() {
  return (
    <section id="lifestyle" className="bg-cream py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 items-center">
        <div>
          <p className="eyebrow mb-4">Crafted For Life</p>
          <h2 className="font-display text-2xl md:text-3xl text-ink leading-snug mb-6">
            Spaces that inspire. <br /> Experiences that stay.
          </h2>
          <a href="#lifestyle" className="link-arrow text-ink border-b border-ink/40 pb-1">
            View Lifestyle <span>→</span>
          </a>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {GALLERY.map((src, idx) => (
            <div key={idx} className="aspect-[3/4] overflow-hidden">
              <img src={src} alt="Advaitam lifestyle" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
