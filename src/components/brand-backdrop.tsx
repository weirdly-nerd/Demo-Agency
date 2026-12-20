"use client";

import * as React from "react";

type BrandBackdropProps = {
  dark: boolean;
};

const PHRASES = [
  "the brand concept",
  "ideas into reality",
  "strategy",
  "design",
  "engineering",
  "purpose before pixels",
  "build what matters",
  "think beyond",
  "web & apps",
  "dashboards",
  "custom software",
  "saas products",
  "ai & automation",
  "discover",
  "strategize",
  "develop",
  "deliver",
  "craft",
  "precision",
  "curiosity",
  "ownership",
  "transparency",
  "clean systems",
  "worth remembering",
  "intentionally built",
  "thoughtfully imagined",
  "scale with care",
  "less noise",
  "more clarity",
  "real code",
  "design tokens",
  "next.js · react · ts",
  "node · postgres",
  "ship thoughtfully",
  "creativity meets code",
  "t.b.c",
];

function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Generates ONE seamless 640x480 canvas tile of densely crowded, small,
 * overlapping lowercase Brand Concept phrases and repeats it edge-to-edge
 * via native CSS background-repeat (1 DOM node instead of 4,216 spans!).
 */
function buildTileDataUrl(dark: boolean): string {
  const w = 640;
  const h = 480;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const lightColors = [
    "rgba(27,27,31,0.34)",
    "rgba(44,79,158,0.30)",
    "rgba(90,82,66,0.26)",
    "rgba(164,80,42,0.24)",
  ];
  const darkColors = [
    "rgba(245,245,245,0.20)",
    "rgba(165,180,252,0.22)",
    "rgba(248,220,76,0.14)",
    "rgba(150,155,165,0.18)",
  ];
  const palette = dark ? darkColors : lightColors;

  ctx.textBaseline = "middle";

  // Pass 1: Dense horizontal/tilted lowercase rows
  let seed = 1;
  for (let y = 8; y < h + 16; y += 14) {
    let x = -40;
    while (x < w + 40) {
      const phrase = PHRASES[Math.floor(seeded(seed++) * PHRASES.length)];
      const size = 10 + Math.floor(seeded(seed++) * 4);
      const rot = (seeded(seed++) - 0.5) * 0.22; // ~ -6deg..+6deg
      const color = palette[seed % palette.length];
      ctx.save();
      ctx.translate(x, y + (seeded(seed++) - 0.5) * 6);
      ctx.rotate(rot);
      ctx.font = `400 ${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillStyle = color;
      ctx.fillText(phrase, 0, 0);
      ctx.restore();
      // Tight negative advance so letters genuinely crowd and overlap
      x += phrase.length * 4.9 + 2;
    }
  }

  // Pass 2: Subtle cross-angled secondary overlap
  ctx.globalAlpha = 0.55;
  for (let y = -10; y < h + 30; y += 22) {
    let x = -30;
    while (x < w + 40) {
      const phrase = PHRASES[Math.floor(seeded(seed++) * PHRASES.length)];
      const size = 9 + Math.floor(seeded(seed++) * 3);
      const color = palette[(seed + 2) % palette.length];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.07);
      ctx.font = `400 ${size}px system-ui, -apple-system, sans-serif`;
      ctx.fillStyle = color;
      ctx.fillText(phrase, 0, 0);
      ctx.restore();
      x += phrase.length * 4.6 + 6;
    }
  }

  return canvas.toDataURL("image/png");
}

const tileCache = new Map<string, string>();

export function BrandBackdrop({ dark }: BrandBackdropProps) {
  const [tileUrl, setTileUrl] = React.useState<string>("");

  React.useEffect(() => {
    const key = dark ? "dark" : "light";
    let url = tileCache.get(key);
    if (!url) {
      url = buildTileDataUrl(dark);
      tileCache.set(key, url);
    }
    setTileUrl(url);
  }, [dark]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: dark ? "#08090B" : "#F6F6F3",
        backgroundImage: tileUrl ? `url(${tileUrl})` : undefined,
        backgroundRepeat: "repeat",
        backgroundSize: "640px 480px",
        willChange: "transform",
      }}
    />
  );
}
