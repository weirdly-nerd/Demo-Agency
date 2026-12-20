"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as THREE from "three";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { BrandBackdrop } from "@/components/brand-backdrop";
import type { PaperPointerResult, PaperTileData } from "@/components/printer-3d";
import { BRAND, NAV_LINKS } from "@/lib/site-data";

const Printer3D = dynamic(
  () => import("@/components/printer-3d").then((m) => m.Printer3D),
  { ssr: false },
);

type LayoutTier = "mobile" | "tablet" | "desktop";

function getCaptureConfig(vw: number): {
  tier: LayoutTier;
  widthPx: number;
  tileHeightPx: number;
  maxPixelRatio: number;
} {
  if (vw < 600) {
    return { tier: "mobile", widthPx: 420, tileHeightPx: 1024, maxPixelRatio: 1.15 };
  }
  if (vw < 1024) {
    return { tier: "tablet", widthPx: 640, tileHeightPx: 1024, maxPixelRatio: 1.25 };
  }
  return { tier: "desktop", widthPx: 760, tileHeightPx: 1024, maxPixelRatio: 1.35 };
}

/**
 * Integrated Responsive 3D Printer + DOM-to-Texture Tiled Paper Shell.
 * Adapts capture width, texture tile quality, DPR, and touch gestures across
 * 320px portrait mobile through 2560px+ ultra-wide displays.
 */
