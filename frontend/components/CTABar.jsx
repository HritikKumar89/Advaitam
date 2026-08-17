"use client";
import { useSiteVisit } from "../context/SiteVisitContext";

export default function CTABar() {
  const { openModal } = useSiteVisit();

  return (
    <section className="bg-charcoal py-14 px-6 md:px-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <h3 className="font-display text-cream text-2xl md:text-3xl">Begin your journey with Advaitam.</h3>
        <div className="flex gap-4">
          <button onClick={() => openModal("site-visit")} className="btn-gold">Book a Site Visit</button>
          <button onClick={() => openModal("brochure")} className="btn-outline-light">Download Brochure ↓</button>
        </div>
      </div>
    </section>
  );
}
