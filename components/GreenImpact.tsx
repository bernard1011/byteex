"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";
import Image from "next/image";

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const num = parseFloat(value.replace(/,/g, "").replace(/[^0-9.]/g, ""));
  const suffix = isNaN(num) ? "" : value.replace(/^[\d,.]+/, "");

  useEffect(() => {
    if (!inView || isNaN(num) || !ref.current) return;
    const el = ref.current;
    // Measure final width first so layout never shifts during count
    el.textContent = num.toLocaleString() + suffix;
    el.style.minWidth = `${el.offsetWidth}px`;
    el.textContent = "0";
    const controls = animate(0, num, {
      duration: 3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = Math.round(v).toLocaleString() + suffix; },
    });
    return () => controls.stop();
  }, [inView, num, suffix]);

  if (isNaN(num)) return <span>{value}</span>;
  return <span ref={ref} className="tabular-nums inline-block">0{suffix}</span>;
}
import Component6 from "@/public/icons/Component 6.svg";
import Component7 from "@/public/icons/Component 7.svg";
import Component8 from "@/public/icons/Component 8.svg";

interface GreenStat {
  value: string;
  label: string;
  unit: string;
}

interface GreenImpactProps {
  stats: GreenStat[];
}

const statIcons = [Component6, Component7, Component8];

export default function GreenImpact({ stats }: GreenImpactProps) {
  return (
    <section className="py-16 md:py-20 bg-[#F0EEEF]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className=" text-2xl md:text-3xl text-[#1a2744] text-center mb-12"
        >
          Our total green impact
        </motion.h2>

        <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#1a2744]/10">
          {stats.map((stat, i) => {
            const icon = statIcons[i % statIcons.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col gap-5 items-center text-center flex-1 py-6 md:py-0 md:px-12"
              >
                
                  <Image src={icon} alt="" width={50} height={50} />
                
                <div className="text-3xl md:text-4xl font-bold text-[#1a2744]">
                  <CountUp value={stat.value} />{" "}
                  <span className="text-xl font-semibold">{stat.unit}</span>
                </div>
                <p className="text-sm text-[#1a2744]/60">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
