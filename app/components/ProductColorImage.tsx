"use client";
import { Fragment, useState } from "react";
import Image from "next/image";
import { ALL_COLOR_DEFS, type ColorKey, shownImage, colorLabel, shownProductAlt, isPlaSixColor, sizedProductImage } from "@/app/lib/colors";

export type ColorSizeOption = { key: string; label: string };

// 2026-09-29 増澤さん指示: 商品詳細ページでも色を選ぶと写真がその色に切り替わるように
// 2026-11-01 広告・SEO 案、増澤さん承認（17:04 JST）: defaultImage は色を選ぶ前（color === null）だけ。選んだあとは従来の色写真。
// 2026-12-14: 追加の6色は色のイメージ写真。選んだときだけ注記を出す。HEX POT の追加6色だけ M/S をここで切り替える。
// HEX POT の従来色は商品ごとに soldColors の順（ホワイトマーブルをブラックより先に出す商品がある）。他商品は今までどおり ALL_COLOR_DEFS の順。
const HEXPOT_BUTTON_ORDER = new Set(["hexpot-bold", "hexpot-lean"]);
// 丸は押しやすさのため 32px を下限にする。間隔は 12px から 6px に詰め、中心間隔は 40px から 38px。
// 1行に必要な幅 = 個数×32 + (個数-1)×6。狭いときは flex の改行で上の行を多く、各行を中央そろえにする。
const SWATCH_PX = 32;
const SWATCH_GAP_PX = 6;
const swatchRowWidth = (count: number) => count * SWATCH_PX + Math.max(0, count - 1) * SWATCH_GAP_PX;
const COLOR_SWATCH_CSS = `
.color-swatches { container-type: inline-size; }
.color-swatch-break { display: none; height: 0; width: 100%; flex-basis: 100%; padding: 0; border: 0; }
${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  .map((count) => `@container (max-width: ${swatchRowWidth(count) - 1}px) { .color-swatch-break[data-count="${count}"] { display: block; } }`)
  .join("\n")}
`;
export default function ProductColorImage({ slug, name, colors, defaultImage, colorSizes }: { slug: string; name: string; colors: ColorKey[]; initial: ColorKey; defaultImage?: string; colorSizes?: ColorSizeOption[] }) {
  const [color, setColor] = useState<ColorKey | null>(null);
  const [sizeKey, setSizeKey] = useState(colorSizes?.[0]?.key ?? "m");
  const sizeLabel = colorSizes?.find((s) => s.key === sizeKey)?.label;
  const showSize = Boolean(color && colorSizes && colorSizes.length > 1 && isPlaSixColor(color));
  const src = color === null ? (defaultImage ?? shownImage(slug, null)) : sizedProductImage(slug, color, showSize ? sizeKey : "m");
  // 一覧用の hasColorPhoto は HEX POT の従来色を「写真なし」にしている。商品ページで選んだ色名は alt に残す。
  const altBase = color ? `${name}（${colorLabel(color)}）` : shownProductAlt(slug, name, null);
  const alt = [
    altBase,
    showSize && sizeLabel ? sizeLabel : "",
    isPlaSixColor(color) ? "写真は色のイメージです" : "",
  ].filter(Boolean).join("・");
  const buttonDefs = HEXPOT_BUTTON_ORDER.has(slug)
    ? colors.flatMap((key) => {
        const def = ALL_COLOR_DEFS.find((c) => c.key === key);
        return def ? [def] : [];
      })
    : ALL_COLOR_DEFS.filter((c) => colors.includes(c.key));
  const breakAt = Math.ceil(buttonDefs.length / 2);
  return (
    <div>
      <style>{COLOR_SWATCH_CSS}</style>
      <div className="relative aspect-square bg-[#fbfbfb]">
        <Image src={src} alt={alt} fill priority className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
      </div>
      {colors.length > 1 && (
        <div className="mt-5 flex flex-col items-center gap-3">
          <div role="radiogroup" aria-label="カラーを選ぶ" className="color-swatches -mx-6 flex w-[calc(100%+3rem)] flex-wrap items-center justify-center gap-x-[6px] gap-y-[6px] md:mx-0 md:w-full md:max-w-sm">
            {buttonDefs.map((c, i) => (
              <Fragment key={c.key}>
                {i === breakAt && (
                  <span aria-hidden="true" data-count={buttonDefs.length} className="color-swatch-break" />
                )}
                <button
                  type="button"
                  role="radio"
                  aria-checked={color === c.key}
                  aria-label={c.label}
                  onClick={() => setColor(c.key)}
                  className={`h-[32px] w-[32px] shrink-0 rounded-full border transition-all ${color === c.key ? "border-[#222] ring-1 ring-[#222] ring-offset-2" : "border-gray-300 hover:border-gray-400"}`}
                  style={{ backgroundColor: c.swatch }}
                />
              </Fragment>
            ))}
          </div>
          <p className="text-[11px] tracking-[0.15em] text-gray-500">{color ? colorLabel(color) : "色を選ぶと写真が切り替わります"}</p>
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
          {isPlaSixColor(color) && (
            <p className="text-[11px] tracking-[0.12em] text-gray-500">写真は色のイメージです</p>
          )}
        </div>
      )}
    </div>
  );
}
