import HeroSection from "@/components/sections/HeroSection";
import FeaturedWatches from "@/components/sections/FeaturedWatches";
import LuxuryShowcase from "@/components/sections/LuxuryShowcase";
import CollectionsSection from "@/components/sections/CollectionsSection";
import { StatsSection, FeaturesSection, AboutSection, TestimonialsSection, NewsletterSection } from "@/components/sections/Sections";

export default function Home() {
  return (
    <>
      <HeroSection/>
      <StatsSection/>
      <FeaturedWatches/>
      <LuxuryShowcase/>
      <CollectionsSection/>
      <FeaturesSection/>
      <AboutSection/>
      <TestimonialsSection/>
      <NewsletterSection/>
    </>
  );
}
