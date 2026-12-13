import Image from "next/image";
import Link from "next/link";
import { yen, type Product } from "@/app/lib/products";

export type GuideLeadOfferItem = {
  product: Product;
  /** 既存の /go/base 中継。UTM は中継先で utm_source=zukeplants_guide になる */
  baseHref: string;
  soldOutHref: string;
};

/** 「樹脂版」「アイアン」が行の途中で割れないように、素材の前で改行する */
function offerName(name: string) {
  const matched = name.match(/^(.*) (樹脂版|アイアン)$/);
  if (!matched) return name;
  return (
    <>
      {matched[1]}
      <br />
      {matched[2]}
    </>
  );
}

/**
 * ガイド導入文の直後に出す購入カード。
 * 商品名・価格・画像は products.ts から渡す（金額はここに書かない）。
 */
export default function GuideLeadOffers({ items }: { items: GuideLeadOfferItem[] }) {
  if (items.length === 0) return null;

  return (
    <aside aria-label="この記事の支柱" className="mt-8 border border-gray-100 bg-[#fafafa]">
      <p className="border-b border-gray-100 px-4 py-2.5 text-[11px] tracking-[0.16em] text-gray-500">
        この記事の支柱
      </p>
      <ul className="sm:grid sm:grid-cols-2">
        {items.map(({ product: p, baseHref, soldOutHref }, i) => (
          <li
            key={p.slug}
            className={`px-4 py-3.5 ${i > 0 ? "border-t border-gray-100 sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-gray-100" : ""}`}
          >
            <Link href={`/products/${p.slug}`} className="group flex gap-3">
              <Image
                src={p.image}
                alt=""
                width={56}
                height={56}
                loading="eager"
                className="h-14 w-14 shrink-0 bg-white object-contain"
              />
              <span className="min-w-0">
                <span className="block text-[13px] leading-snug text-[#222] group-hover:opacity-70">{offerName(p.name)}</span>
                <span className="mt-1 block text-[15px] font-bold tabular-nums text-[#222]">
                  {yen(p.price)}
                  <span className="ml-1.5 text-[11px] font-normal text-gray-500">税込</span>
                </span>
              </span>
            </Link>
            {!p.soldOut && p.stockNote && (
              <p className="mt-2 text-[12px] leading-relaxed text-gray-500">{p.stockNote}</p>
            )}
            <div className="mt-3 flex items-stretch gap-2">
              {p.soldOut ? (
                <Link
                  href={soldOutHref}
                  className="flex min-h-11 flex-1 items-center justify-center bg-gray-500 px-3 text-center text-[12px] tracking-[0.1em] text-white hover:opacity-85 transition-opacity"
                >
                  いま買えるものを見る
                </Link>
              ) : (
                <a
                  href={baseHref}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label={`${p.name}をBASEで購入する`}
                  className="flex min-h-11 flex-1 items-center justify-center bg-[#222] px-3 text-center text-[12px] tracking-[0.1em] text-white hover:opacity-85 transition-opacity"
                >
                  BASEで購入する
                </a>
              )}
              <Link
                href={`/products/${p.slug}`}
                aria-label={`${p.name}の商品詳細`}
                className="flex min-h-11 shrink-0 items-center px-2 text-[12px] text-gray-600 underline underline-offset-4 decoration-gray-300 hover:text-[#222]"
              >
                商品詳細
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
