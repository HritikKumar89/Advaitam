"use client";
import { useState } from "react";
import { submitLead } from "../lib/api";

export default function SiteVisitModal({ open, onClose, type = "site-visit" }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", projectInterest: "", message: "" });
  const [status, setStatus] = useState("idle");

  if (!open) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await submitLead({ ...form, type });
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 backdrop-blur-sm px-4">
      <div className="bg-cream max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-ink/60 hover:text-ink text-xl"
          aria-label="Close"
        >
          ×
        </button>

        {status === "success" ? (
          <div className="text-center py-8">
            <p className="eyebrow mb-3">Thank you</p>
            <h3 className="font-display text-2xl mb-2">We&apos;ve received your request.</h3>
            <p className="text-sm text-ink/70">Our team will reach out shortly.</p>
          </div>
        ) : (
          <>
            <p className="eyebrow mb-2">{type === "site-visit" ? "Book a Site Visit" : "Download Brochure"}</p>
            <h3 className="font-display text-2xl mb-6">Begin your journey with Advaitam.</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name" placeholder="Full Name" required value={form.name} onChange={handleChange}
                className="w-full bg-transparent border border-ink/20 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              />
              <input
                name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange}
                className="w-full bg-transparent border border-ink/20 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              />
              <input
                name="phone" placeholder="Phone" required value={form.phone} onChange={handleChange}
                className="w-full bg-transparent border border-ink/20 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              />
              <input
                name="projectInterest" placeholder="Project of Interest (optional)" value={form.projectInterest} onChange={handleChange}
                className="w-full bg-transparent border border-ink/20 px-4 py-3 text-sm focus:outline-none focus:border-gold"
              />
              {status === "error" && <p className="text-red-700 text-xs">Something went wrong. Please try again.</p>}
              <button type="submit" disabled={status === "loading"} className="btn-gold w-full mt-2">
                {status === "loading" ? "Sending..." : "Submit Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
