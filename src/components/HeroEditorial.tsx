"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { RotateCw } from "lucide-react";
import {
  BRAND_CONFIG,
  type JacketFace,
  type JacketSize,
} from "@/config/brand.config";

interface HeroEditorialProps {
  selectedFace: JacketFace;
  selectedSize: JacketSize;
  onSelectFace: (face: JacketFace) => void;
  onFlip: () => void;
  onSelectSize: (size: JacketSize) => void;
  onOpenDrawer: () => void;
}

export function HeroEditorial({
  selectedFace,
  selectedSize,
  onSelectFace,
  onFlip,
  onSelectSize,
  onOpenDrawer,
}: HeroEditorialProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeFace = BRAND_CONFIG.faces[selectedFace];
  const isOrange = selectedFace === "orange";

  return (
    <section
      id="apercu"
      className="bg-[#000000] pb-[72px] pt-[48px] text-[#f5f5f7] sm:pt-[64px]"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center px-4 text-center sm:px-6">
        {/* Availability Badge (Ember Black #311400 + Launch Orange #ff791b, 5px radius) */}
        <span className="inline-block rounded-[5px] bg-[#311400] px-2.5 py-1 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] text-[#ff791b]">
          {BRAND_CONFIG.availabilityBadge}
        </span>

        {/* Small Centered Product Lockup (19px / 600 / +0.228px) */}
        <p className="sf-display mt-3 text-[19px] leading-[1.21] tracking-[0.228px] text-[#f5f5f7]">
          {BRAND_CONFIG.brandName} · {BRAND_CONFIG.product.name}
        </p>

        {/* Enormous Centered Uppercase SF Pro Display 64px/68px -0.576px Headline */}
        <h1 className="sf-hero-display mt-2 max-w-[900px] uppercase text-[#f5f5f7]">
          {activeFace.headline}
        </h1>

        {/* Pure #000000 Isolated Hardware/Garment 3D Flip Stage (Zero Gradients, Zero Shadow) */}
        <div
          onClick={onFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onFlip();
            }
          }}
          aria-label="Cliquer pour retourner la veste entre Vert Émeraude et Orange Ivoire"
          className="flip-stage relative mt-4 aspect-[16/9] w-full max-w-[960px] cursor-pointer bg-[#000000] focus:outline-none"
        >
          <motion.div
            className="flip-card-inner relative h-full w-full"
            animate={{ rotateY: isOrange ? 180 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    type: "spring",
                    stiffness: 130,
                    damping: 20,
                    mass: 0.9,
                  }
            }
          >
            {/* Front: Isolated Emerald on Pure #000000 */}
            <div className="flip-face absolute inset-0 bg-[#000000]">
              <Image
                src={BRAND_CONFIG.faces.vert.heroBlackImage}
                alt="Veste réversible Côte d'Ivoire face Vert Émeraude isolée sur fond noir"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain object-center"
              />
            </div>

            {/* Back: Isolated Orange on Pure #000000 */}
            <div className="flip-face flip-face-back absolute inset-0 bg-[#000000]">
              <Image
                src={BRAND_CONFIG.faces.orange.heroBlackImage}
                alt="Veste réversible Côte d'Ivoire face Orange Ivoire isolée sur fond noir"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain object-center"
              />
            </div>
          </motion.div>
        </div>

        {/* Apple Dark Selector Chips (rgba(66,66,69,0.72), 36px radius, no border) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSelectFace("vert")}
            className={`inline-flex items-center gap-2 rounded-[36px] px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] transition ${
              selectedFace === "vert"
                ? "bg-[#f5f5f7] text-[#1d1d1f]"
                : "bg-[rgba(66,66,69,0.72)] text-white/80 hover:bg-[#333336] hover:text-white"
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#076357]" />
            <span>Face A · Vert Émeraude</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectFace("orange")}
            className={`inline-flex items-center gap-2 rounded-[36px] px-4 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] transition ${
              selectedFace === "orange"
                ? "bg-[#f5f5f7] text-[#1d1d1f]"
                : "bg-[rgba(66,66,69,0.72)] text-white/80 hover:bg-[#333336] hover:text-white"
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#F26419]" />
            <span>Face B · Orange Ivoire</span>
          </button>

          <button
            type="button"
            onClick={onFlip}
            className="inline-flex items-center gap-1.5 rounded-[36px] bg-[rgba(66,66,69,0.72)] px-4 py-2 text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white/85 transition hover:bg-[#333336] hover:text-white"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Retourner la veste</span>
          </button>
        </div>

        {/* Compact Size Pill Selector */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
          {BRAND_CONFIG.product.sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                aria-pressed={active}
                className={`h-8 min-w-[40px] rounded-[980px] px-3 text-[12px] font-semibold leading-none tracking-[-0.12px] transition ${
                  active
                    ? "bg-[#f5f5f7] text-[#1d1d1f]"
                    : "bg-[#1c1c1e] text-[#86868b] hover:bg-[#333336] hover:text-[#f5f5f7]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Centered Apple Hero Purchase Stack */}
        <div className="mt-7 flex flex-col items-center">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="rounded-[980px] bg-[#0071e3] px-6 py-2.5 text-[14px] font-normal leading-[18px] tracking-[-0.224px] text-white transition hover:bg-[#0077ed]"
          >
            Réserver · {BRAND_CONFIG.product.priceFormatted}
          </button>

          <p className="mt-4 text-[14px] font-semibold leading-[18px] tracking-[-0.224px] text-[#f5f5f7]">
            {BRAND_CONFIG.product.financeLine}
          </p>
          <p className="mt-1 text-[14px] font-normal leading-[18px] tracking-[-0.224px] text-[#86868b]">
            Taille sélectionnée : {selectedSize} · Livraison et remise disponibles au {BRAND_CONFIG.countryLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
