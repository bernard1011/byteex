"use client";
import Image from "next/image";
import { useState } from "react";
import LogoFile from "@/public/logo.svg";

const navLinks = ["Shop", "About", "Sustainability", "Reviews"];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="/" className="flex-shrink-0">
          <Image
            src={LogoFile}
            alt="Byteex Logo"
            width={120}
            height={40}
            priority
          />
        </a>

       

  
</div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#1a2744]/10 px-4 pb-6 pt-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="block text-base text-[#1a2744] font-medium py-2 border-b border-[#1a2744]/10"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
