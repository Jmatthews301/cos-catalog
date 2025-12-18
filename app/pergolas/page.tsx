"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* =====================================================
   PERGOLAS PAGE (mobile-first)
   - Header with logo
   - Snap carousel (3 images)
   - Right-side indicator updates per slide
===================================================== */

export default function PergolasPage() {
  return (
    <main className="min-h-screen bg-[#0b0d10] text-white">
      <Header />
      <section className="px-4 pb-10">
        <ImageCarousel />
      </section>
    </main>
  );
}

/* =====================================================
   HEADER
   - Make the small "PERGOLAS" label WHITE
   - Remove the huge duplicate "Pergolas" word
   - Keep subcategories gray
===================================================== */
function Header() {
  return (
    <header className="px-5 pt-5 pb-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="shrink-0">
              <Image
                src="/images/brand/cos-logo.png"
                alt="Custom Outdoor Structures"
                width={34}
                height={34}
                className="rounded-md"
                priority
              />
            </div>

            {/* Top label (WHITE, all caps) */}
            <div className="text-xs tracking-[0.35em] uppercase text-white/90">
              Pergolas
            </div>
          </div>

          {/* Subcategories (gray) */}
          <div className="mt-2 text-[18px] font-medium text-white/55">
            Motorized <span className="px-2">•</span> Architectural{" "}
            <span className="px-2">•</span> Wood
          </div>
        </div>

        {/* Optional Details button (keep or delete) */}
        <button
          type="button"
          className="shrink-0 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/80"
          onClick={() => alert("Details sheet coming next.")}
        >
          Details
        </button>
      </div>
    </header>
  );
}

/* =====================================================
   CAROUSEL
   - Horizontal scroll + snap
   - Active indicator updates based on scroll position
===================================================== */
function ImageCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const slides = [
    {
      src: "/images/pergolas/pergola-1.jpg",
      title: "Motorized Pergolas",
      subtitle: "Precision louver control",
    },
    {
      src: "/images/pergolas/pergola-2.jpg",
      title: "Motorized Pergolas",
      subtitle: "Rain-ready. Built for comfort.",
    },
    {
      src: "/images/pergolas/pergola-3.jpg",
      title: "Motorized Pergolas",
      subtitle: "Clean lines. Modern shade.",
    },
  ];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const { scrollLeft, clientWidth } = el;
      const idx = Math.round(scrollLeft / clientWidth);
      setActive(Math.max(0, Math.min(slides.length - 1, idx)));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initialize
    return () => el.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  return (
    <div className="relative mx-auto max-w-[560px]">
      {/* Card container */}
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
        {/* Scroller */}
        <div
          ref={scrollerRef}
          className="flex h-[74vh] min-h-[520px] w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scrollbar-hide"
        >
          {slides.map((s, i) => (
            <div key={s.src} className="relative w-full shrink-0 snap-center">
              <ImageCard src={s.src} title={s.title} subtitle={s.subtitle} />
            </div>
          ))}
        </div>

        {/* Indicators (does NOT move, but active bar changes) */}
        <VerticalIndicators count={slides.length} active={active} />
      </div>
    </div>
  );
}

/* =====================================================
   SINGLE IMAGE CARD
   - Make the text smaller (your request)
===================================================== */
function ImageCard({
  src,
  title,
  subtitle,
}: {
  src: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${src})` }}
    >
      {/* Dark gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

      {/* Text (smaller) */}
      <div className="absolute bottom-5 left-5 right-5">
        <div className="text-[11px] uppercase tracking-[0.22em] text-white/70">
          Featured
        </div>
        <h2 className="mt-1 text-[18px] font-semibold leading-tight">
          {title}
        </h2>
        <p className="mt-1 text-[13px] text-white/70">{subtitle}</p>
      </div>
    </div>
  );
}

/* =====================================================
   VERTICAL INDICATORS
   - active bar orange
===================================================== */
function VerticalIndicators({
  count,
  active,
}: {
  count: number;
  active: number;
}) {
  return (
    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <span
            key={i}
            className={[
              "w-[3px] rounded-full transition-all duration-200",
              isActive ? "h-7 bg-[#d7771f]" : "h-4 bg-white/30",
            ].join(" ")}
          />
        );
      })}
    </div>
  );
}