export function PrinterShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = React.useState(false);
  const [hasStarted, setHasStarted] = React.useState(false);
  const [isPrinting, setIsPrinting] = React.useState(false);
  const [isCapturing, setIsCapturing] = React.useState(false);
  const [fallbackMode, setFallbackMode] = React.useState(false);
  const [touchRotateMode, setTouchRotateMode] = React.useState(false);
  const [pct, setPct] = React.useState(0);
  const [docHeightPx, setDocHeightPx] = React.useState(2600);
  const [tiles, setTiles] = React.useState<PaperTileData[]>([]);
  const [cfg, setCfg] = React.useState<{
    tier: LayoutTier;
    widthPx: number;
    tileHeightPx: number;
    maxPixelRatio: number;
  }>({ tier: "desktop", widthPx: 760, tileHeightPx: 1024, maxPixelRatio: 1.5 });

  const sourceRef = React.useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = React.useRef(0);
  const captureSeqRef = React.useRef(0);
  const fontsReadyRef = React.useRef(false);
  const routeCacheRef = React.useRef<Map<string, { tiles: PaperTileData[]; docHeightPx: number }>>(new Map());
  const interactiveRectsRef = React.useRef<
    Array<{ node: HTMLElement; x: number; y: number; width: number; height: number }>
  >([]);

  const syncInteractiveRects = React.useCallback(() => {
    const root = sourceRef.current;
    if (!root) {
      interactiveRectsRef.current = [];
      return;
    }
    const rootRect = root.getBoundingClientRect();
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(
        "a[href], button, input, textarea, select, [role='button'], [data-slot='accordion-trigger']",
      ),
    ).reverse();

    const rects: Array<{ node: HTMLElement; x: number; y: number; width: number; height: number }> = [];
    for (const node of nodes) {
      const r = node.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      rects.push({
        node,
        x: r.left - rootRect.left,
        y: r.top - rootRect.top,
        width: r.width,
        height: r.height,
      });
    }
    interactiveRectsRef.current = rects;
  }, []);
  const pathnameRef = React.useRef(pathname);
  pathnameRef.current = pathname;
  const darkRef = React.useRef(dark);
  darkRef.current = dark;
  const cfgRef = React.useRef(cfg);
  cfgRef.current = cfg;

  React.useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("tbc-theme") : null;
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
    // Keep the printer docked & paper emerged across page navigations within the same session
    // or when landing directly on any sub-page.
    if (typeof window !== "undefined") {
      const isSubPage = pathnameRef.current !== "/" && pathnameRef.current !== "";
      if (isSubPage || sessionStorage.getItem("tbc-printer-started") === "1") {
        setHasStarted(true);
        sessionStorage.setItem("tbc-printer-started", "1");
      }
    }
    const initial = getCaptureConfig(window.innerWidth);
    cfgRef.current = initial;
    setCfg(initial);
  }, []);

  // Capture off-screen real website DOM into sequential GPU-safe texture tiles.
  // Cached per (route | tier | theme) so returning to visited pages is 0ms instant!
  const captureWebsiteTiles = React.useCallback(async (fast = false, forceRefresh = false) => {
    const el = sourceRef.current;
    if (!el) return;
    const { tier, widthPx, tileHeightPx, maxPixelRatio } = cfgRef.current;
    const dprBucket = Math.min(window.devicePixelRatio || 1, maxPixelRatio).toFixed(1);
    const cacheKey = `${pathnameRef.current}|${tier}|${darkRef.current ? "dark" : "light"}|${dprBucket}`;

    if (!forceRefresh) {
      const cached = routeCacheRef.current.get(cacheKey);
      if (cached) {
        setDocHeightPx(cached.docHeightPx);
        setTiles(cached.tiles);
        requestAnimationFrame(syncInteractiveRects);
        return;
      }
    }

    const seq = ++captureSeqRef.current;
    setIsCapturing(true);

    try {
      const { toCanvas } = await import("html-to-image");
      if (!fontsReadyRef.current && document.fonts?.ready) {
        await document.fonts.ready;
        fontsReadyRef.current = true;
      }
      if (fast) {
        await new Promise((r) => requestAnimationFrame(() => r(null)));
      } else {
        await new Promise((r) => setTimeout(r, 90));
      }
      if (seq !== captureSeqRef.current) return;

      const fullHeight = Math.max(800, Math.ceil(el.scrollHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, maxPixelRatio);

      const masterCanvas = await toCanvas(el, {
        width: widthPx,
        height: fullHeight,
        pixelRatio: dpr,
        cacheBust: false,
        skipAutoScale: true,
        skipFonts: true,
        backgroundColor: "#f8f5ee",
      });
      if (seq !== captureSeqRef.current) return;

      const scaleX = masterCanvas.width / widthPx;
      const scaleY = masterCanvas.height / fullHeight;
      const nextTiles: PaperTileData[] = [];

      for (let yPx = 0; yPx < fullHeight; yPx += tileHeightPx) {
        const hPx = Math.min(tileHeightPx, fullHeight - yPx);
        const tileCanvas = document.createElement("canvas");
        tileCanvas.width = Math.max(1, Math.round(widthPx * scaleX));
        tileCanvas.height = Math.max(1, Math.round(hPx * scaleY));
        const ctx = tileCanvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#f8f5ee";
          ctx.fillRect(0, 0, tileCanvas.width, tileCanvas.height);
          ctx.drawImage(
            masterCanvas,
            0,
            Math.round(yPx * scaleY),
            tileCanvas.width,
            tileCanvas.height,
            0,
            0,
            tileCanvas.width,
            tileCanvas.height,
          );
        }
        const tex = new THREE.CanvasTexture(tileCanvas);
        nextTiles.push({
          texture: tex,
          yStartPx: yPx,
          heightPx: hPx,
        });
      }

      // Evict oldest cached entry if cache grows too large (keep max 8 routes in GPU memory)
      const cache = routeCacheRef.current;
      if (forceRefresh && cache.has(cacheKey)) {
        cache.get(cacheKey)?.tiles.forEach((t) => t.texture.dispose());
      } else if (cache.size >= 8) {
        const oldestKey = cache.keys().next().value;
        if (oldestKey) {
          cache.get(oldestKey)?.tiles.forEach((t) => t.texture.dispose());
          cache.delete(oldestKey);
        }
      }
      cache.set(cacheKey, { tiles: nextTiles, docHeightPx: fullHeight });

      setDocHeightPx(fullHeight);
      setTiles(nextTiles);
      syncInteractiveRects();
    } catch (err) {
      console.error("Failed to capture website into 3D paper textures:", err);
      setFallbackMode(true);
    } finally {
      if (seq === captureSeqRef.current) {
        setIsCapturing(false);
      }
    }
  }, []);

  // Re-capture on resize/orientation ONLY when responsive tier changes (preserves scroll & rotation!)
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        const next = getCaptureConfig(window.innerWidth);
        if (next.tier !== cfgRef.current.tier) {
          cfgRef.current = next;
          setCfg(next);
          captureWebsiteTiles();
        }
      }, 260);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [captureWebsiteTiles]);

  // Re-capture on route change or theme switch (instant fast path after first font load)
  React.useEffect(() => {
    window.scrollTo({ top: 0 });
    scrollProgressRef.current = 0;
    setPct(0);
    captureWebsiteTiles(fontsReadyRef.current);
  }, [pathname, dark, captureWebsiteTiles]);

  // Track normalized scroll progress (0..1)
  React.useEffect(() => {
    let lastPct = -1;
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;
      const nextPct = Math.round(p * 100);
      if (nextPct !== lastPct) {
        lastPct = nextPct;
        setPct(nextPct);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [docHeightPx]);

  // Auto-feed print loop triggered by clicking the 3D printer power button
  React.useEffect(() => {
    if (!isPrinting) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setIsPrinting(false);
        return;
      }

      window.scrollBy(0, 165 * dt);
      rafId = requestAnimationFrame(step);
    };

    const stopOnUserInput = () => setIsPrinting(false);
    window.addEventListener("wheel", stopOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true });

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
    };
  }, [isPrinting]);

  // Lock scrolling while printer rests in the center before first power-button click
  React.useEffect(() => {
    if (!hasStarted) {
      document.body.style.overflow = "hidden";
      window.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasStarted]);

  const handleTogglePrint = React.useCallback(() => {
    if (!hasStarted) {
      // First click: slide printer down to bottom & emerge top half of the website
      setHasStarted(true);
      setIsPrinting(false);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("tbc-printer-started", "1");
      }
      window.scrollTo({ top: 0 });
      scrollProgressRef.current = 0;
      setPct(0);
      return;
    }
    setIsPrinting((prev) => {
      const next = !prev;
      if (next) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 4) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
      return next;
    });
  }, [hasStarted]);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("tbc-theme", next ? "dark" : "light");
      return next;
    });
  };

  // Clear stale cached rects on route change & re-sync whenever layout/tiles settle
  React.useEffect(() => {
    interactiveRectsRef.current = [];
  }, [pathname]);

  React.useEffect(() => {
    const id = requestAnimationFrame(syncInteractiveRects);
    return () => cancelAnimationFrame(id);
  }, [pathname, tiles, cfg, docHeightPx, syncInteractiveRects]);

  // Forward UV raycast hovers & clicks from the 3D paper mesh to the real DOM elements.
  // Uses cached interactive bounding boxes (+6px hit padding) for instant hover feedback,
  // and live-queries sourceRef on actual clicks so detached/shifted nodes can never fail.
  const handlePaperPointer = React.useCallback(
    (domX: number, domY: number, isClick: boolean): PaperPointerResult => {
      if (isClick || interactiveRectsRef.current.length === 0) {
        syncInteractiveRects();
      }
      const rects = interactiveRectsRef.current;
      if (rects.length === 0) return { hit: false };

      let matched: (typeof rects)[number] | null = null;
      for (const item of rects) {
        if (!item.node.isConnected) continue;
        if (
          domX >= item.x - 6 &&
          domX <= item.x + item.width + 6 &&
          domY >= item.y - 6 &&
          domY <= item.y + item.height + 6
        ) {
          matched = item;
          break;
        }
      }

      if (!matched) return { hit: false };
      const rect = {
        x: matched.x,
        y: matched.y,
        width: matched.width,
        height: matched.height,
      };
      if (!isClick) return { hit: true, rect };

      // Check for an anchor link on the matched node or its nearest ancestor
      const anchor = matched.node.closest<HTMLAnchorElement>("a[href]");
      if (anchor) {
        const rawHref = anchor.getAttribute("href");
        if (rawHref) {
          if (rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
            window.location.href = rawHref;
          } else if (rawHref.startsWith("http")) {
            window.open(rawHref, "_blank", "noopener,noreferrer");
          } else {
            // Normalize internal hrefs for both local dev and GitHub Pages (basePath + trailingSlash):
            let cleanHref = rawHref.replace(/^\/Demo-Agency(?=\/|$)/, "") || "/";
            if (!cleanHref.startsWith("/")) cleanHref = `/${cleanHref}`;
            if (cleanHref !== "/" && !cleanHref.endsWith("/") && !cleanHref.includes("#") && !cleanHref.includes("?")) {
              cleanHref = `${cleanHref}/`;
            }
            const currentPath =
              pathnameRef.current === "/"
                ? "/"
                : pathnameRef.current.endsWith("/")
                  ? pathnameRef.current
                  : `${pathnameRef.current}/`;
            if (cleanHref === currentPath) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              router.push(cleanHref);
            }
          }
          return { hit: true, rect };
        }
      }

      // If user clicks a text input, textarea, or select on the 3D paper texture,
      // open the live interactive readable HTML Paper view so typing, caret, dropdowns,
      // and mobile virtual keyboards work natively with zero friction!
      const tag = matched.node.tagName.toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setFallbackMode(true);
        return { hit: true, rect };
      }

      // Otherwise trigger the real button / interactive control and force a fast recapture
      matched.node.click();
      requestAnimationFrame(() => captureWebsiteTiles(true, true));
      return { hit: true, rect };
    },
    [captureWebsiteTiles, router, syncInteractiveRects],
  );

  const bg = dark ? "#08090B" : "#F7F7F5";

  // Accessible / WebGL-fallback standard interactive HTML Paper view
  if (fallbackMode) {
    return (
      <div
        className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-300"
        style={{ backgroundColor: bg, color: dark ? "#F5F5F5" : "#151515" }}
      >
        <BrandBackdrop dark={dark} />
        <main className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <Paper
            as="article"
            stock="paper"
            edge={{ top: "torn" }}
            tilt={false}
            seed="tbc-fallback-paper"
            className="w-full overflow-x-clip px-6 pt-8 pb-14 sm:px-10"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span>// readable mode — {pathname === "/" ? "home" : pathname.slice(1)}</span>
              <div className="flex items-center gap-2">
                <Badge tone="grass">{BRAND.availability}</Badge>
                <Button size="sm" variant="outline" onClick={() => setFallbackMode(false)}>
                  Try 3D Printer
                </Button>
              </div>
            </div>
            <header className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-dashed border-ink/20 py-4">
              <Link href="/" className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] uppercase text-ink">
                <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: dark ? "#A5B4FC" : "#565DE8" }} />
                <span>{BRAND.name}</span>
              </Link>
              <nav className="flex flex-wrap items-center gap-1" aria-label="Primary">
                {NAV_LINKS.map((item) => (
                  <Button key={item.href} asChild variant={pathname === item.href ? "secondary" : "ghost"} size="sm">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
                  <Icon name={dark ? "sun" : "moon"} size={17} />
                </Button>
                <Button asChild size="sm">
                  <Link href="/contact">Let&apos;s Talk</Link>
                </Button>
              </div>
            </header>
            {children}
          </Paper>
        </main>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-300"
      style={{
        backgroundColor: bg,
        color: dark ? "#F5F5F5" : "#151515",
      }}
    >
      {/* Full-viewport scribbled editorial backdrop lying behind the 3D printer & paper */}
      <BrandBackdrop dark={dark} />

      {/* Normalized scroll track driving physical 3D paper extension & retraction */}
      <div
        aria-hidden="true"
        className="w-full pointer-events-none"
        style={{ height: `${Math.max(2200, docHeightPx + 400)}px` }}
      />

      {/* Full-viewport interactive Three.js 3D Printer + Tiled Textured 3D Paper */}
      <Printer3D
        hasStarted={hasStarted}
        isPrinting={isPrinting}
        dark={dark}
        onTogglePrint={handleTogglePrint}
        scrollProgressRef={scrollProgressRef}
        docHeightPx={docHeightPx}
        docWidthPx={cfg.widthPx}
        tiles={tiles}
        isCapturing={isCapturing}
        onPaperPointer={handlePaperPointer}
        touchRotateMode={touchRotateMode}
        onWebGLUnavailable={() => setFallbackMode(true)}
      />

      {/* Keyboard-accessible trigger synced to the 3D power button + Readable Mode toggle */}
      <div className="fixed top-3 left-3 z-30 flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={handleTogglePrint}
          className="sr-only focus:not-sr-only focus:relative"
        >
          {!hasStarted ? "Start Printing Website" : isPrinting ? "Pause Printing" : "Resume Printing"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setFallbackMode(true)}
          className="sr-only focus:not-sr-only focus:relative"
        >
          Switch to Readable Mode
        </Button>
      </div>

      {/*
        OFF-SCREEN REAL WEBSITE DOM (Single source of truth for texture capture + UV clicks + screen readers).
        aria-hidden removed so semantic headings, links, buttons, and landmarks remain accessible.
      */}
      <div
        className="pointer-events-none fixed top-0 overflow-visible"
        style={{
          left: "-10000px",
          width: `${cfg.widthPx}px`,
          zIndex: -1,
        }}
      >
        <div ref={sourceRef} style={{ width: `${cfg.widthPx}px` }}>
          <Paper
            as="article"
            stock="paper"
            edge={{ top: "torn" }}
            tilt={false}
            seed="tbc-continuous-textured-sheet"
            className={`relative w-full overflow-x-clip ${
              cfg.tier === "mobile" ? "px-5 pt-8 pb-12" : "px-8 pt-10 pb-14"
            }`}
          >
            {/* Perforation metadata line */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span>// printed edition — {pathname === "/" ? "home" : pathname.slice(1)}</span>
              <Badge tone="grass">{BRAND.availability}</Badge>
            </div>

            {/* Printed Header directly ON TOP OF THE PAPER */}
            <header className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-dashed border-ink/20 py-4">
              <Link
                href="/"
                className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] uppercase text-ink"
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: dark ? "#A5B4FC" : "#565DE8" }}
                />
                <span>{BRAND.name}</span>
              </Link>

              <nav className="flex flex-wrap items-center gap-1" aria-label="Primary">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Button
                      key={item.href}
                      asChild
                      variant={active ? "secondary" : "ghost"}
                      size="sm"
                    >
                      <Link href={item.href}>{item.label}</Link>
                    </Button>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                >
                  <Icon name={dark ? "sun" : "moon"} size={17} />
                </Button>

                <Button asChild size="sm">
                  <Link href="/contact">Let&apos;s Talk</Link>
                </Button>
              </div>
            </header>

            {children}
          </Paper>
        </div>
      </div>

      {/* Compact mobile/tablet gesture toggle pinned top-right (keeps 3D printer 100% unobstructed) */}
      <div className="fixed top-3 right-3 z-30 md:hidden">
        <Button
          size="sm"
          variant={touchRotateMode ? "default" : "outline"}
          onClick={() => setTouchRotateMode((v) => !v)}
          aria-pressed={touchRotateMode}
        >
          <Icon name={touchRotateMode ? "rotate-ccw" : "hand"} size={14} />
          {touchRotateMode ? "Rotate On" : "Scroll Mode"}
        </Button>
      </div>

      {/* Subtle status bar with screen-reader live updates */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-2 left-0 right-0 z-30 flex items-center justify-center px-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] opacity-65"
      >
        <span>
          {!hasStarted
            ? "Click the 3D power button to print the website · Drag to rotate"
            : isCapturing
              ? "Rendering printed texture…"
              : isPrinting
                ? `Printing ${pct}% · tap power button to pause`
                : `Printed ${pct}% · Scroll to print · Click 3D power button · ${
                    touchRotateMode ? "Drag to rotate" : "Drag to rotate (desktop)"
                  }`}
        </span>
      </div>
    </div>
  );
}
