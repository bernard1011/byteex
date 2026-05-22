"use client";
 
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import Envi from "@/public/icons/enviorm.png";
import Sunmoon from "@/public/icons/sunmoon.png";
import Wave from "@/public/icons/wave.png";
import Green from "@/public/icons/green.png";
 
interface Feature {
  icon: string;
  title: string;
  description: string;
}
 
interface ProductFeaturesProps {
  features: Feature[];
}
 
const productImages = [
  {
    src: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=700&q=80",
    label: "White Robe",
  },
  {
    src: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=700&q=80",
    label: "Comfort Set",
  },
  {
    src: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=700&q=80",
    label: "Loungewear",
  },
];
 
const iconMap: Record<string, StaticImageData> = {
  Green,
  Envi,
  Sunmoon,
  Wave,
};
 
export default function ProductFeatures({ features }: ProductFeaturesProps) {
  const [imageIdx, setImageIdx] = useState(0);
 
  const prev = () =>
    setImageIdx((i) => (i - 1 + productImages.length) % productImages.length);
  const next = () =>
    setImageIdx((i) => (i + 1) % productImages.length);
 
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
 
        {/* Heading — mobile only, above everything */}
        <h2 className="md:hidden text-3xl text-[#1a2744] mb-12 text-center">
          Loungewear you can be proud of.
        </h2>
 
        <div className="grid md:grid-cols-2 gap-12 items-start">
 
          {/* ── Left column: heading (desktop) + features ── */}
          <div className="order-2 md:order-1 space-y-10">
 
            {/* Heading — desktop only, inside the column so it aligns with image top */}
            <h2 className="hidden md:block text-4xl text-[#1a2744]">
              Loungewear you can be proud of.
            </h2>
 
            <div className="md:space-y-10">
              {features.map((feat, i) => {
                const iconSrc = iconMap[feat.icon];
                return (
                  <motion.div key={i}>
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.12, duration: 0.5 }}
                      viewport={{ once: true, margin: "-40px" }}
                      className="
                        py-8 md:py-0
                        flex flex-col items-center text-center
                        md:flex-row md:items-start md:text-left md:gap-4
                      "
                    >
                      <div className="w-14 h-14 md:w-10 md:h-10 rounded-full bg-[#f5f0ea] flex items-center justify-center flex-shrink-0 mb-3 md:mb-0">
                        {iconSrc ? (
                          <Image src={iconSrc} alt={feat.icon} width={28} height={28} className="object-contain" />
                        ) : (
                          <span className="text-xl leading-none">{feat.icon}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1a2744] text-base mb-2">{feat.title}</h3>
                        <p className="text-sm text-[#1a2744]/60 leading-relaxed">{feat.description}</p>
                      </div>
                    </motion.div>
                    {i < features.length - 1 && (
                      <hr className="md:hidden border-t border-[#1a2744]/10" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
 
          {/* ── Right column: image carousel ── */}
          <div className="order-1 md:order-2 self-start">
 
            <div className="flex items-center gap-3">
 
              {/* Left arrow */}
              <button
                onClick={prev}
                className="flex-shrink-0 text-[#1a2744]/40 hover:text-[#1a2744] transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={28} />
              </button>
 
              {/* Main image */}
              <div className="flex-1">
                <div className="w-full aspect-[2/3] md:aspect-[4/5] bg-[#f5f0ea] relative overflow-hidden rounded-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={imageIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={productImages[imageIdx].src}
                        alt={productImages[imageIdx].label}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </motion.div>
                  </AnimatePresence>
 
                  {/* Thumbnails — overlaid at bottom of image */}
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
                    {productImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setImageIdx(i)}
                        className={`relative w-12 h-12 rounded-sm overflow-hidden flex-shrink-0 transition-all duration-300 ${
                          i === imageIdx
                            ? "ring-2 ring-white"
                            : "opacity-60 hover:opacity-90"
                        }`}
                        aria-label={img.label}
                      >
                        <Image
                          src={img.src}
                          alt={img.label}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
 
              {/* Right arrow */}
              <button
                onClick={next}
                className="flex-shrink-0 text-[#1a2744]/40 hover:text-[#1a2744] transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={28} />
              </button>
 
            </div>
 
            {/* Image label */}
            <p className="text-center text-xs text-[#1a2744]/50 mt-2 tracking-wide">
              {productImages[imageIdx].label}
            </p>
 
          </div>
 
        </div>
 
        {/* ── Mobile-only CTA + stars ── */}
        <div className="md:hidden mt-10 flex flex-col items-center gap-3">
          <a
            href="#shop"
            className="inline-flex w-full justify-center items-center gap-3 bg-[#1a2744] text-white text-sm px-10 py-4 hover:bg-[#2a3a5a] transition-colors group"
          >
            Customize Your Outfit
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-[#f0b429] fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-[#1a2744]/50">Over 500+ 5 Star Reviews Online</span>
          </div>
        </div>
 
      </div>
    </section>
  );
}
 
