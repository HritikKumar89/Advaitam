"use client";
import { useState } from "react";

export default function ProjectsCarousel({ projects }) {
  const [start, setStart] = useState(0);
  const visible = 3;

  const canPrev = start > 0;
  const canNext = start + visible < projects.length;

  const shown = projects.slice(start, start + visible);

  return (
    <section id="projects" className="bg-charcoal py-24 px-6 md:px-12 relative">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="eyebrow mb-4">Our Projects</p>
        <h2 className="font-display text-3xl md:text-4xl text-cream">Three Distinct Experiences. <br /> One Philosophy.</h2>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {canPrev && (
          <button
            onClick={() => setStart((s) => Math.max(0, s - 1))}
            className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-cream/30 items-center justify-center text-cream hover:bg-cream hover:text-charcoal transition-colors"
            aria-label="Previous project"
          >
            ‹
          </button>
        )}
        {canNext && (
          <button
            onClick={() => setStart((s) => Math.min(projects.length - visible, s + 1))}
            className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-cream/30 items-center justify-center text-cream hover:bg-cream hover:text-charcoal transition-colors"
            aria-label="Next project"
          >
            ›
          </button>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shown.map((project) => (
            <div key={project.slug || project.name} className="relative h-[420px] overflow-hidden group">
              <img
                src={project.imageUrl}
                alt={project.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-display text-cream text-xl mb-1">{project.name}</h3>
                <p className="text-cream/70 text-xs mb-1">{project.tagline}</p>
                <p className="text-cream/60 text-xs mb-3">{project.description}</p>
                <a href={`/projects/${project.slug}`} className="link-arrow text-gold text-[11px]">
                  Explore Project <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {projects.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 w-1.5 rounded-full ${idx === start ? "bg-gold" : "bg-cream/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
