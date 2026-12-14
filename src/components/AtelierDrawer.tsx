"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, Copy, Check, RotateCw } from "lucide-react";
import {
  BRAND_CONFIG,
  type JacketFace,
  type JacketSize,
} from "@/config/brand.config";

interface AtelierDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFace: JacketFace;
  selectedSize: JacketSize;
  onSelectFace: (face: JacketFace) => void;
  onSelectSize: (size: JacketSize) => void;
  onJumpToSizeGuide: () => void;
}

const CANADA_REGIONS = [
  "Montréal / Grand Montréal (QC)",
  "Québec / Lévis (QC)",
  "Gatineau / Ottawa (QC/ON)",
  "Sherbrooke / Trois-Rivières (QC)",
  "Toronto / Ontario (ON)",
  "Autre ville au Canada",
];

export function AtelierDrawer({
  isOpen,
  onClose,
  selectedFace,
  selectedSize,
  onSelectFace,
  onSelectSize,
  onJumpToSizeGuide,
}: AtelierDrawerProps) {
  const [quantity, setQuantity] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState<"remise" | "poste">(
    "remise"
  );
  const [region, setRegion] = useState(CANADA_REGIONS[0]);
  const [customerName, setCustomerName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const activeFace = BRAND_CONFIG.faces[selectedFace];
  const totalCad = quantity * BRAND_CONFIG.product.priceCad;

  const reservationText = useMemo(() => {
    const mode =
      deliveryMode === "remise"
        ? "Remise en main propre"
        : "Expédition postale Canada";
    const lines = [
      `Bonjour ${BRAND_CONFIG.brandName},`,
      `Je souhaite réserver la ${BRAND_CONFIG.product.name} (${BRAND_CONFIG.product.reference}) :`,
      `• Pièce unique 2-en-1 : Faces Vert Émeraude + Orange Ivoire incluses`,
      `• Taille : ${selectedSize}`,
      `• Quantité : ${quantity} (Total : ${totalCad} $ CAD)`,
      `• Secteur : ${region}`,
      `• Réception : ${mode}`,
    ];
    if (customerName.trim()) lines.push(`• Prénom : ${customerName.trim()}`);
    if (note.trim()) lines.push(`• Note : ${note.trim()}`);
    lines.push("Merci de me confirmer la disponibilité !");
    return lines.join("\n");
  }, [customerName, deliveryMode, note, quantity, region, selectedSize, totalCad]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reservationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Réservation CHOCOLATÉ"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#000000]/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-[500px] flex-col bg-[#111111] text-[#f5f5f7]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <span className="inline-block rounded-[5px] bg-[#311400] px-2 py-0.5 text-[11px] font-semibold text-[#ff791b]">
                  {BRAND_CONFIG.availabilityBadge}
                </span>
                <h2 className="sf-section-heading mt-1 text-[22px] text-[#f5f5f7]">
                  Réserver votre veste
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la réservation"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#333336] text-[#cccccc] transition hover:bg-[#48484a] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* 28px Black Product Summary Card */}
              <div className="flex items-center gap-4 rounded-[28px] bg-[#000000] p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[18px] bg-[#000000]">
                  <Image
                    src={activeFace.heroBlackImage}
                    alt={activeFace.label}
                    fill
                    sizes="96px"
                    className="object-contain object-center"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="sf-body-strong text-[15px] text-[#f5f5f7]">
                    {BRAND_CONFIG.product.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#00d959]">
                    2 faces incluses (Vert + Orange)
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectFace(selectedFace === "vert" ? "orange" : "vert")
                    }
                    className="mt-2 inline-flex items-center gap-1.5 rounded-[36px] bg-[rgba(66,66,69,0.72)] px-3 py-1 text-[11px] text-white/85 transition hover:bg-[#333336]"
                  >
                    <RotateCw className="h-3 w-3" />
                    <span>Aperçu {activeFace.shortLabel}</span>
                  </button>
                </div>
                <div className="text-right">
                  <p className="sf-display text-[20px] text-[#f5f5f7]">
                    {BRAND_CONFIG.product.priceCad} $
                  </p>
                  <p className="text-[11px] text-[#86868b]">CAD</p>
                </div>
              </div>

              {/* Size Selector Chips */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#f5f5f7]">
                    Taille
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToSizeGuide();
                    }}
                    className="text-[12px] text-[#0066cc] transition hover:underline"
                  >
                    Guide des tailles ›
                  </button>
                </div>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {BRAND_CONFIG.product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSelectSize(size)}
                      className={`h-10 rounded-[36px] text-[13px] font-semibold transition ${
                        selectedSize === size
                          ? "bg-[#f5f5f7] text-[#1d1d1f]"
                          : "bg-[rgba(66,66,69,0.72)] text-white/80 hover:bg-[#333336]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Reception Chips */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[13px] font-semibold text-[#f5f5f7]">
                    Quantité
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQuantity(q)}
                        className={`h-9 rounded-[36px] text-[13px] font-semibold transition ${
                          quantity === q
                            ? "bg-[#f5f5f7] text-[#1d1d1f]"
                            : "bg-[rgba(66,66,69,0.72)] text-white/80"
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[13px] font-semibold text-[#f5f5f7]">
                    Réception
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("remise")}
                      className={`h-9 rounded-[36px] text-[11px] font-semibold transition ${
                        deliveryMode === "remise"
                          ? "bg-[#f5f5f7] text-[#1d1d1f]"
                          : "bg-[rgba(66,66,69,0.72)] text-white/80"
                      }`}
                    >
                      Main propre
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("poste")}
                      className={`h-9 rounded-[36px] text-[11px] font-semibold transition ${
                        deliveryMode === "poste"
                          ? "bg-[#f5f5f7] text-[#1d1d1f]"
                          : "bg-[rgba(66,66,69,0.72)] text-white/80"
                      }`}
                    >
                      Poste
                    </button>
                  </div>
                </div>
              </div>

              {/* Apple Pill Inputs (rgba(255,255,255,0.04) fill, 1px #6e6e73 border, 980px radius) */}
              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="apple-drawer-region"
                    className="text-[12px] font-semibold text-[#86868b]"
                  >
                    Secteur au Canada
                  </label>
                  <select
                    id="apple-drawer-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-[980px] border border-[#6e6e73] bg-[#1c1c1e] pl-[20px] pr-[36px] text-[14px] text-[#f5f5f7] focus:border-[#0071e3] focus:outline-none"
                  >
                    {CANADA_REGIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="apple-drawer-name"
                      className="text-[12px] font-semibold text-[#86868b]"
                    >
                      Prénom (facultatif)
                    </label>
                    <input
                      id="apple-drawer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Kevin"
                      className="mt-1.5 h-11 w-full rounded-[980px] border border-[#6e6e73] bg-white/[0.04] pl-[20px] pr-[20px] text-[14px] text-[#f5f5f7] placeholder:text-[#86868b] focus:border-[#0071e3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apple-drawer-note"
                      className="text-[12px] font-semibold text-[#86868b]"
                    >
                      Précision
                    </label>
                    <input
                      id="apple-drawer-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Interac, horaire..."
                      className="mt-1.5 h-11 w-full rounded-[980px] border border-[#6e6e73] bg-white/[0.04] pl-[20px] pr-[20px] text-[14px] text-[#f5f5f7] placeholder:text-[#86868b] focus:border-[#0071e3] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Formatted Message Preview */}
              <div className="rounded-[20px] bg-[#000000] p-4">
                <p className="text-[11px] font-semibold text-[#86868b]">
                  Récapitulatif prêt à envoyer
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-[12px] leading-[1.5] text-[#f5f5f7]/80">
                  {reservationText}
                </pre>
              </div>
            </div>

            {/* Footer Checkout Actions */}
            <div className="border-t border-white/10 bg-[#000000] px-6 py-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-[14px] text-[#86868b]">Total estimé</span>
                <span className="sf-metric-heading text-[#f5f5f7]">
                  {totalCad} $ CAD
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[980px] bg-[#0071e3] py-3 text-[14px] font-normal leading-[18px] tracking-[-0.224px] text-white transition hover:bg-[#0077ed]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Réservation copiée</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copier ma réservation</span>
                  </>
                )}
              </button>

              <div className="mt-3 text-center">
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] font-normal text-[#0066cc] transition hover:underline"
                >
                  Envoyer sur TikTok CHOCOLATÉ ›
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
