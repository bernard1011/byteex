"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Artone from "@/public/artone.svg";
import Arttwo from "@/public/arttwo.svg";
import Artthree from "@/public/artthree.svg";
import Artfour from "@/public/artfour.svg";
import Artfive from "@/public/artfive.svg";

 
const pressLogos = [
  { img: Artone,   alt: "artone"   },
  { img: Arttwo,   alt: "arttwo"   },
  { img: Artthree, alt: "artthree" },
  { img: Artfour,  alt: "artfour"  },
  { img: Artfive,  alt: "artfive"  },
];
 
const logoWidth  = 120;
const logoHeight = 32;
const LOGOS_PER_SLIDE = 3;
 
// Split logos into pages of 3
const slides = pressLogos.reduce<(typeof pressLogos)[]>((acc, _, i) => {
  if (i % LOGOS_PER_SLIDE === 0) acc.push(pressLogos.slice(i, i + LOGOS_PER_SLIDE));
  return acc;
}, []);
 
const totalSlides = slides.length; // e.g. 2 slides for 5 logos
 
export default function PressBar() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
 
  const goTo = (index: number) => {
    setCurrent((index + totalSlides) % totalSlides);
  };
 
  // Auto-advance every 3s
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 3000);
  };
 
  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);
 
  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
 
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goTo(current + (diff > 0 ? 1 : -1));
      startTimer(); // reset auto-timer on manual swipe
    }
    touchStartX.current = null;
  };
 
  return (
    <section className="bg-linear-to-b from-[#f5e8dc] border-t border-[#1a2744]/10 pt-36 md:pt-28 lg:pt-28 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
 
        <p className="text-lg font-semibold text-center tracking-[0.2em] text-[#1a2744]/40 mb-8">
          as seen in
        </p>
 
        {/* ── Desktop: all logos in one row ── */}
        <div className="hidden md:flex items-center justify-center gap-10 lg:gap-16">
          {pressLogos.map((icon, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center opacity-30 hover:opacity-60 transition-opacity cursor-default"
            >
              <Image
                src={icon.img}
                alt={icon.alt}
                width={logoWidth}
                height={logoHeight}
                className="h-10 w-auto"
              />
            </motion.div>
          ))}
        </div>
 
        {/* ── Mobile: carousel with 3 logos per slide ── */}
        <div className="md:hidden">
          <div
            className="relative overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-center justify-center gap-6 px-2"
            >
              {slides[current].map((icon, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center opacity-100"
                  style={{ width: `${100 / LOGOS_PER_SLIDE}%` }}
                >
                  <Image
                    src={icon.img}
                    alt={icon.alt}
                    width={logoWidth}
                    height={logoHeight}
                    className="h-8 w-auto max-w-full"
                  />
                </div>
              ))}
            </motion.div>
          </div>
 
          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { goTo(i); startTimer(); }}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  i === current
                    ? "bg-[#1a2744]"
                    : "bg-[#1a2744]/30"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
 
      </div>
    </section>
  );
}
 
