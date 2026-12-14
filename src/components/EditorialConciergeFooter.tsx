"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  BRAND_CONFIG,
  type JacketFace,
  type JacketSize,
} from "@/config/brand.config";

interface EditorialConciergeFooterProps {
  selectedFace: JacketFace;
  selectedSize: JacketSize;
  onSelectFace: (face: JacketFace) => void;
  onSelectSize: (size: JacketSize) => void;
  onOpenDrawer: () => void;
}

type FitPreference = "ajustee" | "standard" | "ample";

function computeSize(
  heightCm: number,
  weightKg: number,
  fit: FitPreference
): JacketSize {
  let score = 0;
  if (weightKg < 63 && heightCm < 172) score = 0;
  else if (weightKg < 74 && heightCm < 180) score = 1;
  else if (weightKg < 86 && heightCm < 188) score = 2;
  else if (weightKg < 98) score = 3;
  else score = 4;

  if (fit === "ample" && score < 4) score += 1;
  if (fit === "ajustee" && score > 0) score -= 1;

  const sizes: JacketSize[] = ["S", "M", "L", "XL", "XXL"];
  return sizes[score];
}

export function EditorialConciergeFooter({
  selectedFace,
  selectedSize,
  onSelectFace,
  onSelectSize,
  onOpenDrawer,
}: EditorialConciergeFooterProps) {
  const [heightCm, setHeightCm] = useState(179);
  const [weightKg, setWeightKg] = useState(76);
  const [fitPref, setFitPref] = useState<FitPreference>("standard");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const recommended = useMemo(
    () => computeSize(heightCm, weightKg, fitPref),
    [heightCm, weightKg, fitPref]
  );

  const activeFace = BRAND_CONFIG.faces[selectedFace];

  return (
    <>
      {/* LATE-PAGE APPLE CONTRAST BREAK · Polar White #f5f5f7 Band with White #ffffff 28px Tiles (No Shadow) */}
      <section
        id="tailles"
        className="bg-[#f5f5f7] py-[72px] text-[#1d1d1f] sm:py-[96px]"
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <h2 className="sf-display-metric text-[#1d1d1f]">
            Faite pour vous suivre.
          </h2>
          <p className="sf-body mt-3 max-w-2xl text-[#6e6e73]">
            Une seule veste réversible à {BRAND_CONFIG.product.priceFormatted},
            livrée avec ses deux visages complets. Identifiez votre coupe idéale
            en quelques secondes.
          </p>

          {/* TILE 1 · White Information Tile (#ffffff, 28px radius, no shadow) · Interactive Size Concierge */}
          <div className="mt-8 grid grid-cols-1 gap-8 rounded-[28px] bg-[#ffffff] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[-0.12px] text-[#b64400]">
                Guide des tailles
              </p>
              <h3 className="sf-section-heading mt-1 text-[#1d1d1f]">
                Trouvez votre coupe exacte.
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-[14px] font-semibold text-[#1d1d1f]">
                    <label htmlFor="apple-height">Stature</label>
                    <span>{heightCm} cm</span>
                  </div>
                  <input
                    id="apple-height"
                    type="range"
                    min={155}
                    max={202}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="mt-2 h-1 w-full cursor-pointer accent-[#0071e3]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[14px] font-semibold text-[#1d1d1f]">
                    <label htmlFor="apple-weight">Poids</label>
                    <span>{weightKg} kg</span>
                  </div>
                  <input
                    id="apple-weight"
                    type="range"
                    min={50}
                    max={118}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-2 h-1 w-full cursor-pointer accent-[#0071e3]"
                  />
                </div>

                {/* Apple Light Selector Chips (28px radius, transparent fill, Graphite #1d1d1f border & text) */}
                <div>
                  <span className="text-[14px] font-semibold text-[#1d1d1f]">
                    Coupe souhaitée
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {(
                      [
                        { id: "ajustee", label: "Ajustée" },
                        { id: "standard", label: "Standard" },
                        { id: "ample", label: "Ample" },
                      ] as const
                    ).map((opt) => {
                      const active = fitPref === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFitPref(opt.id)}
                          className={`rounded-[28px] border border-[#1d1d1f] px-4 py-1.5 text-[14px] font-normal transition ${
                            active
                              ? "bg-[#1d1d1f] text-[#ffffff]"
                              : "bg-transparent text-[#1d1d1f] hover:bg-[#1d1d1f]/6"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Recommended Size Display Metric */}
            <div className="flex flex-col items-start justify-between rounded-[20px] bg-[#f5f5f7] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-[12px] font-semibold text-[#86868b]">
                  Taille recommandée
                </p>
                <p className="sf-hero-display mt-1 text-[#1d1d1f]">
                  {recommended}
                </p>
                <p className="mt-2 text-[14px] leading-[1.4] text-[#6e6e73]">
                  Coupe {fitPref} pour {heightCm} cm et {weightKg} kg. Stock
                  confirmé en direct avant tout règlement.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectSize(recommended);
                  onOpenDrawer();
                }}
                className="mt-6 rounded-[980px] bg-[#0071e3] px-5 py-2.5 text-[14px] font-normal leading-[18px] tracking-[-0.224px] text-white transition hover:bg-[#0077ed]"
              >
                Réserver en taille {recommended} · {BRAND_CONFIG.product.priceFormatted}
              </button>
            </div>
          </div>

          {/* TILE 2 · White Information Tile (#ffffff, 28px radius, no shadow) · 1 Single Reversible Product Summary */}
          <div className="mt-6 rounded-[28px] bg-[#ffffff] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold text-[#86868b]">
                  Produit unique · 2-en-1
                </p>
                <h3 className="sf-section-heading mt-1 text-[#1d1d1f]">
                  Les deux faces sont incluses dans la même veste.
                </h3>
              </div>
              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-normal text-[#0066cc] transition hover:underline"
              >
                Découvrir sur TikTok CHOCOLATÉ ›
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {(["vert", "orange"] as JacketFace[]).map((faceKey) => {
                const face = BRAND_CONFIG.faces[faceKey];
                return (
                  <div
                    key={face.id}
                    className="grid grid-cols-1 items-center gap-5 rounded-[20px] bg-[#f5f5f7] p-4 sm:grid-cols-12"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[#111111] sm:col-span-5">
                      <Image
                        src={face.studioImage}
                        alt={face.label}
                        fill
                        sizes="(max-width: 768px) 100vw, 220px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <span className="inline-block rounded-[5px] bg-[#1d1d1f] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#f5f5f7]">
                        Inclus · {face.shortLabel}
                      </span>
                      <h4 className="sf-body-strong mt-2 text-[#1d1d1f]">
                        {face.moodTitle}
                      </h4>
                      <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6e6e73]">
                        {face.moodSummary}
                      </p>
                      <a
                        href="#apercu"
                        onClick={() => onSelectFace(face.id)}
                        className="mt-3 inline-block text-[14px] font-normal text-[#0066cc] transition hover:underline"
                      >
                        Afficher dans le studio ›
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Single Unified Purchase Bar for the ONE Reversible Jacket */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#d2d2d7] pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="sf-body-strong text-[#1d1d1f]">
                  {BRAND_CONFIG.product.name} · {BRAND_CONFIG.product.priceFormatted}
                </p>
                <p className="text-[14px] text-[#6e6e73]">
                  Une seule commande comprend automatiquement la face Vert Émeraude et la face Orange Ivoire.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenDrawer}
                className="shrink-0 rounded-[980px] bg-[#0071e3] px-5 py-2.5 text-[14px] font-normal leading-[18px] tracking-[-0.224px] text-white transition hover:bg-[#0077ed]"
              >
                Réserver la veste unique · {BRAND_CONFIG.product.priceFormatted}
              </button>
            </div>
          </div>

          {/* TILE 3 · White Information Tile (#ffffff, 28px radius, no shadow) · FAQ */}
          <div id="faq" className="mt-6 rounded-[28px] bg-[#ffffff] p-6 sm:p-10">
            <h3 className="sf-section-heading text-[#1d1d1f]">
              Questions fréquentes.
            </h3>

            <div className="mt-5 divide-y divide-[#d2d2d7] border-t border-[#d2d2d7]">
              {BRAND_CONFIG.faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="sf-body-strong text-[16px] text-[#1d1d1f] sm:text-[17px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#86868b] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#1d1d1f]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 max-w-3xl text-[14px] leading-[1.55] text-[#6e6e73]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* POLAR WHITE #f5f5f7 APPLE FOOTER BAND */}
      <footer className="border-t border-[#d2d2d7] bg-[#f5f5f7] pb-24 pt-8 text-[#6e6e73] md:pb-10">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <p className="text-[12px] leading-[1.5] text-[#86868b]">
            1. Prix affiché en dollars canadiens ({BRAND_CONFIG.product.priceFormatted}) pour une veste unique réversible intégrale incluant les deux faces (Vert Émeraude et Orange Ivoire). Sélection indépendante proposée au {BRAND_CONFIG.countryLabel} par {BRAND_CONFIG.brandName}, non affiliée à Puma ni à la Fédération Ivoirienne de Football.
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#d2d2d7] pt-5 text-[12px] sm:flex-row sm:items-center">
            <p className="text-[#6e6e73]">
              {BRAND_CONFIG.brandName} · « {BRAND_CONFIG.tagline} » · {BRAND_CONFIG.countryLabel}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#apercu"
                className="text-[#1d1d1f] transition hover:underline"
              >
                Présentation
              </a>
              <a
                href="#temps-forts"
                className="text-[#1d1d1f] transition hover:underline"
              >
                2-en-1
              </a>
              <a
                href="#de-plus-pres"
                className="text-[#1d1d1f] transition hover:underline"
              >
                Détails
              </a>
              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0066cc] transition hover:underline"
              >
                TikTok CHOCOLATÉ ›
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Compact Sticky Bar (#111111/92 + Purchase Blue #0071e3 Pill) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-[#111111]/92 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-tight text-[#f5f5f7]">
              {BRAND_CONFIG.product.priceFormatted}
            </p>
            <p className="truncate text-[11px] text-[#86868b]">
              1 veste 2-en-1 · Taille {selectedSize} · Aperçu {activeFace.shortLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDrawer}
            className="shrink-0 rounded-[980px] bg-[#0071e3] px-4 py-2 text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white"
          >
            Réserver
          </button>
        </div>
      </div>
    </>
  );
}
