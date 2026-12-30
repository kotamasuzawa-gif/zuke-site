import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import { publicProducts, CATEGORIES, yen, groupByMaterial, type Product } from "@/app/lib/products";
import CollectionNav from "@/app/components/CollectionNav";
import ProductColorGrid from "@/app/components/ProductColorGrid";
import HexpotLeanPromo from "@/app/components/HexpotLeanPromo";
import { HEXPOT_LEAN_POLE2_LINK, HEXPOT_LEAN_POLE2_LP } from "@/app/lib/hexpotLeanLp";
import { SITE, OG_BASE, jsonLdHtml } from "@/app/lib/seo";

const PRODUCTS_PAGE_GROUPS = ["pole", "pot", "climb", "hanging", "tool"] as const;

// 2026-09-29 SEO R4: 「全4型・素材はアイアンのみ・¥770から」の旧文言が、実際の13商品（樹脂の支柱・鉢・パーツ・花瓶）と
// 矛盾していたため修正。title も支柱カテゴリページと取り合わないよう、鉢・花瓶を含む全商品一覧として付け直した。
export const metadata: Metadata = {
  title: "PLANTS POLE 全商品一覧｜園芸支柱・HEX POT",
  description:
    "ZUKE の PLANTS POLE 全商品一覧。アイアンスチール製の園芸支柱4型、3Dプリント樹脂版の支柱、HEX POT LEAN S 支柱セット（3つの六角形・1,680円、2つの六角形・1,580円）。モンステラ・ポトス・ホヤ・亀甲竜などの観葉植物に。",
  alternates: { canonical: "/products" },
  openGraph: {
    ...OG_BASE,
    title: "PLANTS POLE 商品一覧｜ZUKE",
    description: "観葉植物をインテリアに馴染むように仕立てる園芸支柱と、HEX POT LEAN S 支柱セット（3つの六角形・1,680円、2つの六角形・1,580円）。",
    url: "/products",
    // 2026-10-11 design/SEO(#7916): 汎用 og.jpg だったので商品一覧専用のカード型OGに
    images: [{ url: "/og/og-products.jpg", width: 1200, height: 630, alt: "PLANTS POLE 全商品一覧｜園芸支柱・HEX POT" }],
  },
};

// 2026-10-31 SEO: 一覧に ItemList を追加（Product の詳細は各商品ページの JSON-LD が正）
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE },
        { "@type": "ListItem", position: 2, name: "商品一覧", item: `${SITE}/products` },
      ],
    },
    {
      "@type": "ItemList",
      name: "PLANTS POLE 全商品一覧",
      itemListElement: publicProducts().map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE}/products/${p.slug}`,
        name: p.fullName,
      })),
    },
  ],
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white text-[#222] flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <SiteHeader />
      <main className="flex-1 max-w-5xl mx-auto px-6 w-full pt-14 md:pt-20">
        <nav aria-label="パンくず" className="text-xs text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#222]">ホーム</Link>
          <span>/</span>
          <span className="text-[#222]">商品一覧</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold leading-relaxed">
          PLANTS POLE 商品一覧
        </h1>
        <p className="mt-4 text-[15px] leading-loose text-gray-700 max-w-2xl">
          ZUKE の PLANTS POLE は、&ldquo;魅せる&rdquo;園芸支柱です。植物を支えるという実用性に、六角形のデザインを加えました。
          アイアン支柱はアイアンスチール製で、高さ約19.5cm の小鉢向けから約39cm の主役サイズまで4型。ほかに、樹脂を3Dプリントした支柱と、HEX POT LEAN S 支柱セット（3つの六角形・1,680円、2つの六角形・1,580円。いずれも税込）を展開しています。
          モンステラ・ポトス・ホヤ・亀甲竜など蔓性の観葉植物を、インテリアグリーンとして美しく仕立てられます。
        </p>

        <div className="mt-8">
          <HexpotLeanPromo
            layout="banner"
            heading="鉢も支柱もこれひとつで。HEX POT LEAN S 支柱セット（差込口付き）"
            body="内側の差し込み口に支柱を差して使えます。全8色、1,680円（税込）。"
            button="詳細・サイズを見る"
            extraLink={{ href: HEXPOT_LEAN_POLE2_LP, label: HEXPOT_LEAN_POLE2_LINK }}
          />
        </div>

        <div className="mt-10"><CollectionNav potFirst /></div>

        {/* 2026-09-26 増澤さん指示: 全商品一覧も見出しでカテゴリ分け（支柱はアイアン→樹脂の順）。色切替は一覧の直上に1つ */}
        {/* 2026-12-29: 鉢・セットを支柱の直後へ上げ、対象セットのカードを見つけやすくする */}
        {/* 2026-12-30 オーナー承認: 支柱は「アイアン」「樹脂（カラー）」の見出しで分ける。各素材の中の並びは従来どおり */}
        <div className="mt-14">
          <ProductColorGrid
            groups={PRODUCTS_PAGE_GROUPS.map((key) => CATEGORIES.find((c) => c.key === key)!)
              .map((c) => {
              const toItem = (p: Product) => ({ slug: p.slug, name: p.name, fullName: p.fullName, price: yen(p.price), sub: p.kind === "iron" ? "アイアン" : "樹脂", isNew: p.isNew, soldOut: p.soldOut, href: `/products/${p.slug}` });
              const items = publicProducts().filter((p) => p.category === c.key);
              const grouped = c.key === "pole" ? groupByMaterial(items) : [];
              return {
              key: c.key,
              title: c.label,
              moreHref: `/collections/${c.key}`,
              items: items.map(toItem),
              subgroups: grouped.length > 1
                ? grouped.map((g) => ({ key: `${c.key}-${g.kind}`, title: g.label, items: g.items.map(toItem) }))
                : undefined,
              };
            }).filter((g) => g.items.length > 0)}
          />
        </div>

        <p className="mt-12 text-[13px] text-gray-500">
          ※ 価格は税込。送料は地域・サイズにより ¥940〜（ヤマト宅急便）、¥5,500以上のご注文で国内送料無料です（BASE 本店の記載に準じます）。
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
