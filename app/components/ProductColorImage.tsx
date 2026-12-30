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
} from "@/app/lib/colors";

export type ColorSizeOption = { key: string; label: string };

// 2026-09-29 増澤さん指示: 商品詳細ページでも色を選ぶと写真がその色に切り替わるように
// 2026-11-01 広告・SEO 案、増澤さん承認（17:04 JST）: defaultImage は色を選ぶ前（color === null）だけ。選んだあとは従来の色写真。
// 2026-12-14: 追加の6色は色のイメージ写真。選んだときだけ注記を出す。
// 2026-12-28: HEX POT は LEAN S の8色のみ。Mサイズ選択UIは出さない。色切替は支柱付きセット写真。
export default function ProductColorImage({ slug, name, colors, defaultImage, colorSizes }: { slug: string; name: string; colors: ColorKey[]; initial: ColorKey; defaultImage?: string; colorSizes?: ColorSizeOption[] }) {
  const leanOnly = slug === "hexpot-lean" || slug === "hexpot-lean-pole2";
  const [color, setColor] = useState<ColorKey | null>(null);
  const [sizeKey, setSizeKey] = useState(colorSizes?.[0]?.key ?? "m");
  const sizeLabel = colorSizes?.find((s) => s.key === sizeKey)?.label;
  const showSize = Boolean(!leanOnly && colorSizes && colorSizes.length > 1 && color && isPlaSixColor(color));
  const activeColors = leanOnly ? soldColorsForSize(slug) : colors;
  const src = color === null ? (defaultImage ?? shownImage(slug, null)) : sizedProductImage(slug, color, leanOnly ? "s" : (showSize ? sizeKey : "m"));
  const selectedLabel = leanOnly ? leanSizeColorLabel(color) : colorLabel(color);
  const altBase = color ? `${name}（${selectedLabel}）` : shownProductAlt(slug, name, null);
  const alt = [
    altBase,
    showSize && sizeLabel ? sizeLabel : "",
    !leanOnly && isPlaSixColor(color) ? "写真は色のイメージです" : "",
  ].filter(Boolean).join("・");
  const buttonDefs = leanOnly
    ? LEAN_S_COLOR_DEFS
    : ALL_COLOR_DEFS.filter((c) => colors.includes(c.key));
  return (
    <div>
      <div className="relative aspect-square bg-[#fbfbfb]">
        <Image src={src} alt={alt} fill priority className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      {activeColors.length > 1 && (
        <div className="mt-5 flex flex-col items-center gap-3">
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
          {showSize && colorSizes && (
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
          {!leanOnly && isPlaSixColor(color) && (
            <p className="text-[11px] tracking-[0.12em] text-gray-500">写真は色のイメージです</p>
          )}
        </div>
      )}
    </div>
  );
}
