"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Image from "next/image";

interface Review {
  authorName: string;
  stars: number;
  body: string;
  totalReviews?: string;
}

interface ReviewsProps {
  reviews: Review[];
  ctaText?: string;
}

const photoGridImages = [
  "/Rectangle 737.png",
  "/Rectangle 739.png",
  "/Rectangle 741.png",
  "/Rectangle 743.png",
  "/Rectangle 745.png",
  "/Rectangle 747.png",
  "/Rectangle 749.png",
  "/Rectangle 751.png",
  "/Rectangle 753.png",
  "/Rectangle 755.png",
  "/Rectangle 757.png",
];

const photoGridImages2 = [
  "/Rectangle 738.png",
  "/Rectangle 740.png",
  "/Rectangle 742.png",
  "/Rectangle 744.png",
  "/Rectangle 746.png",
  "/Rectangle 748.png",
  "/Rectangle 750.png",
  "/Rectangle 752.png",
  "/Rectangle 754.png",
  "/Rectangle 756.png",
  "/Rectangle 758.png",
];

function StarRating({ stars }: { stars: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 fill-current ${
            i < stars ? "text-[#f0b429]" : "text-gray-200"
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews({ reviews, ctaText }: ReviewsProps) {
  const [page, setPage] = useState(0);
  const [mobileCurrent, setMobileCurrent] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, page * perPage + perPage);
  const mobilePrev = () => setMobileCurrent((i) => (i - 1 + reviews.length) % reviews.length);
  const mobileNext = () => setMobileCurrent((i) => (i + 1) % reviews.length);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className=" text-3xl md:text-4xl text-[#1a2744] mb-3">
            What are our fans saying?
          </h2>
          <p className="text-sm text-[#1a2744]/60 max-w-lg mx-auto leading-relaxed">
            Real customers, real comfort. Join thousands of happy loungewear
            lovers who have made BYTEEX part of their daily ritual.
          </p>
        </motion.div>
      </div>

      {/* Photo grid — desktop, full width */}
      <div className="hidden md:flex flex-col gap-1 mb-10 overflow-hidden">
        <div className="grid grid-cols-11 gap-1">
          {photoGridImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="aspect-square relative overflow-hidden"
            >
              <Image
                src={img}
                alt={`Customer photo ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="9vw"
              />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-11 gap-1">
          {photoGridImages2.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="aspect-square relative overflow-hidden"
            >
              <Image
                src={img}
                alt={`Customer photo ${photoGridImages.length + i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="9vw"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Photo strip — mobile auto-scroll */}
        <div className="md:hidden overflow-hidden mb-8 flex flex-col gap-1">
          {([photoGridImages, photoGridImages2] as const).map((images, row) => (
            <div
              key={row}
              className="flex gap-1 w-max animate-marquee"
              style={{ animationDuration: row === 0 ? "55s" : "70s" }}
            >
              {[...images, ...images].map((img, i) => (
                <div key={i} className="w-16 h-16 relative shrink-0 overflow-hidden ">
                  <Image
                    src={img}
                    alt={`Customer photo ${(i % images.length) + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile carousel — one card at a time */}
        <div className="md:hidden relative flex items-center mb-4">
          <button
            onClick={mobilePrev}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1 overflow-visible py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileCurrent}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className="border border-[#1a2744]/10 p-6 rounded-sm shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#1a2744] flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {reviews[mobileCurrent]?.authorName?.[0] || "J"}
                  </div>
                  <div>
                    <StarRating stars={reviews[mobileCurrent]?.stars ?? 5} />
                    <p className="text-xs font-semibold text-[#1a2744] mt-0.5">
                      {reviews[mobileCurrent]?.authorName}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#1a2744]/70 leading-relaxed">
                  {reviews[mobileCurrent]?.body}
                </p>
                {reviews[mobileCurrent]?.totalReviews && (
                  <p className="text-[10px] text-[#1a2744]/40 mt-3">
                    {reviews[mobileCurrent].totalReviews}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={mobileNext}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Mobile dots */}
        <div className="md:hidden flex justify-center gap-1.5 mb-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setMobileCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === mobileCurrent ? "bg-[#1a2744]" : "bg-[#1a2744]/25"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        {/* Desktop review cards carousel */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors disabled:opacity-30"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-3 gap-6"
              >
                {visible.map((review, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5, boxShadow: "0 10px 28px rgba(26,39,68,0.07)" }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className="border border-[#1a2744]/10 p-6 rounded-sm shadow-md"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-[#1a2744] flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {review.authorName?.[0] || "J"}
                      </div>
                      <div>
                        <StarRating stars={review.stars} />
                        <p className="text-xs font-semibold text-[#1a2744] mt-0.5">
                          {review.authorName}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-[#1a2744]/70 leading-relaxed">
                      {review.body}
                    </p>
                    {review.totalReviews && (
                      <p className="text-[10px] text-[#1a2744]/40 mt-3">
                        {review.totalReviews}
                      </p>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
            disabled={page === pages - 1}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors disabled:opacity-30"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3 mt-10">
          <a
            href="#shop"
            className="inline-flex items-center gap-3 bg-[#1a2744] text-white text-sm font-semibold px-8 py-4 hover:bg-[#1a2744]/90 transition-colors group"
          >
            {ctaText || "Customize Your Outfit"}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-3.5 h-3.5 text-[#f0b429] fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-[#1a2744]/50">
              Over 500+ 5 Star Reviews Online
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
