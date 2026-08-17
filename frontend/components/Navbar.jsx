"use client";
import { useState } from "react";
import { useSiteVisit } from "../context/SiteVisitContext";

const LINKS = ["Home", "About Us", "Projects", "Why Advaitam", "Destination", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openModal } = useSiteVisit();

  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <nav className="flex items-center justify-between px-6 md:px-12 py-6">
        <div>
          <p className="font-display text-2xl tracking-wide text-cream">ADVAITAM</p>
          <p className="text-[9px] tracking-widest2 text-cream/60 -mt-1">BUILDING DESTINATIONS</p>
        </div>

        <ul className="hidden lg:flex items-center gap-8 text-xs tracking-widest2 uppercase text-cream/90">
          {LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-gold transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button onClick={() => openModal("site-visit")} className="border border-cream/40 text-cream px-5 py-2.5 text-xs tracking-widest2 uppercase hover:bg-cream hover:text-charcoal transition-colors">
            Book a Site Visit
          </button>
        </div>

        <button className="lg:hidden text-cream text-2xl" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-charcoal px-6 py-6">
          <ul className="flex flex-col gap-4 text-sm tracking-widest2 uppercase text-cream/90">
            {LINKS.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setMenuOpen(false)}>{link}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
