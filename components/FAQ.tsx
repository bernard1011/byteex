"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQItem[];
  ctaText?: string;
}

export default function FAQ({ faqs, ctaText }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center md:items-start">
          {/* FAQ list */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className=" text-3xl md:text-4xl text-[#1a2744] mb-10 text-center md:text-left md:first-letter:uppercase"
            >
              frequently asked questions.
            </motion.h2>

            <div className="divide-y divide-[#1a2744]/10">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex justify-between items-center py-5 text-left group"
                  >
                    <span
                      className={`text-sm font-medium transition-colors ${
                        open === i
                          ? "text-[#1a2744]"
                          : "text-[#1a2744]/70 group-hover:text-[#1a2744]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 ml-4 text-[#1a2744]/50">
                      {open === i ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-[#1a2744]/60 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Image collage — diagonal X layout */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden md:block relative h-155 overflow-hidden"
          >
            {/* Rectangle — top-left (opposite diagonal) */}
            <div className="absolute top-0 left-15 w-[36%] h-[45%] overflow-hidden z-0">
              <Image src="/rectangle.png" alt="" fill className="object-cover" sizes="18vw" />
            </div>

            {/* Rectangle — bottom-right (opposite diagonal) */}
            <div className="absolute top-[52%] right-0 w-[36%] h-[45%] overflow-hidden z-0">
              <Image src="/rectangle.png" alt="" fill className="object-cover" sizes="18vw" />
            </div>

            {/* Bottom-left image (photo diagonal) */}
            <div className="absolute top-[48%] left-0 w-[38%] h-[50%] overflow-hidden z-5 ">
              <Image
                src="/Group 4442.png"
                alt="BYTEEX comfort"
                fill
                className="object-contain object-bottom-left"
                sizes="15vw"
              />
            </div>

            {/* Top-right image (photo diagonal) */}
            <div className="absolute top-0 right-[10%] w-[30%] h-[40%] overflow-hidden z-5 ">
              <Image
                src="/Group 4441.png"
                alt="BYTEEX outfit"
                fill
                className="object-contain object-top"
                sizes="15vw"
              />
            </div>

            {/* Main center image */}
            <div className="absolute top-[12%] left-[22%] w-[56%] h-[76%] overflow-hidden z-10 ">
              <Image
                src="/mock.png"
                alt="BYTEEX style"
                fill
                className="object-cover object-top"
                sizes="28vw"
              />
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center md:items-start gap-3 mt-12">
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
