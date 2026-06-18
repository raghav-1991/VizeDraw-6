"use client";

import { motion } from "framer-motion";
import { capabilities } from "@/lib/content";
import { stagger } from "@/lib/motion";
import BentoCard from "./ui/BentoCard";

/**
 * A bento-grid layout (ui-ux-pro-max "Bento Box Grid" style) for the full
 * capability set. The first tile is featured (2-col) with a live mini-sheet glyph.
 */
export default function CapabilityBento() {
  return (
    <motion.div
      variants={stagger(0, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      className="grid auto-rows-fr grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {capabilities.map((c, i) => (
        <BentoCard
          key={c.href}
          href={c.href}
          index={i}
          title={c.title}
          blurb={c.blurb}
          className={i === 0 ? "col-span-2 row-span-2" : ""}
        >
          {i === 0 && <FeaturedGlyph />}
        </BentoCard>
      ))}
    </motion.div>
  );
}

function FeaturedGlyph() {
  return (
    <div className="relative mt-4 overflow-hidden rounded-xl border border-line/70 bg-ink/50 p-3">
      <div className="absolute inset-0 bp-grid-fine opacity-60" />
      <div className="relative grid grid-cols-[40px_1fr] gap-2">
        <div className="flex flex-col gap-1.5">
          {[0, 1, 2].map((n) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + n * 0.08 }}
              className={`aspect-[3/4] rounded border ${
                n === 0 ? "border-blueprint bg-blueprint/10" : "border-line bg-surface-2"
              }`}
            />
          ))}
        </div>
        <div className="relative rounded-lg border border-line/70 bg-surface-2/60 p-3">
          <svg viewBox="0 0 200 120" className="h-full w-full" fill="none">
            <rect x="14" y="14" width="120" height="78" rx="3" className="stroke-blueprint/60" strokeWidth="1.4" />
            <line x1="14" y1="40" x2="134" y2="40" className="stroke-line" strokeWidth="1" />
            <line x1="54" y1="14" x2="54" y2="92" className="stroke-line" strokeWidth="1" />
            <circle cx="150" cy="54" r="5" className="fill-markup/80" />
            <circle cx="150" cy="54" r="5" className="fill-none stroke-markup animate-ping-ring" strokeWidth="1.4" />
            <motion.line
              x1="14" y1="104" x2="134" y2="104"
              className="stroke-cyan/80"
              strokeWidth="1.4"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3 }}
            />
            <text x="60" y="116" className="fill-graphite-2" fontSize="8" fontFamily="monospace">12&#39;-6&#34;</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
