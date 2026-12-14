"use client";

import { useState, useCallback } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { HeroEditorial } from "@/components/HeroEditorial";
import { ReversibleShowroom } from "@/components/ReversibleShowroom";
import { EditorialAtelier } from "@/components/EditorialAtelier";
import { GalleryCoverflow } from "@/components/GalleryCoverflow";
import { EditorialConciergeFooter } from "@/components/EditorialConciergeFooter";
import { AtelierDrawer } from "@/components/AtelierDrawer";
import type { JacketFace, JacketSize } from "@/config/brand.config";

export function ShowcaseClient() {
  const [selectedFace, setSelectedFace] = useState<JacketFace>("vert");
  const [selectedSize, setSelectedSize] = useState<JacketSize>("L");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleFlip = useCallback(() => {
    setSelectedFace((prev) => (prev === "vert" ? "orange" : "vert"));
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectFaceAndJumpHero = useCallback(
    (face: JacketFace) => {
      setSelectedFace(face);
      scrollToSection("apercu");
    },
    [scrollToSection]
  );

  return (
    <SmoothScrollProvider>
      <Navbar
        selectedSize={selectedSize}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        {/* BAY 1 · Pure #000000 Hero Stage */}
        <HeroEditorial
          selectedFace={selectedFace}
          selectedSize={selectedSize}
          onSelectFace={setSelectedFace}
          onFlip={handleFlip}
          onSelectSize={setSelectedSize}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        {/* BAY 2 · Carbon #111111 Highlights & Interactive 2-in-1 Split Tile */}
        <ReversibleShowroom
          selectedFace={selectedFace}
          onSelectFace={setSelectedFace}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        {/* BAY 3 · Pure #000000 Apple Close-Look Accordion Module */}
        <EditorialAtelier />

        {/* BAY 4 · Carbon #111111 28px-Radius Horizontal Media Carousel */}
        <GalleryCoverflow
          onSelectFace={handleSelectFaceAndJumpHero}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        {/* BAY 5 · Polar White #f5f5f7 Contrast Break with White #ffffff 28px Tiles + Footer */}
        <EditorialConciergeFooter
          selectedFace={selectedFace}
          selectedSize={selectedSize}
          onSelectFace={setSelectedFace}
          onSelectSize={setSelectedSize}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
      </main>

      <AtelierDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedFace={selectedFace}
        selectedSize={selectedSize}
        onSelectFace={setSelectedFace}
        onSelectSize={setSelectedSize}
        onJumpToSizeGuide={() => scrollToSection("tailles")}
      />
    </SmoothScrollProvider>
  );
}
