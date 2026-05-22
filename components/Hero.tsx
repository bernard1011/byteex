"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Envi from "@/public/icons/enviorm.png";
import Sunmoon from "@/public/icons/sunmoon.png";
import Wave from "@/public/icons/wave.png";
import Photo1 from "@/public/photo1.svg";
import Photo2 from "@/public/photo2.svg";
import Photo3 from "@/public/photo3.svg";
import Rectangle from "@/public/rectangle.png";
import PhUs from "@/public/ph.png";

interface HeroProps {
  headline?: string;
  ctaText?: string;
  review?: string;
  reviewAuthor?: string;
}

const heroFeatures = [
  { icon: Sunmoon, text: "Beautiful, comfortable loungewear for day or night." },
  { icon: Envi,    text: "No wasteful extras, like tags or plastic packaging." },
  { icon: Wave,    text: "Our signature fabric is incredibly comfortable — unlike anything you've ever felt." },
];

export default function Hero({ headline, ctaText, review, reviewAuthor }: HeroProps) {
  const displayHeadline = headline || "Don't apologize for being comfortable.";
  const displayCta = ctaText || "Customize Your Outfit";
  const displayReview = "Overjoyed with my Loungewear set. I have the jogger and the sweatshirt. Quality product on every level. From the compostable packaging, to the supplied washing bag, even the garments smells like fresh herbs when I first held them.";
  const displayAuthor = reviewAuthor || "Amy F.";

  const ReviewCard = () => (
    <div className="bg-white rounded-xl border border-[#1a2744]/8 shadow-md p-5 flex items-start gap-4">
      <div className="w-12 h-12 rounded-full flex-shrink-0 overflow-hidden">
        <Image src={PhUs} alt="userphoto" width={48} height={48} className="object-cover w-full h-full rounded-full" />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="text-sm font-bold text-[#1a2744]">{displayAuthor}</span>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-[#f0b429] fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[10px] text-[#1a2744]/50">One of 500+ 5 Star Reviews Online</span>
        </div>
        <p className="text-xs text-[#1a2744]/70 leading-relaxed">
          {displayReview}
        </p>
      </div>
    </div>
  );

  return (
    // pb-32 on mobile reserves space so the absolutely-positioned card
    // can hang below the section without being clipped.
    <section className="bg-white pt-4 relative pb-32 md:pb-28 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

          {/* ── Text column ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full md:w-1/2 order-1 md:order-1"
          >
            <h1 className="block md:hidden text-3xl leading-[1.1] text-[#1a2744] mb-6 text-center">
              {displayHeadline}
            </h1>
            <h1 className="hidden md:block text-5xl lg:text-[3.2rem] leading-[1.1] text-[#1a2744] mb-8 max-w-md">
              {displayHeadline}
            </h1>

            {/* Mobile collage */}
            <div className="block md:hidden mb-8">
              <div className="flex items-center justify-center mx-auto" style={{ height: "280px" }}>
                <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "50px", height: "155px", marginRight: "-1px" }}>
                  <Image src={Rectangle} alt="" fill className="object-cover" sizes="50px" />
                </div>
                <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "95px", height: "185px", marginRight: "3px" }}>
                  <Image src={Photo1} alt="BYTEEX loungewear" fill className="object-cover object-center" sizes="95px" priority />
                </div>
                <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "115px", height: "250px", marginRight: "3px" }}>
                  <Image src={Photo2} alt="BYTEEX White Robe" fill className="object-cover object-center" sizes="115px" priority />
                </div>
                <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "95px", height: "185px", marginRight: "-1px" }}>
                  <Image src={Photo3} alt="BYTEEX comfort" fill className="object-cover object-center" sizes="95px" />
                </div>
                <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "50px", height: "155px" }}>
                  <Image src={Rectangle} alt="" fill className="object-cover" sizes="50px" />
                </div>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-5 mb-10">
              {heroFeatures.map((feat, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 text-sm text-[#1a2744]/80"
                >
                  <Image src={feat.icon} alt="feature icon" width={32} height={32} className="object-contain flex-shrink-0" />
                  <span className="leading-snug">{feat.text}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <motion.a
              href="#shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="inline-flex w-full md:w-auto justify-center md:justify-start items-center gap-3 bg-[#1a2744] text-white text-sm px-10 py-4 hover:bg-[#2a3a5a] transition-colors group"
            >
              {displayCta}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

          </motion.div>

          {/* ── Desktop collage ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden md:flex md:w-1/2 order-2 items-center justify-center"
          >
            <div
              className="flex items-center justify-center w-full"
              style={{ height: "clamp(280px, 36vw, 460px)" }}
            >
              <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "clamp(30px, 4vw, 60px)", height: "55%", marginRight: "-1px" }}>
                <Image src={Rectangle} alt="" fill className="object-cover" sizes="60px" />
              </div>
              <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "clamp(80px, 12vw, 160px)", height: "75%", marginRight: "3px" }}>
                <Image src={Photo1} alt="BYTEEX loungewear" fill className="object-cover object-center" sizes="12vw" priority />
              </div>
              <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "clamp(100px, 14vw, 200px)", height: "100%", marginRight: "3px" }}>
                <Image src={Photo2} alt="BYTEEX White Robe" fill className="object-cover object-center" sizes="14vw" priority />
              </div>
              <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "clamp(80px, 12vw, 160px)", height: "75%", marginRight: "-1px" }}>
                <Image src={Photo3} alt="BYTEEX comfort" fill className="object-cover object-center" sizes="12vw" />
              </div>
              <div className="relative overflow-hidden rounded-sm flex-shrink-0" style={{ width: "clamp(30px, 4vw, 60px)", height: "55%" }}>
                <Image src={Rectangle} alt="" fill className="object-cover" sizes="60px" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Review card — absolute on both mobile and desktop, straddling the section boundary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-0 translate-y-1/2 z-10
                   w-[calc(100%-2rem)] left-4
                   md:w-[480px] md:left-8
                   lg:left-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        <ReviewCard />
      </motion.div>

    </section>
  );
}