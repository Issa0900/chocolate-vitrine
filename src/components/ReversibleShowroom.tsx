"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { BRAND_CONFIG, type JacketFace } from "@/config/brand.config";

interface ReversibleShowroomProps {
  selectedFace: JacketFace;
  onSelectFace: (face: JacketFace) => void;
  onOpenDrawer: () => void;
}

export function ReversibleShowroom({
  selectedFace,
  onSelectFace,
  onOpenDrawer,
}: ReversibleShowroomProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const [isAutoSweeping, setIsAutoSweeping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.round(Math.max(4, Math.min(96, raw))));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const runDemoSweep = () => {
    if (isAutoSweeping) return;
    setIsAutoSweeping(true);
    [10, 90, 50].forEach((target, idx) => {
      setTimeout(() => {
        setSplitPercent(target);
        if (idx === 2) setIsAutoSweeping(false);
      }, idx * 650);
    });
  };

  const activeFace = BRAND_CONFIG.faces[selectedFace];

  return (
    <section
      id="temps-forts"
      className="bg-[#111111] py-[72px] text-[#f5f5f7] sm:py-[90px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        {/* Left-Aligned Oversized SF Pro Display Section Heading */}
        <h2 className="sf-display-metric text-[#f5f5f7]">
          Les temps forts.
        </h2>

        {/* TILE 1 · 28px Black Product Media Tile (No Shadow) · Interactive 2-in-1 Split Comparator */}
        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#000000] lg:grid-cols-12">
          {/* Left Copy & Battery Green Performance Signal */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#86868b]">
                Architecture réversible intégrale
              </p>

              {/* Battery Green #00d959 Reserved Strictly for Endurance/2-in-1 Metric Signal */}
              <div className="mt-4">
                <p className="sf-display-metric text-[#00d959]">2×</p>
                <p className="sf-metric-heading mt-1 text-[#f5f5f7]">
                  Deux extérieurs complets. Zéro compromis.
                </p>
              </div>

              <p className="sf-body mt-4 text-[#86868b]">
                Faites glisser le curseur pour comparer la face Vert Émeraude et
                la face Orange Ivoire sur le même buste. Une seule fermeture
                éclair centrale, un seul achat à{" "}
                <span className="font-semibold text-[#f5f5f7]">
                  {BRAND_CONFIG.product.priceFormatted}
                </span>
                .
              </p>
            </div>

            {/* Apple Dark Selector Chips (36px radius, rgba(66,66,69,0.72), no border) */}
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSplitPercent(96);
                    onSelectFace("vert");
                  }}
                  className="rounded-[36px] bg-[rgba(66,66,69,0.72)] px-3.5 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] text-white/85 transition hover:bg-[#333336] hover:text-white"
                >
                  100 % Vert
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className="rounded-[36px] bg-[rgba(66,66,69,0.72)] px-3.5 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] text-white/85 transition hover:bg-[#333336] hover:text-white"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSplitPercent(4);
                    onSelectFace("orange");
                  }}
                  className="rounded-[36px] bg-[rgba(66,66,69,0.72)] px-3.5 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] text-white/85 transition hover:bg-[#333336] hover:text-white"
                >
                  100 % Orange
                </button>
                <button
                  type="button"
                  onClick={runDemoSweep}
                  disabled={isAutoSweeping}
                  className="rounded-[36px] bg-[#333336] px-3.5 py-2 text-[12px] font-semibold leading-[16px] tracking-[-0.12px] text-[#f5f5f7] transition hover:bg-[#48484a] disabled:opacity-50"
                >
                  {isAutoSweeping ? "Animation..." : "Démo auto"}
                </button>
              </div>

              <div>
                <label htmlFor="apple-split-slider" className="sr-only">
                  Pourcentage entre Face Vert Émeraude et Face Orange Ivoire
                </label>
                <input
                  id="apple-split-slider"
                  type="range"
                  min={4}
                  max={96}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="h-1 w-full cursor-pointer accent-[#0071e3]"
                />
              </div>
            </div>
          </div>

          {/* Right: Pixel-Aligned Tailor Bust Comparator */}
          <div className="p-3.5 sm:p-4 lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/5] max-h-[600px] w-full cursor-ew-resize select-none overflow-hidden rounded-[20px] bg-[#000000] touch-none"
            >
              {/* Underlying: Face Orange Ivoire */}
              <Image
                src={BRAND_CONFIG.faces.orange.studioImage}
                alt="Face Orange Ivoire sur buste tailleur"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="pointer-events-none object-cover object-top"
              />

              {/* Clipped Overlay: Pixel-Aligned Face Vert Émeraude */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden transition-[clip-path] duration-75"
                style={{
                  clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                }}
              >
                <Image
                  src={BRAND_CONFIG.faces.vert.studioImage}
                  alt="Face Vert Émeraude sur buste tailleur aligné"
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover object-top"
                />
              </div>

              {/* Clean Polar White Precision Divider Line & Circular Pill Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#f5f5f7] transition-[left] duration-75"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#111111]/90 text-[#f5f5f7] backdrop-blur-md">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Floating Translucent Corner Chips */}
              <span className="pointer-events-none absolute left-3 top-3 rounded-[36px] bg-[#111111]/75 px-3 py-1 text-[11px] font-semibold text-[#f5f5f7] backdrop-blur-md">
                Vert Émeraude
              </span>
              <span className="pointer-events-none absolute right-3 top-3 rounded-[36px] bg-[#111111]/75 px-3 py-1 text-[11px] font-semibold text-[#f5f5f7] backdrop-blur-md">
                Orange Ivoire
              </span>
            </div>
          </div>
        </div>

        {/* TILE 2 · 28px Full-Width Cinematic Editorial Highlight Tile (No Shadow) */}
        <div className="relative mt-6 overflow-hidden rounded-[28px] bg-[#000000]">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/8.5]">
            <Image
              src={activeFace.campaignImage}
              alt={`Campagne CHOCOLATÉ · ${activeFace.label}`}
              fill
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="object-cover object-[65%_22%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000]/88 via-[#000000]/45 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
              <div className="max-w-md">
                <p className="sf-display text-[14px] font-semibold text-[#00d959]">
                  100 % réversible · 1 seule pièce
                </p>
                <h3 className="sf-metric-heading mt-2 text-[#f5f5f7]">
                  « {BRAND_CONFIG.tagline}. »
                </h3>
                <p className="sf-body mt-3 text-[#f5f5f7]/85">
                  Écusson Éléphant et inscription CÔTE D&apos;IVOIRE présents au
                  dos sur chaque côté. Passez du calme du Vert Émeraude à
                  l&apos;éclat de l&apos;Orange Ivoire sans changer de veste.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="rounded-[980px] bg-[#0071e3] px-5 py-2 text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white transition hover:bg-[#0077ed]"
                >
                  Réserver · {BRAND_CONFIG.product.priceFormatted}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectFace(selectedFace === "vert" ? "orange" : "vert")
                  }
                  className="rounded-[36px] bg-[rgba(66,66,69,0.72)] px-4 py-2 text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white/90 backdrop-blur-md transition hover:bg-[#333336]"
                >
                  Basculer l&apos;aperçu ({selectedFace === "vert" ? "Orange" : "Vert"})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
