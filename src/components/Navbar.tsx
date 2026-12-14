"use client";

import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import {
  BRAND_CONFIG,
  type JacketSize,
} from "@/config/brand.config";

interface NavbarProps {
  selectedSize: JacketSize;
  onOpenDrawer: () => void;
}

const GLOBAL_LINKS = [
  { href: "#apercu", label: "Présentation" },
  { href: "#temps-forts", label: "2-en-1" },
  { href: "#de-plus-pres", label: "Détails" },
  { href: "#galerie", label: "Galerie" },
  { href: "#tailles", label: "Tailles" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ selectedSize, onOpenDrawer }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {BRAND_CONFIG.prototypeMode && !bannerDismissed && (
        <div className="border-b border-[#333336]/60 bg-[#000000] px-4 py-1.5 text-[11px] text-[#86868b]">
          <div className="mx-auto flex max-w-[1024px] items-center justify-between gap-3">
            <span className="mx-auto text-center tracking-[-0.12px]">
              {BRAND_CONFIG.prototypeNotice}
            </span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Fermer le bandeau aperçu"
              className="shrink-0 text-[#86868b] transition hover:text-[#f5f5f7]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* BAR 1 · Global Commerce Navigation (44px high, #111111, SF Pro Text 12px/12px 400) */}
      <div className="h-[44px] bg-[#111111]">
        <div className="mx-auto flex h-full max-w-[1024px] items-center justify-between px-4 sm:px-6">
          <a
            href="#apercu"
            className="text-[12px] font-semibold leading-none tracking-[-0.12px] text-[#f5f5f7] transition hover:text-white"
          >
            {BRAND_CONFIG.brandName}
          </a>

          <nav
            aria-label="Navigation globale"
            className="hidden items-center gap-7 md:flex"
          >
            {GLOBAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-normal leading-none tracking-[-0.12px] text-white/80 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label={`Ouvrir la réservation (Taille ${selectedSize})`}
              className="inline-flex items-center gap-1.5 text-[#cccccc] transition hover:text-white"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.6]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center text-[#cccccc] transition hover:text-white md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* BAR 2 · Product Local Navigation (52px high, #111111/85 backdrop, 17px/600 title + Purchase Blue pill) */}
      <div className="h-[52px] border-b border-white/12 bg-[#111111]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1024px] items-center justify-between px-4 sm:px-6">
          <a
            href="#apercu"
            className="text-[17px] font-semibold leading-[21px] tracking-[-0.374px] text-white/90 transition hover:text-white"
          >
            {BRAND_CONFIG.localProductTitle}
          </a>

          <div className="flex items-center gap-5">
            <nav
              aria-label="Navigation produit"
              className="hidden items-center gap-5 sm:flex"
            >
              <a
                href="#apercu"
                className="border-b border-[#f5f5f7] pb-0.5 text-[12px] font-normal leading-none tracking-[-0.12px] text-white"
              >
                Présentation
              </a>
              <a
                href="#de-plus-pres"
                className="text-[12px] font-normal leading-none tracking-[-0.12px] text-white/80 transition hover:text-white"
              >
                Détails 2-en-1
              </a>
              <a
                href="#tailles"
                className="text-[12px] font-normal leading-none tracking-[-0.12px] text-white/80 transition hover:text-white"
              >
                Tailles
              </a>
            </nav>

            {/* Purchase Blue Pill Button (#0071e3, 980px radius, 12px/16px 400, 3px 10px compact cadence) */}
            <button
              type="button"
              onClick={onOpenDrawer}
              className="rounded-[980px] bg-[#0071e3] px-[12px] py-[4px] text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white transition hover:bg-[#0077ed]"
            >
              Réserver
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-b border-white/12 bg-[#111111] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Menu mobile">
            {GLOBAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 pb-2.5 text-[17px] font-semibold tracking-[-0.374px] text-[#f5f5f7]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
