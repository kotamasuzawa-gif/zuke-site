"use client";

// 2026-08-21 増澤さん指示: BASEショップ(zukeplants.base.shop)のホームと同じ見た目に。
// 構成: ヘッダー(ハンバーガー/ZUKE/検索/カート) + 六角ロゴ + 商品グリッド + SNS + © ZUKE
import Image from "next/image";
import ShokuyokuAppBanner from "./ShokuyokuAppBanner";
import { MembersDiscountBand } from "./MembersDiscountBand";
import { PRODUCTS, publicProducts, HOME_FEATURED_SLUGS, yen, withUtm, groupByMaterial } from "@/app/lib/products";
import { GUIDES } from "@/app/lib/guides";
import Link from "next/link";
import PlantFinder from "@/app/components/PlantFinder";
import { HEXPOT_LEAN_LP, HEXPOT_LEAN_POLE2_LP } from "@/app/lib/hexpotLeanLp";
import { shownImageFor, shownProductAlt } from "@/app/lib/colors";
import { useState, useEffect } from "react";
import { CATEGORY_VIDEOS } from "@/app/lib/videos";
import { WHOLESALE_MAILTO } from "@/app/lib/contact";

const SHOP = "https://shop.zukeplants.com";

// 2026-09-26 増澤さん指示「LPとBASEの商品を紐づける／並び順もBASEを正に」: products.ts（BASE順・baseUrl）から生成
// 2026-10-14 増澤さん「人気なものは上に・数も絞る」: ホームは HOME_FEATURED_SLUGS の8点のみ（全商品は /products へ）
const products = HOME_FEATURED_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean).map((p) => ({ name: p.fullName, price: yen(p.price), slug: p.slug, kind: p.kind, isNew: p.isNew, url: withUtm(p.baseUrl) }));
// 2026-12-30 オーナー承認: アイアンと樹脂を交互に混ぜず、素材ごとにまとめる。各素材の中は HOME_FEATURED_SLUGS の並びを保つ
const productGroups = groupByMaterial(products);

