"use client";

import { useEffect, useState, useRef } from "react";
import { PALETTES, Palette } from "@/lib/content";

const FONT_PACKS = [
  { id: "poster", label: "Poster", desc: "Archivo / Space Mono" },
  { id: "grotesk", label: "Grotesk", desc: "Archivo / Inter" },
  { id: "editorial", label: "Editorial", desc: "Fraunces / Inter" },
  { id: "mono", label: "Mono", desc: "Space Mono / Space Mono" }
];

export default function StyleSwitcher() {
  const [mounted, setMounted] = useState(false);
  const [activePalette, setActivePalette] = useState<Palette>(PALETTES[0]);
  const [activeFontPack, setActiveFontPack] = useState("poster");
  const [isOpen, setIsOpen] = useState(true);

  // Set initial state from localStorage after mount
  useEffect(() => {
    setMounted(true);
    try {
      const savedPalette = localStorage.getItem("swell-palette");
      const savedPack = localStorage.getItem("swell-font-pack");
      
      if (savedPalette) {
        const parsed = JSON.parse(savedPalette) as Palette;
        const matching = PALETTES.find(p => p.name === parsed.name);
        if (matching) {
          setActivePalette(matching);
        } else {
          setActivePalette(parsed);
        }
      }
      
      if (savedPack) {
        setActiveFontPack(savedPack);
      }
    } catch (e) {
      console.error("Failed to load switcher state:", e);
    }
  }, []);

  const changePalette = (palette: Palette) => {
    setActivePalette(palette);
    try {
      document.documentElement.style.setProperty("--accent", palette.accent);
      document.documentElement.style.setProperty("--ink", palette.ink);
      document.documentElement.style.setProperty("--on-accent", palette.onAccent);
      localStorage.setItem("swell-palette", JSON.stringify(palette));
    } catch (e) {
      console.error(e);
    }
  };

  const changeFontPack = (packId: string) => {
    setActiveFontPack(packId);
    try {
      document.documentElement.setAttribute("data-pack", packId);
      localStorage.setItem("swell-font-pack", packId);
    } catch (e) {
      console.error(e);
    }
  };

  if (!mounted) return null;

  return (
    <div 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center select-none"
      style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
    >
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Toggle style customizer"
        className="mb-2 bg-ink text-base px-4 py-2 rounded-full border border-accent/20 hover:scale-105 active:scale-95 shadow-xl transition-all flex items-center gap-2 text-xs font-bold tracking-wider uppercase cursor-pointer"
      >
        <span className={`w-2 h-2 rounded-full bg-accent animate-pulse`} />
        {isOpen ? "Hide Customize" : "Customize Style"}
      </button>

      {/* Main panel */}
      {isOpen && (
        <div 
          className="bg-ink/95 text-base p-5 rounded-2xl border border-accent/30 shadow-2xl flex flex-col md:flex-row gap-6 md:gap-8 items-center max-w-[92vw] md:max-w-3xl backdrop-blur-md animate-fade-in"
          role="region"
          aria-label="Style Customizer"
        >
          {/* Group 1: Color Palettes */}
          <div className="flex flex-col items-center md:items-start flex-shrink-0">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent mb-2.5">
              Color Palette
            </span>
            <div 
              className="flex gap-2" 
              role="radiogroup" 
              aria-label="Select accent color palette"
            >
              {PALETTES.map((p) => {
                const isSelected = activePalette.name === p.name;
                return (
                  <button
                    key={p.name}
                    onClick={() => changePalette(p)}
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`Theme ${p.name}`}
                    className={`relative w-7 h-7 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
                    style={{ 
                      backgroundColor: p.accent,
                      border: isSelected ? '2.5px solid #F6F7E0' : '1px solid rgba(255,255,255,0.1)'
                    }}
                    title={p.name}
                  >
                    {isSelected && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-1 h-1 rounded-full" style={{ backgroundColor: p.onAccent }} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical divider */}
          <div className="hidden md:block w-px h-12 bg-base/20 self-stretch flex-shrink-0" />

          {/* Group 2: Font Packs */}
          <div className="flex flex-col items-center md:items-start w-full min-w-0">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent mb-2.5">
              Font Pack
            </span>
            <div 
              className="grid grid-cols-2 md:flex md:flex-nowrap gap-1.5 w-full justify-center md:justify-start" 
              role="radiogroup" 
              aria-label="Select font combinations"
            >
              {FONT_PACKS.map((pack) => {
                const isSelected = activeFontPack === pack.id;
                return (
                  <button
                    key={pack.id}
                    onClick={() => changeFontPack(pack.id)}
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`${pack.label} font combination`}
                    className={`w-[84px] py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer select-none text-center focus-visible:outline-2 ${
                      isSelected
                        ? "bg-accent text-on-accent border-accent font-bold"
                        : "bg-ink/50 text-base/70 border-base/20 hover:text-base hover:border-base/40"
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
