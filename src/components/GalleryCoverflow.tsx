"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND_CONFIG, type JacketFace } from "@/config/brand.config";

interface GalleryCoverflowProps {
  onSelectFace: (face: JacketFace) => void;
  onOpenDrawer: () => void;
}

export function GalleryCoverflow({
  onSelectFace,
  onOpenDrawer,
}: GalleryCoverflowProps) {
  return (
    <section
      id="galerie"
      className="bg-[#111111] py-[72px] text-[#f5f5f7] sm:py-[90px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="sf-display-metric text-[#f5f5f7]">
            Sous tous les angles.
          </h2>

          {/* Apple Circular Control Charcoal Navigation Controls (#333336, 9999px) */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Vue précédente"
              className="apple-prev flex h-9 w-9 items-center justify-center rounded-full bg-[#333336] text-[#cccccc] transition hover:bg-[#48484a] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Vue suivante"
              className="apple-next flex h-9 w-9 items-center justify-center rounded-full bg-[#333336] text-[#cccccc] transition hover:bg-[#48484a] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Pagination, Navigation]}
          grabCursor
          slidesPerView={1.12}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1.8, spaceBetween: 20 },
            1024: { slidesPerView: 2.4, spaceBetween: 24 },
          }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: ".apple-prev",
            nextEl: ".apple-next",
          }}
          className="apple-swiper !pb-10"
        >
          {BRAND_CONFIG.galleryCards.map((card) => (
            <SwiperSlide key={card.id}>
              <article className="overflow-hidden rounded-[28px] bg-[#000000]">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 52vw, 440px"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#000000]/90 via-[#000000]/35 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[12px] font-semibold tracking-[-0.12px] text-[#86868b]">
                      {card.tag}
                    </p>
                    <h3 className="sf-section-heading mt-0.5 text-[21px] text-[#f5f5f7]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.35] tracking-[-0.224px] text-[#f5f5f7]/75">
                      {card.caption}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectFace(card.face)}
                    className="text-[12px] font-normal text-[#0066cc] transition hover:underline"
                  >
                    Afficher cette face ›
                  </button>
                  <button
                    type="button"
                    onClick={onOpenDrawer}
                    className="rounded-[980px] bg-[#0071e3] px-3 py-1 text-[12px] font-normal leading-[16px] tracking-[-0.12px] text-white transition hover:bg-[#0077ed]"
                  >
                    Réserver
                  </button>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
