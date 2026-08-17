"use client";
import { useState } from "react";

export default function DestinationSection({ destination }) {
  const [playing, setPlaying] = useState(false);

  if (!destination) return null;

  return (
    <section id="destination" className="relative h-[560px] w-full overflow-hidden">
      <img
        src={destination.imageUrl}
        alt={destination.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/50" />

      <div className="relative z-10 flex h-full items-center px-6 md:px-16">
        <div className="max-w-sm">
          <p className="eyebrow mb-3">Destination</p>
          <h2 className="font-display text-cream text-4xl leading-tight mb-4">
            {destination.name}. <br /> <span className="italic text-gold">{destination.highlight}</span>.
          </h2>
          <p className="text-cream/75 text-sm leading-relaxed mb-6">{destination.description}</p>
          <a href="#destination" className="link-arrow text-gold">
            Explore Destination <span>→</span>
          </a>
        </div>
      </div>

      <button
        onClick={() => setPlaying(true)}
        className="absolute right-16 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3 z-10"
        aria-label="Play destination video"
      >
        <span className="h-16 w-16 rounded-full border border-cream/50 flex items-center justify-center text-cream text-xl group-hover:bg-cream">
          ▶
        </span>
        <span className="text-[10px] tracking-widest2 text-cream/80">Play Video</span>
      </button>

      {playing && destination.videoUrl && (
        <div className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center px-4" onClick={() => setPlaying(false)}>
          <video src={destination.videoUrl} controls autoPlay className="max-w-3xl w-full" />
        </div>
      )}
    </section>
  );
}
