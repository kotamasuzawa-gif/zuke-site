"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ALL_COLOR_DEFS,
  LEAN_S_COLOR_DEFS,
  type ColorKey,
  shownImage,
  colorLabel,
  shownProductAlt,
  isPlaSixColor,
  sizedProductImage,
  soldColorsForSize,
  leanSizeColorLabel,
  mapLeanColorForSize,
} from "@/app/lib/colors";

export type ColorSizeOption = { key: string; label: string };

// 2026-09-29 増澤さん指示: 商品詳細ページでも色を選ぶと写真がその色に切り替わるように
// 2026-11-01 広告・SEO 案、増澤さん承認（17:04 JST）: defaultImage は色を選ぶ前（color === null）だけ。選んだあとは従来の色写真。
// 2026-12-14: 追加の6色は色のイメージ写真。選んだときだけ注記を出す。HEX POT の追加6色だけ M/S をここで切り替える。
// HEX POT の従来色は商品ごとに soldColors の順（ホワイトマーブルをブラックより先に出す商品がある）。他商品は今までどおり ALL_COLOR_DEFS の順。
// 2026-12-28: LEAN はサイズで色名が違う。S はホワイト／ライトグレー、M はホワイトマーブル／半透明ライトブルー。
const HEXPOT_BUTTON_ORDER = new Set(["hexpot-bold", "hexpot-lean"]);
export default function ProductColorImage({ slug, name, colors, defaultImage, colorSizes }: { slug: string; name: string; colors: ColorKey[]; initial: ColorKey; defaultImage?: string; colorSizes?: ColorSizeOption[] }) {
  const leanSizes = slug === "hexpot-lean" && Boolean(colorSizes && colorSizes.length > 1);
  const [color, setColor] = useState<ColorKey | null>(null);
  const [sizeKey, setSizeKey] = useState(leanSizes ? "s" : (colorSizes?.[0]?.key ?? "m"));
  const sizeLabel = colorSizes?.find((s) => s.key === sizeKey)?.label;
  // LEAN は従来色も M/S で写真と色名が違う。BOLD の従来色はこれまでどおりサイズ切替なし。
  const showSize = Boolean(colorSizes && colorSizes.length > 1 && (leanSizes || (color && isPlaSixColor(color))));
  const activeColors = leanSizes ? soldColorsForSize(slug, sizeKey) : colors;
  const src = color === null ? (defaultImage ?? shownImage(slug, null)) : sizedProductImage(slug, color, showSize ? sizeKey : "m");
  const selectedLabel = leanSizes ? leanSizeColorLabel(color, sizeKey) : colorLabel(color);
  // 一覧用の hasColorPhoto は HEX POT の従来色を「写真なし」にしている。商品ページで選んだ色名は alt に残す。
  const altBase = color ? `${name}（${selectedLabel}）` : shownProductAlt(slug, name, null);
  const alt = [
    altBase,
    showSize && sizeLabel ? sizeLabel : "",
    isPlaSixColor(color) ? "写真は色のイメージです" : "",
  ].filter(Boolean).join("・");
  const buttonDefs = leanSizes
    ? (sizeKey === "s" ? LEAN_S_COLOR_DEFS : activeColors.flatMap((key) => {
        const def = ALL_COLOR_DEFS.find((c) => c.key === key);
        return def ? [def] : [];
      }))
    : HEXPOT_BUTTON_ORDER.has(slug)
      ? colors.flatMap((key) => {
          const def = ALL_COLOR_DEFS.find((c) => c.key === key);
          return def ? [def] : [];
        })
      : ALL_COLOR_DEFS.filter((c) => colors.includes(c.key));
  const changeSize = (nextSize: string) => {
    setSizeKey(nextSize);
    if (leanSizes && color) setColor(mapLeanColorForSize(color, nextSize));
  };
  return (
    <div>
      <div className="relative aspect-square bg-[#fbfbfb]">
        <Image src={src} alt={alt} fill priority className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      {activeColors.length > 1 && (
        <div className="mt-5 flex flex-col items-center gap-3">
          {leanSizes && colorSizes && (
            <div role="radiogroup" aria-label="サイズを選ぶ" className="flex items-center gap-2">
              {colorSizes.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="radio"
                  aria-checked={sizeKey === s.key}
                  onClick={() => changeSize(s.key)}
                  className={`px-3 py-1 text-[11px] tracking-[0.14em] border ${sizeKey === s.key ? "border-[#222] text-[#222]" : "border-gray-300 text-gray-500 hover:border-gray-400"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
          <div role="radiogroup" aria-label="カラーを選ぶ" className="flex w-full max-w-sm flex-wrap items-center justify-center gap-3">
            {buttonDefs.map((c) => (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={color === c.key}
                aria-label={c.label}
                onClick={() => setColor(c.key)}
                className={`w-7 h-7 rounded-full border transition-all ${color === c.key ? "border-[#222] ring-1 ring-[#222] ring-offset-2" : "border-gray-300 hover:border-gray-400"}`}
                style={{ backgroundColor: c.swatch }}
              />
            ))}
          </div>
          <p className="text-[11px] tracking-[0.15em] text-gray-500">{color ? selectedLabel : "色を選ぶと写真が切り替わります"}</p>
          {showSize && !leanSizes && colorSizes && (
            <div role="radiogroup" aria-label="サイズを選ぶ" className="flex items-center gap-2">
              {colorSizes.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="radio"
                  aria-checked={sizeKey === s.key}
                  onClick={() => setSizeKey(s.key)}
                  className={`px-3 py-1 text-[11px] tracking-[0.14em] border ${sizeKey === s.key ? "border-[#222] text-[#222]" : "border-gray-300 text-gray-500 hover:border-gray-400"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
          {isPlaSixColor(color) && (
            <p className="text-[11px] tracking-[0.12em] text-gray-500">写真は色のイメージです</p>
          )}
        </div>
      )}
    </div>
  );
}
