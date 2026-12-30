"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { type ColorKey, shownImageFor, listingColors, colorLabel, shownProductAlt } from "@/app/lib/colors";

export type GridItem = { slug: string; name: string; fullName: string; price: string; sub?: string; isNew?: boolean; soldOut?: boolean; href: string; external?: boolean };
export type GridSubgroup = { key: string; title: string; items: GridItem[] };
export type GridGroup = { key: string; title?: string; moreHref?: string; items: GridItem[]; subgroups?: GridSubgroup[] };

const groupItems = (g: GridGroup) => (g.subgroups?.length ? g.subgroups.flatMap((s) => s.items) : g.items);

// 2026-09-26 増澤さん指示: 各ページ（商品一覧・カテゴリ）でも色切替できるように。切替は商品一覧の直上に1つだけ置き、
// 見出し付きのグループ（全商品一覧のカテゴリ分け）にも対応
export default function ProductColorGrid({ items, groups }: { items?: GridItem[]; groups?: GridGroup[] }) {
  const [color, setColor] = useState<ColorKey | null>(null);
  const gs: GridGroup[] = groups ?? [{ key: "all", items: items ?? [] }];
  // 2026-09-29 SEO R4: グループ見出し（h2）が無いカテゴリページでは h1 の次がいきなり h3 になっていたため、商品名を h2 に（見た目は同じ）
  // 素材の小見出し（h3）があるときは、商品名を h4 にして見出しの段を飛ばさない
  const NameTag = groups ? (gs.some((g) => g.subgroups?.length) ? "h4" : "h3") : "h2";
  const card = (p: GridItem) => {
    // 2026-10-10 EC店長#7597: その商品に扱いの無い色はBASEの1枚目＋色名なしのalt（colors.ts の soldColors 準拠）
    const label = shownProductAlt(p.slug, p.fullName, color);
    const inner = (
      <>
        <div className="relative aspect-square bg-[#fbfbfb] overflow-hidden">
          <Image src={shownImageFor(p.slug, color)} alt={label} fill className={`object-contain group-hover:opacity-90 transition-opacity${p.soldOut ? " opacity-40" : ""}`} sizes="(max-width: 1024px) 50vw, 25vw" />
          {/* 2026-10-27 SEO: 商品詳細は soldOut を「ただいま品切れです」で出していたが、一覧カードは
              products.ts の soldOut を一切見ておらず、完売品（hex-set-2pcs・hex5）が NEW バッジ付きで
              並んでいた。/collections/pole は GSC 直近28日で 4クリック50表示の入口なので、押す前に分かるようにする。 */}
          {p.soldOut ? (
            <span className="absolute top-2 left-2 bg-gray-500 text-white text-[10px] font-bold tracking-[0.15em] px-2 py-0.5">SOLD OUT</span>
          ) : (
            p.isNew && <span className="absolute top-2 left-2 bg-[#222] text-white text-[10px] font-bold tracking-[0.15em] px-2 py-0.5">NEW</span>
          )}
        </div>
        <NameTag className="mt-4 text-[15px] leading-relaxed line-clamp-2">{p.name}</NameTag>
        {p.sub && <p className="mt-1 text-[13px] text-gray-500">{p.sub}</p>}
        <p className="mt-1 text-[15px] font-bold">{p.price}</p>
        {p.soldOut && <p className="mt-1 text-[12px] text-gray-500">ただいま品切れです（買える行き先はこちら）</p>}
      </>
    );
    return p.external ? (
      <a key={p.slug} href={p.href} target="_blank" rel="noopener noreferrer" className="block group">{inner}</a>
    ) : (
      <Link key={p.slug} href={p.href} className="block group">{inner}</Link>
    );
  };
  return (
    <div>
      <div className="flex flex-col items-center gap-3 pb-10">
        <div role="radiogroup" aria-label="カラーを選ぶ" className="flex items-center gap-3">
          {listingColors(gs.flatMap((g) => groupItems(g).map((i) => i.slug))).map((c) => (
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
        <p className="text-[11px] tracking-[0.15em] text-gray-500">{color ? colorLabel(color) : "色を選ぶと写真が切り替わります"}</p>
      </div>
      <div className="flex flex-col gap-16">
        {gs.map((g) => (
          <section key={g.key} aria-labelledby={g.title ? `grp-${g.key}` : undefined}>
            {g.title && (
              <div className="flex items-baseline justify-between border-b border-[#e5e5e0] pb-3 mb-8">
                <h2 id={`grp-${g.key}`} className="text-lg md:text-xl font-bold tracking-[0.1em]">{g.title}</h2>
                {g.moreHref && <Link href={g.moreHref} className="text-[12px] tracking-[0.15em] text-gray-500 hover:text-[#222]">すべて見る →</Link>}
              </div>
            )}
            {g.subgroups?.length ? (
              <div className="flex flex-col gap-12">
                {g.subgroups.map((s) => (
                  <div key={s.key}>
                    <h3 id={`grp-${s.key}`} className="text-base md:text-lg font-bold tracking-[0.1em] mb-6">{s.title}</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">{s.items.map(card)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">{g.items.map(card)}</div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
