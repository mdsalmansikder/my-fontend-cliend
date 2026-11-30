import type { Metadata } from "next";
import { HeroBanner } from "@/components/home/hero-banner";
import { PlatformStats } from "@/components/home/platform-stats";
import { FeaturesSection } from "@/components/home/features-section";
import { RecentEventsSection } from "@/components/home/recent-events-section";
import { CommunityGallery } from "@/components/home/community-gallery";
import { HowItWorks } from "@/components/home/how-it-works";
import { NewsletterSection } from "@/components/home/newsletter-section";

export const metadata: Metadata = {
  title: "Kindora — Together We Make a Difference",
  description:
    "Small Actions. Big Changes. Stronger Communities. Discover local volunteering opportunities and become part of something meaningful.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroBanner />
      <PlatformStats />
      <FeaturesSection />
      <RecentEventsSection />
      <CommunityGallery />
      <HowItWorks />
      <NewsletterSection />
    </div>
  );
}
