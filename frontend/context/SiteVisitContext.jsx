"use client";
import { createContext, useContext, useState } from "react";
import SiteVisitModal from "../components/SiteVisitModal";

const SiteVisitContext = createContext();

export function SiteVisitProvider({ children }) {
  const [modal, setModal] = useState({ open: false, type: "site-visit" });

  const openModal = (type = "site-visit") => setModal({ open: true, type });
  const closeModal = () => setModal({ open: false, type: "site-visit" });

  return (
    <SiteVisitContext.Provider value={{ openModal }}>
      {children}
      <SiteVisitModal open={modal.open} type={modal.type} onClose={closeModal} />
    </SiteVisitContext.Provider>
  );
}

export const useSiteVisit = () => useContext(SiteVisitContext);
