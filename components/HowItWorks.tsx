"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: "/icons/eco-store.svg",
    title: "You save.",
    description: "Browse our comfort sets and save 15% when you bundle.",
    bg: "bg-[#ebebeb]",
  },
  {
    icon: "/icons/truck.svg",
    title: "We ship.",
    description: "We ship your items within 1–2 days of receiving your order.",
    bg: "bg-[#f5f0ea]",
  },
  {
    icon: "/icons/day-night.svg",
    title: "You enjoy!",
    description: "Wear herness around the house, out on the town, or in bed.",
    bg: "bg-[#ebebeb]",
  },
];

interface HowItWorksProps {
  ctaText?: string;
  reviewText?: string;
}

export default function HowItWorks({ ctaText, reviewText }: HowItWorksProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + steps.length) % steps.length);
  const next = () => setCurrent((c) => (c + 1) % steps.length);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className=" text-3xl md:text-4xl text-[#1a2744] text-center mb-12"
        >
          Comfort made easy
        </motion.h2>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(26,39,68,0.08)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`${step.bg} h-80.25 flex flex-col items-center justify-center text-center rounded-lg border border-[#1a2744]/10 cursor-default`}
            >
              <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Image src={step.icon} alt={step.title} width={44} height={44} />
              </div>
              <h3 className="font-semibold text-[#1a2744] mb-2 text-base">
                {step.title}
              </h3>
              <p className="text-sm text-[#1a2744]/60 leading-relaxed max-w-55">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden relative flex items-center mb-10">
          <button
            onClick={prev}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className={`${steps[current].bg} w-72 h-72 mx-auto flex flex-col items-center justify-center text-center rounded-lg border border-[#1a2744]/10`}
              >
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <Image
                    src={steps[current].icon}
                    alt={steps[current].title}
                    width={44}
                    height={44}
                  />
                </div>
                <h3 className="font-semibold text-[#1a2744] mb-2 text-base">
                  {steps[current].title}
                </h3>
                <p className="text-sm text-[#1a2744]/60 leading-relaxed max-w-50">
                  {steps[current].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={next}
            className="shrink-0 p-2 text-[#1a2744]/50 hover:text-[#1a2744] transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-[-20px] left-0 right-0 flex justify-center gap-1.5">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === current ? "bg-[#1a2744]" : "bg-[#1a2744]/25"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 mt-6 md:mt-0">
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
              {reviewText || "Over 500+ 5 Star Reviews Online"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
