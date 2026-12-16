"use client";

import { useEffect, useRef, useState } from "react";

/** Dimensions de référence des maquettes (px). */
const MOCKUP_WIDTH = 1440;
const MOCKUP_HEIGHT = 1080;

type MockupFrameProps = {
  /** Adresse affichée dans la barre du navigateur. */
  url: string;
  children: React.ReactNode;
  /** Classes pour le conteneur externe (carte ou page détail). */
  className?: string;
  /** Masque la barre du navigateur. */
  bare?: boolean;
};

/**
 * Cadre « navigateur » qui affiche une maquette 1440×1080 mise à
 * l'échelle du conteneur (ResizeObserver, sans JavaScript de mesure côté
 * rendu serveur).
 */
export function MockupFrame({ url, children, className = "", bare = false }: MockupFrameProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const update = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = box ? Math.min(box.w / MOCKUP_WIDTH, box.h / MOCKUP_HEIGHT) : 0;
  const left = box ? (box.w - MOCKUP_WIDTH * scale) / 2 : 0;
  const top = box ? (box.h - MOCKUP_HEIGHT * scale) / 2 : 0;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_30px_60px_-40px_rgba(11,13,18,0.45)] ${className}`}
    >
      {!bare && (
        <div className="flex h-9 items-center gap-3 border-b border-ink/10 bg-mist px-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span
            className="flex-1 truncate rounded-full bg-paper px-3 py-1 text-center text-[11px] text-ink/60"
            aria-hidden="true"
          >
            {url}
          </span>
        </div>
      )}

      <div
        ref={boxRef}
        className="relative w-full"
        style={{ aspectRatio: `${MOCKUP_WIDTH} / ${MOCKUP_HEIGHT}` }}
        aria-hidden="true"
      >
        <div
          className="absolute origin-top-left"
          style={{
            width: MOCKUP_WIDTH,
            height: MOCKUP_HEIGHT,
            left,
            top,
            transform: `scale(${scale})`,
            visibility: box ? "visible" : "hidden",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
