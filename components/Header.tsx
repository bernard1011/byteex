"use client";
import Image from "next/image";
import LogoFile from "@/public/logo.svg";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white" style={{ height: "80px" }}>
      <div
        className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-center md:justify-start"
        style={{ height: "80px" }}
      >
        <a href="/" className="shrink-0 flex items-center">
          <Image
            src={LogoFile}
            alt="Byteex Logo"
            width={200}
            height={60}
            className="w-44 md:w-52"
            priority
          />
        </a>
      </div>
    </header>
  );
}