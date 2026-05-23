
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Group4529 from "@/public/Group 4529.png";
import Group4440 from "@/public/Group 4440.png";
import Rectangle799 from "@/public/Rectangle 799.png";
 
interface BrandStoryProps {
  founderName?: string;
  founderStory?: string;
  ctaText?: string;
}
 
export default function BrandStory({
  founderName,
  founderStory,
  ctaText,
}: BrandStoryProps) {
  const name = founderName || "[Insert Name]";
  const story =
    founderStory ||
    `Hi! My name's ${name}, and I founded [Insert] in ____.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien facilisis tincidunt pellentesque. In eget ipsum et felis finibus consequat.\n\nFusce non nibh luctus, dignissim risus quis, bibendum dolor. Donec placerat volutpat ligula, ac consectetur felis varius non. Aliquam a nunc rutrum, porttitor dolor eu, pellentesque est. Vivamus id arcu congue, faucibus libero nec, placerat ligula.\n\nOrci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Sed eu nisl a metus ultrices sodales.\n\nFusce non ante velit. Sed auctor odio eu semper molestie. Nam mattis, sapien eget lobortis fringilla, eros ipsum tristique tellus, ac convallis urna massa at nibh.\n\nDuis non fermentum augue. Vivamus laoreet aliquam risus, sed euismod leo aliquam ut. Vivamus in felis eu lacus feugiat aliquam nec in sapien.\n\nCras mattis varius mollis.`;
 
  return (
    <section className="py-16 md:py-24 bg-[#F0EEEF]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
 
          {/* ── Images collage ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full aspect-4/5 order-2 md:order-1"
          >
            {/* Background accent */}
            <div className="absolute top-[10%] left-[5%] right-0 bottom-0 bg-[#f5f0ea] -z-10" />
 
            {/* Large center image */}
            <div className="absolute top-0 bottom-0 left-[15%] right-[15%] overflow-hidden rounded-sm z-10">
              <Image
                src={Group4440}
                alt="Founder"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 70vw, 35vw"
              />
            </div>

            {/* Small top-left image */}
            <div className="absolute top-[2%] left-0 w-[28%] h-[45%] overflow-hidden z-20">
              <Image
                src={Rectangle799}
                alt="Loungewear detail"
                fill
                className="object-contain object-top-left"
                sizes="(max-width: 768px) 35vw, 18vw"
              />
            </div>

            {/* Small bottom-right image */}
            <div className="absolute bottom-[2%] right-0 w-[28%] h-[34%] overflow-hidden z-20">
              <Image
                src={Group4529}
                alt="Loungewear lifestyle"
                fill
                className="object-contain object-bottom-right"
                sizes="(max-width: 768px) 35vw, 18vw"
              />
            </div>
          </motion.div>
 
          {/* ── Text ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-3xl md:text-4xl text-center md:text-left text-[#1a2744] mb-6">
              Be your best self.
            </h2>
            <div className="space-y-4">
              {story.split("\n\n").map((para, i) => (
                <p key={i} className="text-sm text-[#1a2744]/70 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <a
              href="#shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#1a2744] text-white text-sm font-semibold px-8 py-4 hover:bg-[#1a2744]/90 transition-colors group"
            >
              {ctaText || "Customize Your Outfit"}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
 
        </div>
      </div>
    </section>
  );
}
