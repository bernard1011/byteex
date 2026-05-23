import {
  getSiteConfig,
  getFeatures,
  getReviews,
  getFAQs,
  getGreenStats,
  fallbackData,
} from "@/lib/contentful";

import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PressBar from "@/components/PressBar";
import ProductFeatures from "@/components/ProductFeatures";
import BrandStory from "@/components/BrandStory";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import GreenImpact from "@/components/GreenImpact";
import FinalCTA from "@/components/FinalCTA";

// ISR — re-fetch CMS content every 60 seconds
export const revalidate = 60;

export default async function Home() {
  const [config, features, reviews, faqs, greenStats] = await Promise.all([
    getSiteConfig(),
    getFeatures(),
    getReviews(),
    getFAQs(),
    getGreenStats(),
  ]);

  const siteConfig = config as typeof fallbackData.siteConfig;

  return (
    <>
      <AnnouncementBar text={siteConfig?.announcementBar} />
      <Header />
      <main>
        <Hero
          headline={siteConfig?.heroHeadline}
          ctaText={siteConfig?.ctaText}
          review={siteConfig?.ctaReviewText}
        />
        <PressBar />
        <ProductFeatures features={features} />
        <BrandStory
          founderName={siteConfig?.founderName}
          founderStory={siteConfig?.founderStory}
          ctaText={siteConfig?.ctaText}
        />
        <HowItWorks
          ctaText={siteConfig?.ctaText}
          reviewText={siteConfig?.ctaReviewText}
        />
        <Reviews reviews={reviews} ctaText={siteConfig?.ctaText} />
        <FAQ faqs={faqs} ctaText={siteConfig?.ctaText} />
        <GreenImpact stats={greenStats} />
        <FinalCTA ctaText={siteConfig?.ctaText} />
      </main>
    </>
  );
}
