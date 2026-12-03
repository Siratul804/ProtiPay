import type { Ref } from "react";

import { useI18n } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const SIZE = 25;

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 1000;
}

/** Deterministic pseudo-random bit for module (x, y) so SSR and client match. */
function bit(x: number, y: number, seed: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
  return n - Math.floor(n) > 0.5;
}

function inFinder(x: number, y: number) {
  const corners = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];
  return corners.some(([cx, cy]) => x >= cx - 1 && x <= cx + 7 && y >= cy - 1 && y <= cy + 7);
}

/**
 * Decorative QR-style graphic whose pattern is derived from `value`.
 * Placeholder visual, not a scannable code — swap for a real QR encoder when payment URLs exist.
 */
export function QrCodeGraphic({
  value = "protipay",
  className,
  ref,
}: {
  value?: string;
  className?: string;
  ref?: Ref<SVGSVGElement>;
}) {
  const { t } = useI18n();
  const seed = hash(value);
  const modules: string[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!inFinder(x, y) && bit(x, y, seed)) modules.push(`M${x} ${y}h1v1h-1z`);
    }
  }

  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} rx={1} fill="#0b1326" />
      <rect x={x + 1} y={y + 1} width={5} height={5} rx={0.6} fill="#ffffff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.4} fill="#0b1326" />
    </g>
  );

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      shapeRendering="crispEdges"
      className={cn("transition-opacity duration-200", className)}
      role="img"
      aria-label={t("qr.alt")}
    >
      <rect width={SIZE} height={SIZE} fill="#ffffff" />
      <path d={modules.join("")} fill="#0b1326" />
      {finder(0, 0)}
      {finder(SIZE - 7, 0)}
      {finder(0, SIZE - 7)}
    </svg>
  );
}
