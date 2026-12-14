"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand.config";

export function EditorialAtelier() {
  const [activeId, setActiveId] = useState(BRAND_CONFIG.closeLookItems[0].id);

  const activeItem =
    BRAND_CONFIG.closeLookItems.find((item) => item.id === activeId) ??
    BRAND_CONFIG.closeLookItems[0];

  return (
    <section
      id="de-plus-pres"
      className="bg-[#000000] py-[72px] text-[#f5f5f7] sm:py-[96px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        {/* Left-Aligned Polar White SF Pro Display Heading */}
        <h2 className="sf-display-metric text-[#f5f5f7]">
          Regardez de plus près.
        </h2>

        {/* Apple Close-Look Module: Left Stack of 36px Charcoal Accordion Pills + Oversized 28px Black Crop */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Column: Feature Accordion Rows (#333336 / rgba(66,66,69,0.72), 36px radius, circular + glyph) */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {BRAND_CONFIG.closeLookItems.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-expanded={isSelected}
                  className={`w-full rounded-[36px] px-5 py-4 text-left transition-colors duration-200 ${
                    isSelected
                      ? "bg-[#333336] text-[#f5f5f7]"
                      : "bg-[rgba(66,66,69,0.45)] text-white/80 hover:bg-[#333336]/80 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/35 transition-transform duration-300 ${
                        isSelected
                          ? "rotate-45 border-[#f5f5f7] text-[#f5f5f7]"
                          : "text-white/80"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <span className="sf-body-strong text-[15px] leading-[1.3] sm:text-[17px]">
                      {item.title}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pl-[38px] text-[14px] font-normal leading-[1.48] tracking-[-0.224px] text-[#f5f5f7]/80">
                          {item.summary}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right Column: Oversized 28px-Radius Pure #000000 Product Stage (No Shadow) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[28px] bg-[#111111]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-full w-full bg-[#000000]"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className={
                      activeItem.fitMode === "contain"
                        ? "object-contain object-center p-4"
                        : "object-cover object-center"
                    }
                  />
                </motion.div>
              </AnimatePresence>

              {activeItem.metric && (
                <div className="pointer-events-none absolute bottom-5 left-5 rounded-[36px] bg-[#111111]/85 px-4 py-2 backdrop-blur-md">
                  <span className="sf-display text-[17px] text-[#00d959]">
                    {activeItem.metric}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
