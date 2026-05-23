"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Truck, ShieldCheck, Leaf } from "lucide-react";
import Group4447 from "@/public/Group 4447.png";
import Group4536 from "@/public/Group 4536.png";
import Group4537 from "@/public/Group 4537.png";
import Rectangle from "@/public/rectangle.png";

interface FinalCTAProps {
  ctaText?: string;
}

function AmexIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#2557D6" />
      <text x="19" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="Arial">AMEX</text>
    </svg>
  );
}

function ApplePayIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#000" />
      <text x="19" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="500" fontFamily="Arial">Apple Pay</text>
    </svg>
  );
}

function DinersIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <circle cx="15" cy="12" r="7" fill="#C0392B" />
      <circle cx="23" cy="12" r="7" fill="#E67E22" />
    </svg>
  );
}

function DiscoverIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <circle cx="26" cy="12" r="9" fill="#FF6B00" />
      <text x="6" y="16" fill="#231F20" fontSize="6" fontWeight="bold" fontFamily="Arial">DISC</text>
    </svg>
  );
}

function GooglePayIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <text x="5" y="16" fill="#4285F4" fontSize="8" fontWeight="bold" fontFamily="Arial">G</text>
      <text x="13" y="16" fill="#34A853" fontSize="8" fontWeight="bold" fontFamily="Arial">P</text>
      <text x="19" y="16" fill="#EA4335" fontSize="8" fontWeight="bold" fontFamily="Arial">a</text>
      <text x="24" y="16" fill="#FBBC05" fontSize="8" fontWeight="bold" fontFamily="Arial">y</text>
    </svg>
  );
}

function MastercardIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <circle cx="15" cy="12" r="7" fill="#EB001B" />
      <circle cx="23" cy="12" r="7" fill="#F79E1B" />
      <path d="M19 6.8a7 7 0 0 1 0 10.4A7 7 0 0 1 19 6.8z" fill="#FF5F00" />
    </svg>
  );
}

function PayPalIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <text x="5" y="16" fill="#003087" fontSize="9" fontWeight="bold" fontFamily="Arial">Pay</text>
      <text x="20" y="16" fill="#009CDE" fontSize="9" fontWeight="bold" fontFamily="Arial">Pal</text>
    </svg>
  );
}

function ShopPayIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#5A31F4" />
      <text x="19" y="16" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="Arial">Shop Pay</text>
    </svg>
  );
}

function VisaIcon() {
  return (
    <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e0dbd5" strokeWidth="1" />
      <text x="19" y="16" textAnchor="middle" fill="#1A1F71" fontSize="10" fontWeight="bold" fontFamily="Arial" letterSpacing="1">VISA</text>
    </svg>
  );
}

const trustBadges = [
  { icon: Truck, label: "FREE Shipping on Orders over $200" },
  { icon: ShieldCheck, label: "Over 500+ 5 Star Reviews Online" },
  { icon: Leaf, label: "Made ethically and responsibly." },
];

export default function FinalCTA({ ctaText }: FinalCTAProps) {
  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-[#f7e9d8] to-transparent pointer-events-none z-0" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl text-[#1a2744] mb-3">
            Find something you love.
          </h2>
          <p className="text-sm text-[#1a2744]/60 max-w-md mx-auto">
            Browse our collection and find your perfect comfort staple.
          </p>
        </motion.div>

        {/* Collage */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
          className="flex items-center justify-center mx-auto mb-10"
          style={{ height: "clamp(260px, 32vw, 440px)" }}
        >
          {[
            { src: Rectangle, alt: "", w: "clamp(28px, 4vw, 56px)", h: "55%", mr: "-1px", sizes: "56px", cover: true },
            { src: Group4537, alt: "BYTEEX loungewear", w: "clamp(95px, 15vw, 200px)", h: "75%", mr: "3px", sizes: "15vw", cover: true },
            { src: Group4447, alt: "BYTEEX style", w: "clamp(115px, 17vw, 230px)", h: "100%", mr: "3px", sizes: "17vw", cover: true },
            { src: Group4536, alt: "BYTEEX comfort", w: "clamp(95px, 15vw, 200px)", h: "75%", mr: "-1px", sizes: "15vw", cover: true },
            { src: Rectangle, alt: "", w: "clamp(28px, 4vw, 56px)", h: "55%", mr: "0px", sizes: "56px", cover: true },
          ].map((img, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } }}
              className="relative overflow-hidden rounded-sm shrink-0"
              style={{ width: img.w, height: img.h, marginRight: img.mr }}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover object-center" sizes={img.sizes} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA button */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="#shop"
            className="inline-flex items-center gap-3 bg-[#1a2744] text-white text-sm font-semibold px-10 py-4 hover:bg-[#1a2744]/90 transition-colors group"
          >
            {ctaText || "Customize Your Outfit"}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Mobile: stars + review count only */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3.5 h-3.5 text-[#f0b429] fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-[#1a2744]/50">Over 500+ 5 Star Reviews Online</span>
          </div>

          {/* Desktop: ships badge + payment icons */}
          <div className="hidden md:flex items-center gap-3 flex-wrap justify-center">
            <div className="flex items-center gap-1.5">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="9" stroke="#22C55E" strokeWidth="1.5" />
                <path d="M10 5.5V10l3 2" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-medium text-[#22C55E]">Ships in 1-2 Days</span>
            </div>

            <div className="w-px h-4 bg-[#1a2744]/15" />

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <AmexIcon />
              <ApplePayIcon />
              <DinersIcon />
              <DiscoverIcon />
              <GooglePayIcon />
              <MastercardIcon />
              <PayPalIcon />
              <ShopPayIcon />
              <VisaIcon />
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="hidden md:flex mt-10 flex-row items-center justify-center">
          {trustBadges.map(({ icon: Icon, label }, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 px-5 py-1.5 ${i < trustBadges.length - 1 ? "md:border-r border-[#1a2744]/10" : ""}`}
            >
              <div className="w-12 h-12 rounded-full bg-[#1a2744]/8 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-[#5c5650]" strokeWidth={1.5} />
              </div>
              <span className="text-sm text-[#3a3530] font-medium leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
