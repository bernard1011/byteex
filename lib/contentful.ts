import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID || "demo",
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || "demo",
});

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  announcementBar: string;
  heroHeadline: string;
  heroSubline: string;
  ctaText: string;
  founderName: string;
  founderStory: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Review {
  authorName: string;
  stars: number;
  body: string;
  totalReviews: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GreenStat {
  value: string;
  label: string;
  unit: string;
}

export interface Product {
  name: string;
  image: string;
  color: string;
}

// ─── Fallback data (used when CMS is not configured) ─────────────────────────

export const fallbackData = {
  siteConfig: {
    announcementBar:
      "CONSCIOUSLY MADE BUTTER SOFT STAPLES FOR EVERY DAY (OR NIGHT) | FREE SHIPPING on orders > $200 | easy 45 day return window.",
    heroHeadline: "Don't apologize for being comfortable.",
    heroSubline: "",
    ctaText: "Customize Your Outfit",
    founderName: "Insert Name",
    founderStory:
      "Hi! My name's [Insert Name], and I founded [Insert] in ___. Our signature fabric is incredibly comfortable — unlike anything you've ever felt. From the compostable packaging, to the supplied washing bag, even the garments smells like fresh herbs when I first held them. We started this company because we believed that comfort shouldn't come at the cost of the planet. Every piece we make is ethically sourced, responsibly produced, and designed to last a lifetime.",
    ctaReviewText: "Over 500+ 5 Star Reviews Online",
  } as SiteConfig & { ctaReviewText: string },

  features: [
    {
      icon: "🌿",
      title: "Ethically sourced.",
      description:
        "Our fabrics and garments are made in Portugal. We build strong relationships with our immediate suppliers and visit as often as possible.",
    },
    {
      icon: "♻️",
      title: "Responsibly made.",
      description:
        "No wasteful extras, like tags or plastic packaging. We care deeply about reducing our environmental footprint at every step.",
    },
    {
      icon: "☀️",
      title: "Made for living in.",
      description:
        "Beautiful, comfortable loungewear for day or night. Designed to move with you through every moment of your day.",
    },
    {
      icon: "〰️",
      title: "Unimaginably comfortable.",
      description:
        "Our signature fabric is incredibly comfortable — unlike anything you've ever felt. Once you try it, you'll never go back.",
    },
  ] as Feature[],

  reviews: [
    {
      authorName: "Amy F.",
      stars: 5,
      body: "Obsessed with my Loungewear set. I have the Jogger and the sweatshirt. Quality product on every level. From the compostable packaging, to the supplied washing bag, even the garments smells like fresh herbs when I first held them...",
      totalReviews: "One of 500+ 5 Star Reviews Online",
    },
    {
      authorName: "Jane, S.",
      stars: 4,
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sed sollicitudin dolor, non sodales justo.",
      totalReviews: "One of 500+ 5 Star Reviews Online",
    },
    {
      authorName: "Jane, S.",
      stars: 5,
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sed sollicitudin dolor, non sodales justo. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      totalReviews: "One of 500+ 5 Star Reviews Online",
    },
    {
      authorName: "Jane, S.",
      stars: 5,
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sed sollicitudin dolor, non sodales justo.",
      totalReviews: "One of 500+ 5 Star Reviews Online",
    },
  ] as Review[],

  faqs: [
    {
      question: "Where are your products made?",
      answer:
        "Our fabrics and garments are made in Portugal. We build strong relationships with our immediate suppliers and visit as often as possible.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer an easy 45-day return window. Items must be unworn and in original condition.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "We ship your items within 1-2 days of receiving your order. Standard delivery takes 3-5 business days.",
    },
    {
      question: "Do you offer free shipping?",
      answer: "Yes! We offer free shipping on all orders over $200.",
    },
    {
      question: "What is your fabric made from?",
      answer:
        "Our signature fabric is a proprietary blend that is incredibly soft and comfortable. It is ethically sourced and environmentally friendly.",
    },
    {
      question: "How do I care for my BYTEEX pieces?",
      answer:
        "We recommend machine washing on a gentle cycle with cold water. Use the supplied washing bag for best results. Tumble dry low or lay flat to dry.",
    },
  ] as FAQItem[],

  greenStats: [
    { value: "3,927", label: "of CO2 saved", unit: "kg" },
    { value: "2,546,167", label: "of drinking water saved", unit: "days" },
    { value: "7,321", label: "of energy saved", unit: "kWh" },
  ] as GreenStat[],

  pressLogos: [
    "ECO-STYLIST",
    "Canadian Living",
    "JILLIAN HARRIS",
    "THE ECO HUB",
    "TRENDHUNTER",
  ],
};

// ─── CMS fetchers (with fallback) ────────────────────────────────────────────

async function safeFetch<T>(
  fetcher: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    if (
      !process.env.CONTENTFUL_SPACE_ID ||
      process.env.CONTENTFUL_SPACE_ID === "demo"
    ) {
      return fallback;
    }
    return await fetcher();
  } catch {
    return fallback;
  }
}

export async function getSiteConfig() {
  return safeFetch(async () => {
    const entries = await client.getEntries({
      content_type: "siteConfig",
      limit: 1,
    });
    return entries.items[0]?.fields as unknown as SiteConfig;
  }, fallbackData.siteConfig);
}

export async function getFeatures() {
  return safeFetch(async () => {
    const entries = await client.getEntries({
      content_type: "feature",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      order: ["sys.createdAt"] as any,
    });
    return entries.items.map((i) => i.fields) as unknown as Feature[];
  }, fallbackData.features);
}

export async function getReviews() {
  return safeFetch(async () => {
    const entries = await client.getEntries({
      content_type: "review",
    });
    return entries.items.map((i) => i.fields) as unknown as Review[];
  }, fallbackData.reviews);
}

export async function getFAQs() {
  return safeFetch(async () => {
    const entries = await client.getEntries({
      content_type: "faq",
    });
    return entries.items.map((i) => i.fields) as unknown as FAQItem[];
  }, fallbackData.faqs);
}

export async function getGreenStats() {
  return safeFetch(async () => {
    const entries = await client.getEntries({
      content_type: "greenStat",
    });
    return entries.items.map((i) => i.fields) as unknown as GreenStat[];
  }, fallbackData.greenStats);
}