export default function BaseClone({ showLifestyle = false }: { showLifestyle?: boolean }) {
  const [open, setOpen] = useState(false);
  // 2026-10-18 増澤さん「トップの動画は各カテゴリの動画をランダムに」: 初回描画はハンギング動画（SSRと一致させる）→ 表示後にランダムで差し替え
  const [hero, setHero] = useState(CATEGORY_VIDEOS.hanging);
  useEffect(() => {
    const videos = Object.values(CATEGORY_VIDEOS);
    const next = videos[Math.floor(Math.random() * videos.length)];
    const timer = window.setTimeout(() => setHero(next), 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full min-w-0 bg-white text-[#222] flex flex-col">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-white">
        <div className="h-16 md:h-20 px-4 md:px-8 flex items-center justify-between">
          <button aria-label="メニュー" aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 -ml-2">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-xl md:text-2xl font-bold tracking-[0.25em] text-[#222]">ZUKE</Link>
          <div className="flex items-center gap-4">
            <a href={withUtm(SHOP)} aria-label="検索" className="p-1">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>
            </a>
            <a href={withUtm(SHOP)} aria-label="カート" className="p-1">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </a>
          </div>
        </div>
        {/* SEO: 旧実装は {open && ...} で閉じている間 DOM から消えており、
            クローラーに内部リンクが1本も見えていなかった。CSSで開閉する方式に変更（見た目は同じ）。 */}
        <nav className={`border-t border-gray-100 bg-white px-6 py-6 ${open ? "" : "hidden"}`}>
            <ul className="flex flex-col gap-4 text-sm tracking-[0.15em]">
              <li><Link href="/" onClick={() => setOpen(false)}>HOME</Link></li>
              <li><Link href="/products" onClick={() => setOpen(false)}>PRODUCTS</Link></li>
              <li><Link href="/guide" onClick={() => setOpen(false)}>GUIDE</Link></li>
              <li><Link href="/about" onClick={() => setOpen(false)}>ABOUT</Link></li>
              {/* 2026-09-29 増澤さん指示: 卸売の案内への導線（CONTACT は BASE の問い合わせフォームのまま） */}
              <li><Link href="/wholesale" onClick={() => setOpen(false)}>WHOLESALE</Link></li>
              <li><a href="https://thebase.com/inquiry/zukeplants-base-shop" target="_blank" rel="noopener noreferrer">CONTACT</a></li>
            </ul>
            <ul className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-2 text-xs text-gray-500">
              <li><a href={`${SHOP}/privacy`} target="_blank" rel="noopener noreferrer">・プライバシーポリシー</a></li>
              <li><a href={`${SHOP}/law`} target="_blank" rel="noopener noreferrer">・特定商取引法に基づく表記</a></li>
            </ul>
        </nav>
      </header>

      <main className="flex-1 min-w-0">
        {/* 商品動画（2026-09-24 増澤さん要望: 横動画をヘッダー下に）。自動再生・無音・ループ */}
        <section aria-label="PLANTS POLE の商品ムービー" className="w-full bg-white">
          <video
            className="w-full h-auto block"
            key={hero.src}
            src={hero.src}
            poster={hero.poster}
            autoPlay muted loop playsInline preload="metadata"
            aria-label={hero.label}
          />
          {hero.caption && (
            <p className="px-4 md:px-8 pt-3 text-[13px] leading-relaxed text-gray-500">{hero.caption}</p>
          )}
        </section>
        {/* 六角ロゴ。SEO: ページに h1 が1つも無かったため、見た目を変えずにロゴを h1 にした */}
        {/* 2026-09-24 増澤さん指示: ロゴ画像はホームから外し、動画冒頭に移動。h1 は SEO のため sr-only で維持 */}
        <h1 className="sr-only">
          ZUKE｜インテリアに馴染む園芸支柱 PLANTS POLE — 観葉植物・インテリアグリーンを魅せる支柱
        </h1>

        {/* 商品グリッド。2026-12-14: 動画直下の横送りスライダーと、その下の色の丸を外した。
            商品写真は色を選ぶ前の1枚目。動画とのあいだは、詰めすぎない程度の余白だけ残す */}
        <section aria-label="商品一覧" className="px-4 md:px-8 max-w-5xl mx-auto pt-10 pb-20 md:pt-14">
          <div className="flex flex-col gap-14">
            {productGroups.map((g) => (
              <div key={g.kind}>
                <h2 className="text-lg md:text-xl font-bold tracking-[0.1em] border-b border-[#e5e5e0] pb-3 mb-8">{g.label}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                  {g.items.map((p) => {
                    const card = (
                      <>
                        <div className="relative aspect-square bg-[#fbfbfb] overflow-hidden">
                          {/* 2026-10-10 EC店長#7597: その商品に扱いの無い色はBASEの1枚目＋色名なしのalt（colors.ts の soldColors 準拠） */}
                          <Image
                            src={shownImageFor(p.slug, null)}
                            alt={shownProductAlt(p.slug, p.name, null)}
                            fill
                            className="object-contain group-hover:opacity-90 transition-opacity"
                            sizes="(max-width: 1024px) 50vw, 25vw"
                          />
                          {p.isNew && <span className="absolute top-2 left-2 bg-[#222] text-white text-[10px] font-bold tracking-[0.15em] px-2 py-0.5">NEW</span>}
                        </div>
                        <p className="mt-4 text-[15px] leading-relaxed text-[#222] line-clamp-2">{p.name}</p>
                        <p className="mt-2 text-[15px] font-bold">{p.price}</p>
                      </>
                    );
                    // 対象セットは、比較の前に詳細を読めるよう商品LPへ送る。ほかのカードは従来どおり BASE。
                    return p.slug === "hexpot-lean" || p.slug === "hexpot-lean-pole2" ? (
                      <Link key={p.slug} href={p.slug === "hexpot-lean-pole2" ? HEXPOT_LEAN_POLE2_LP : HEXPOT_LEAN_LP} className="block group">{card}</Link>
                    ) : (
                      <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="block group">{card}</a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/products" className="inline-block border border-[#222] px-10 py-3 text-[13px] tracking-[0.15em] text-[#222] hover:bg-[#222] hover:text-white transition-colors">
              すべての商品を見る
            </Link>
          </div>
        </section>

        {/* 商品一覧のすぐ下。メンバーズの5%オフ案内。コードはアプリ内のみ */}
        <MembersDiscountBand />

        {/* 探し方の導線（2026-09-26 増澤さん指示: 素材→カテゴリ）
            2026-10-18 増澤さん指示: 答えるたびに枝分かれする診断（PlantFinder）に置き換え。
            2026-12-02 増澤さん指示: 商品一覧のすぐ下。アンカーは付けていない */}
        <section aria-label="探し方" className="px-4 md:px-8 max-w-3xl mx-auto pt-16 pb-16">
          <PlantFinder />
        </section>
      </main>

      {/* SEO: 本文テキストと内部リンクがゼロだったため、BASE準拠の見た目を保ったまま
          最小限のブランド文とサイト内リンクを追加（2026-08-22） */}
      <section className="px-6 pb-16 max-w-5xl mx-auto text-center">
        <h2 className="text-[15px] font-bold tracking-[0.1em]">&ldquo;魅せる&rdquo;園芸支柱 PLANTS POLE</h2>

        {/* 2026-08-22 増澤さん指定のライフスタイル写真。
            横型写真なので横コンテナで扱う（縦型を横コンテナに入れない: mistakes 2026-05-21）。
            showLifestyle は page.tsx が public/ の実ファイル有無を見て渡す＝画像未配置なら表示しない。
            2026-12-14: ホームの色切り替えを外したので、黒の写真のまま */}
        {showLifestyle && (
          <div className="mt-8 relative w-full max-w-lg mx-auto aspect-square overflow-hidden bg-[#f5f4f2]">
            <Image
              src="/lifestyle-hex-black.jpg"
              alt="コンクリート壁の棚に飾った PLANTS POLE（ブラック）と蔓性の観葉植物。六角形の影が壁に映るインテリアグリーンの実例"
              fill
              sizes="(max-width: 640px) 100vw, 512px"
              className="object-cover"
            />
          </div>
        )}

        <p className="mt-7 max-w-2xl mx-auto text-[13px] leading-loose text-gray-600">
          ZUKE は「インテリアに馴染む」「生活に馴染む」をコンセプトにした園芸支柱ブランドです。
          モンステラやポトスなど蔓性の観葉植物を、垂らしたままにせず立ち上げて仕立てる。
          {/* 2026-09-29 SEO R4: 「アイアンのみ・4型」の旧文言を、3Dプリントの樹脂製品を含む現在のラインナップに合わせた */}
          アイアンスチールと3Dプリント樹脂の六角形が、家具や部屋の景観に溶け込みながら植物を支えます。
          アイアン支柱は高さ約19.5cm の小鉢向けから約39cm の主役サイズまで4型。HEX POT LEAN S の支柱セットは、3つの六角形（1,680円）と2つの六角形（1,580円）から選べます。
        </p>
        <nav aria-label="サイト内リンク" className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[13px] tracking-[0.1em]">
          <Link href="/products" className="hover:opacity-60">商品一覧</Link>
          <Link href="/guide" className="hover:opacity-60">インテリアグリーンのガイド</Link>
          <Link href="/about" className="hover:opacity-60">ブランドについて</Link>
          <Link href="/wholesale" className="hover:opacity-60">卸売のご案内</Link>
        </nav>

        {/* 2026-09-30 SEO R5: GSC で全36URL中インデックス9件。ガイド・商品ページがホームから2クリック以上で
            クローラーに届きにくかったため、全ガイドと商品LPページへのテキストリンクをホームに置く */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 text-left max-w-3xl mx-auto">
          <nav aria-label="ガイド記事">
            <p className="text-[11px] tracking-[0.2em] text-gray-500">GUIDE</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13px] leading-relaxed">
              {GUIDES.map((g) => (
                <li key={g.slug}><Link href={`/guide/${g.slug}`} className="hover:opacity-60">{g.metaTitle}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="商品ページ">
            <p className="text-[11px] tracking-[0.2em] text-gray-500">PRODUCTS</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13px] leading-relaxed">
              {publicProducts().map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:opacity-60">{p.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 2026-09-29 増澤さん指示「卸売用の案内、ボタンなどもLPに設置して。メールが問い合わせ」。
          HomeFaq は footer の後ろに描画されるため、LP 内（footer の直前）に置く。掛け率・卸価格は載せない */}
      <section aria-labelledby="wholesale-heading" className="px-6 py-14 border-t border-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[11px] tracking-[0.2em] text-gray-500">FOR SHOPS</p>
          <h2 id="wholesale-heading" className="mt-3 text-[15px] font-bold tracking-[0.1em]">販売店さまへ｜卸売のご案内</h2>
          <p className="mt-5 text-[13px] leading-loose text-gray-600">
            {"園芸店・植物店・インテリアショップ・雑貨店さま向けに、PLANTS POLE の卸売を行っています。鉄製品、上り棒セット、六角形ハンギング鉢、ソイルスティック、ミニ土入れスコップは1商品10本から。樹脂の支柱「2つの六角形」「3つの六角形」は1回のご注文で合計30本から（種類・色の組み合わせ自由）。お取引条件は、お取引要綱としてメールでお送りします。"}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/wholesale"
              className="inline-flex items-center justify-center px-8 py-3 border border-[#222] text-[13px] tracking-[0.15em] hover:bg-[#222] hover:text-white transition-colors"
            >
              卸売のご案内を見る
            </Link>
            <a
              href={WHOLESALE_MAILTO}
              className="inline-flex items-center justify-center px-8 py-3 border border-[#222] bg-[#222] text-white text-[13px] tracking-[0.15em] hover:opacity-85 transition-opacity"
            >
              メールで問い合わせる
            </a>
          </div>
        </div>
      </section>

      <ShokuyokuAppBanner />

      {/* フッター */}
      <footer className="pb-12 pt-8 flex flex-col items-center gap-10">
        <div className="flex items-center gap-8">
          <a href="https://www.instagram.com/zuke.plantspole/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.8" cy="6.2" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://note.com/zuke_plantspole" target="_blank" rel="noopener noreferrer" aria-label="note" className="text-xl font-bold lowercase tracking-tight">n</a>
        </div>
        <p className="text-sm text-[#222]">© ZUKE</p>
      </footer>
    </div>
  );
}
