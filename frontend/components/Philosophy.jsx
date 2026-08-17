const PILLARS = [
  { icon: "🌿", title: "Nature First", desc: "We design with nature, not against it." },
  { icon: "📈", title: "Timeless Design", desc: "Thoughtful architecture that stands the test of time." },
  { icon: "📍", title: "Prime Destinations", desc: "Carefully chosen locations with unmatched potential." },
  { icon: "💎", title: "Enduring Value", desc: "Spaces that deliver lifestyle enrichment and long-term value." },
];

export default function Philosophy() {
  return (
    <section className="bg-cream py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <p className="eyebrow mb-4">Our Philosophy</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink">Beyond Real Estate. We Create Legacies.</h2>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        {PILLARS.map((p) => (
          <div key={p.title} className="text-center">
            <div className="text-2xl mb-4">{p.icon}</div>
            <h3 className="font-display text-base mb-2 text-ink">{p.title}</h3>
            <p className="text-xs text-ink/60 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
