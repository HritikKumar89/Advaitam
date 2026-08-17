import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Philosophy from "../components/Philosophy";
import ProjectsCarousel from "../components/ProjectsCarousel";
import Lifestyle from "../components/Lifestyle";
import DestinationSection from "../components/DestinationSection";
import CTABar from "../components/CTABar";
import Footer from "../components/Footer";
import { SiteVisitProvider } from "../context/SiteVisitContext";
import { getProjects, getDestinations } from "../lib/api";

const FALLBACK_PROJECTS = [
  { name: "Advaitam 17", slug: "advaitam-17", tagline: "Premium Residences", description: "Where nature meets contemporary living.", imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800" },
  { name: "Advaitam Enclave", slug: "advaitam-enclave", tagline: "Luxury Villas", description: "Private spaces. Timeless lifestyle.", imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800" },
  { name: "Advaitam Resorts", slug: "advaitam-resorts", tagline: "Resort Living", description: "Rejuvenate. Reconnect. Rediscover.", imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800" },
];

const FALLBACK_DESTINATION = {
  name: "Jim Corbett",
  highlight: "Nature's Finest",
  description: "A land of breathtaking beauty, thriving wildlife, and rising opportunities.",
  imageUrl: "https://images.unsplash.com/photo-1602088113235-229c19758e9d?w=1200",
  videoUrl: "",
};

export default async function HomePage() {
  const projects = await getProjects();
  const destinations = await getDestinations();

  const projectList = projects.length ? projects : FALLBACK_PROJECTS;
  const destination = destinations.length ? destinations[0] : FALLBACK_DESTINATION;

  return (
    <SiteVisitProvider>
      <Navbar />
      <Hero />
      <Philosophy />
      <ProjectsCarousel projects={projectList} />
      <Lifestyle />
      <DestinationSection destination={destination} />
      <CTABar />
      <Footer />
    </SiteVisitProvider>
  );
}
