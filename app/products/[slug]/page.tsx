import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import { PRODUCTS, CATEGORIES, PAIRINGS, productBySlug, publicProducts, isPublicProduct, yen, SHIPPING, withUtm, groupByMaterial, sortByMaterial, type CategoryKey } from "@/app/lib/products";
import { GUIDES } from "@/app/lib/guides";
import ProductColorImage from "@/app/components/ProductColorImage";
import { soldColors, soldColorsForSize, colorLabel, productImage, sizedProductImage, baseImage, shownProductAlt, type ColorKey } from "@/app/lib/colors";
import { SITE, OG_BASE, jsonLdHtml } from "@/app/lib/seo";

// 2026-09-29 SEO R4: title の後半を固定の「観葉植物の園芸支柱」にしていたため、花瓶・鉢・留め具のページでも
// 「六角花瓶｜観葉植物の園芸支柱」のように中身と違う title になっていた。カテゴリで切り替える（商品名は変えない）
const TITLE_SUFFIX: Record<CategoryKey, string> = {
  pole: "観葉植物の園芸支柱",
  climb: "水苔を詰める登り棒（モス支柱）",
  hanging: "S字フックで吊るす六角形のハンギング鉢",
  pot: "六角形のスリット鉢",
  tool: "小鉢用の土入れスコップ",
};

export const dynamicParams = false;
// キャンペーン表示の期間判定(todayJst)をビルド時に固定しないため、1時間ごとに再生成
export const revalidate = 3600;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  if (!isPublicProduct(p.slug)) {
    return { robots: { index: false, follow: false } };
  }
  // 2026-10-10 SEO: shortTitle に `{price}` と書くと products.ts の price から埋める。
  // 価格はEC店長が所有する数字なので、タイトルに数字を二重で持たせない（price を直せばtitleも追従）
  // 2026-11-20: M/S を並べる商品は、各サイズの BASE 名と価格をタイトルにする（M は price、S は sizes）
  const title = p.sizes?.length
    ? p.sizes.map((s) => `${s.name} ${s.price.toLocaleString("ja-JP")}円`).join("／")
    : (p.shortTitle ?? `${p.name}｜${TITLE_SUFFIX[p.category]}`).replace(
        "{price}",
        `${p.price.toLocaleString("ja-JP")}円`,
      );
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      ...OG_BASE,
      title: `${p.name}｜ZUKE`,
      description: p.summary,
      url: `/products/${p.slug}`,
      images: [
        { url: p.ogImage ?? p.image, width: p.ogWidth ?? 1200, height: p.ogHeight ?? 1200, alt: shownProductAlt(p.slug, p.fullName, null) },
        ...(p.ogImageSquare ? [{ url: p.ogImageSquare, width: 1200, height: 1200, alt: shownProductAlt(p.slug, p.fullName, null) }] : []),
      ],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  if (p.slug === "hexpot" || p.slug === "hexpot-bold") redirect("/collections/pot");
  if (p.discontinued) redirect("/products");
  if (!isPublicProduct(p.slug)) redirect("/products/pole3pla");

  const pairings = sortByMaterial(
    (PAIRINGS[p.slug] ?? [])
      .filter((x) => isPublicProduct(x.slug))
      .map((x) => ({ ...x, product: productBySlug(x.slug) }))
      .filter((x): x is typeof x & { product: NonNullable<typeof x.product> } => !!x.product)
      .map((x) => ({ ...x, kind: x.product.kind })),
  );
  const others = publicProducts().filter((x) => x.slug !== p.slug);
  const otherGroups = groupByMaterial(others);
  const relatedGuides = GUIDES.filter((g) => g.related.includes(p.slug));
  const category = CATEGORIES.find((c) => c.key === p.category);
  const sold = soldColors(p.slug);
  // JST日付で期間判定（サーバーのタイムゾーンに依らずOffsetで計算）
  const todayJst = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());
  const activeCampaign = p.campaigns?.find((c) => todayJst >= c.startDate && todayJst <= c.endDate);

  const galleryImages = p.gallery?.length
    ? p.gallery.map((g) => `${SITE}${g.src}`)
    : sold.length ? sold.map((c) => `${SITE}${productImage(p.slug, c)}`) : [`${SITE}${baseImage(p.slug)}`];
  const sizeImages = (p.details ?? []).flatMap((d) => d.images ?? []).map((im) => `${SITE}${im.src}`);
  const galleryHasColorImages = p.gallery?.some((g) => g.imageColor) ?? false;
  // 2026-12-14: ギャラリーに無い色写真（追加6色、HEX POT の S）も image に入れる
  const sizedColorImages = (p.colorSizes ?? [])
    .filter((s) => s.key !== "m")
    .flatMap((s) => soldColorsForSize(p.slug, s.key).map((c) => `${SITE}${sizedProductImage(p.slug, c, s.key)}`));
  // 2026-12-28: うねうねはいまホワイトのみ販売。JSON-LD はホワイト画像を先頭にし、ブラック写真は入れない。
  const imageList = p.slug === "uneune"
    ? [...new Set([
        `${SITE}${productImage(p.slug, "white")}`,
        ...sizeImages,
      ])]
    : [...new Set([
        `${SITE}${p.image}`,
        ...galleryImages.filter((u) => u !== `${SITE}${p.image}`),
        ...sold.map((c) => `${SITE}${productImage(p.slug, c)}`),
        ...sizedColorImages,
        ...sizeImages,
      ])];
  // 2026-10-23 EC店長#12795: 全商品 InStock のハードコードをやめ、products.ts の soldOut で分岐。
  // 2026-10-23 SEO(#12803): 品切れの間は自社の商品ページを行き先にする。
  const offerFor = (price: number, url: string, name?: string) => ({
    "@type": "Offer",
    ...(name ? { name } : {}),
    price,
    priceCurrency: "JPY",
    availability: p.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@type": "Organization", name: "ZUKE", url: SITE },
    hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "JP", returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" },
    url: p.soldOut ? `${SITE}/products/${p.slug}` : url,
  });
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.fullName,
      // 2026-09-28 SEO: 色違い画像もすべて登録（画像検索・リッチリザルト）
      // 2026-09-29 SEO R4: 手書きの条件式をやめ、BASE で実際に選べる色（soldColors）に合わせる
      // 2026-10-06 SEO: 色ボタンを出さない商品（丸鉢スタンドセット等・sold が空）は image が [] になりリッチリザルト対象外だった → BASE の1枚目で補う
      // 2026-11-19: 写真欄（gallery）がある商品は、その写真（BASE と同じ順）を登録する
      // 2026-11-20: M/S の寸法写真も登録する
      image: imageList,
      description: p.summary,
      sku: p.slug,
      url: `${SITE}/products/${p.slug}`,
      material: p.material,
      color: p.slug === "uneune" ? "ホワイト" : p.colorNames?.length ? p.colorNames.join(" / ") : sold.length ? sold.map(colorLabel).join(" / ") : undefined,
      category: p.kind === "iron" ? "園芸支柱（アイアン）" : "3Dプリント園芸用品（樹脂）",
      brand: { "@type": "Brand", name: "ZUKE" },
      // 2026-11-20: サイズが複数ある商品は、サイズごとの Offer（M の価格・URLは変えない）
      offers: p.sizes?.length
        ? p.sizes.map((s) => offerFor(s.price, s.baseUrl, s.name))
        : offerFor(p.price, p.baseUrl),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE },
        { "@type": "ListItem", position: 2, name: "商品一覧", item: `${SITE}/products` },
        // 2026-09-29 SEO R4: カテゴリページを経由させる（カテゴリページへの内部リンクを増やす）
        ...(category ? [{ "@type": "ListItem", position: 3, name: category.label, item: `${SITE}/collections/${category.key}` }] : []),
        { "@type": "ListItem", position: category ? 4 : 3, name: p.name, item: `${SITE}/products/${p.slug}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#222] flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <SiteHeader />
      <main className="flex-1 max-w-5xl mx-auto px-6 w-full pt-14 md:pt-20">
        <nav aria-label="パンくず" className="text-xs text-gray-500 mb-8 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#222]">ホーム</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#222]">商品一覧</Link>
          <span>/</span>
          {category && (
            <>
              <Link href={`/collections/${category.key}`} className="hover:text-[#222]">{category.label}</Link>
              <span>/</span>
            </>
          )}
          <span className="text-[#222]">{p.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <ProductColorImage
            slug={p.slug}
            name={p.fullName}
            colors={sold}
            initial={(p.image.match(/-(black|white|lightgray)\.webp$/)?.[1] as ColorKey | undefined) ?? sold[0]}
            defaultImage={p.initialImage}
            colorSizes={p.colorSizes}
          />

          <div>
            <h1 className="text-xl md:text-2xl font-bold leading-relaxed">{p.name}</h1>
            {p.fullName !== p.name && (
              <p className="mt-2 text-[13px] text-gray-500 leading-relaxed">{p.fullName}</p>
            )}
            {p.sizes && p.sizes.length > 0 ? (
              <p className="mt-5 text-xl md:text-2xl font-bold leading-relaxed">
                {p.sizes.map((s, i) => (
                  <span key={s.name}>
                    {i > 0 && <span className="mx-1.5 font-normal text-gray-300">／</span>}
                    <span className="mr-1.5 text-[13px] font-normal text-gray-500">{s.label}</span>
                    {yen(s.price)}
                  </span>
                ))}
                <span className="ml-2 text-xs font-normal text-gray-500">税込</span>
              </p>
            ) : (
              <p className="mt-5 text-2xl font-bold">{yen(p.price)}<span className="ml-2 text-xs font-normal text-gray-500">税込</span></p>
            )}

            {activeCampaign && (
              <p className="mt-4 text-xs font-bold text-white bg-[#c0392b] inline-block px-3 py-1.5 rounded">
                期間限定（{activeCampaign.startDate.slice(5).replace("-", "/")}〜{activeCampaign.endDate.slice(5).replace("-", "/")}）{activeCampaign.label}：クーポン「{activeCampaign.code}」
                {activeCampaign.note ? `（${activeCampaign.note}）` : ""}
              </p>
            )}
            {/* 2026-10-17 SEO(#10831 EC店長): クーポン期間外はこの枠を空にせず、まとめ買いの理由を残す */}
            {!activeCampaign && p.bundleNote && (
              <p className="mt-4 text-[13px] leading-relaxed text-gray-600 bg-gray-50 px-3 py-2 rounded">{p.bundleNote}</p>
            )}

            <p className="mt-6 text-[15px] leading-loose text-gray-700">{p.lead}</p>

            {/* 2026-10-23 EC店長#12801(SEO): JSON-LD だけ OutOfStock にしても、表示は「オンラインストアで購入する」のまま
                BASE の購入ボタンが消えたページへ送っていた。soldOut の商品は黒ボタンを出さず、買える行き先に振り替える。 */}
            {p.soldOut ? (
              <>
                <div className="mt-8 flex items-center justify-center w-full py-4 bg-gray-100 text-gray-500 text-sm tracking-[0.15em]">
                  ただいま品切れです
                </div>
                {p.soldOutAlt && (
                  <>
                    {p.soldOutAlt.note && (
                      <p className="mt-3 text-[13px] leading-relaxed text-gray-700">{p.soldOutAlt.note}</p>
                    )}
                    <Link
                      href={p.soldOutAlt.href}
                      className="mt-3 flex items-center justify-center w-full py-4 bg-[#222] text-white text-sm tracking-[0.15em] hover:opacity-85 transition-opacity"
                    >
                      {p.soldOutAlt.label}
                    </Link>
                  </>
                )}
              </>
            ) : p.sizes && p.sizes.length > 0 ? null : (
              <>
                {/* 2026-11-01 広告・SEO 案、増澤さん承認: 購入ボタンの直上。soldOut ではこの枝に入らない */}
                {p.pageStockNote && (
                  <p className="mt-8 text-xs text-gray-500 leading-relaxed">{p.pageStockNote}</p>
                )}
                <a
                  href={withUtm(p.baseUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${p.pageStockNote ? "mt-3" : "mt-8"} flex items-center justify-center w-full py-4 bg-[#222] text-white text-sm tracking-[0.15em] hover:opacity-85 transition-opacity`}
                >
                  オンラインストアで購入する
                </a>
              </>
            )}
            {/* soldOut のときのボタンはサイト内の商品ページへ行くので、「BASE へ移動します」の注記は出さない（行き先と食い違う） */}
            {/* サイズごとの購入ボタンがある商品は、その直下に同じ注記を出す */}
            {!p.soldOut && !p.sizes?.length && (
              <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                購入は BASE の ZUKE 公式ストアへ移動します。送料は地域・サイズにより {yen(SHIPPING.feeFrom)}〜（ヤマト宅急便）、{yen(SHIPPING.freeOver)}以上のご注文で国内送料無料。
              </p>
            )}
            {p.slug === "hexpot-lean" && isPublicProduct("hexpot-lean-pole2") && (
              <div className="mt-4 rounded bg-gray-50 px-3 py-2.5 text-[13px] leading-relaxed text-gray-600">
                <p>支柱が低めの2つの六角形版もあります</p>
                <p className="mt-1.5">
                  <Link href="/products/hexpot-lean-pole2" className="font-bold underline underline-offset-4 decoration-gray-300 hover:text-[#222]">
                    HEX POT LEAN S 支柱セット 2つの六角形（差込口付き）を見る｜1,580円（税込）
                  </Link>
                </p>
              </div>
            )}
            {p.slug === "hexpot-lean-pole2" && isPublicProduct("hexpot-lean") && (
              <div className="mt-4 rounded bg-gray-50 px-3 py-2.5 text-[13px] leading-relaxed text-gray-600">
                <p>3つの六角形版もあります</p>
                <p className="mt-1.5">
                  <Link href="/products/hexpot-lean" className="font-bold underline underline-offset-4 decoration-gray-300 hover:text-[#222]">
                    HEX POT LEAN S 支柱セット（差込口付き）を見る｜1,680円（税込）
                  </Link>
                </p>
              </div>
            )}
            {/* 2026-10-27 EC店長#14267: 黒目当て・色で選びたいお客様の受け皿。購入ボタンと同じ画面に常設で出す。
                行き先は記事・カテゴリページと同じ 302 中継（/go/base/<item_id>）に通してクリックを残す。
                品切れ・item_id なしの商品はサイト内の商品ページへ（そこに soldOutAlt の買える行き先が出る）。 */}
            {p.altPicks && (
              <div className="mt-4 rounded bg-gray-50 px-3 py-2.5 text-[13px] leading-relaxed text-gray-600">
                <p>{p.altPicks.lead}</p>
                <ul className="mt-1.5 space-y-1.5">
                  {p.altPicks.items.map((pick) => {
                    const target = productBySlug(pick.slug);
                    if (!target || !isPublicProduct(target.slug)) return null;
                    const itemId = target.baseUrl.match(/\/items\/(\d+)$/)?.[1];
                    const label = `${target.name.replace(/^PLANTS POLE\s*/, "")} ${yen(target.price)}`;
                    return (
                      <li key={pick.slug}>
                        {target.soldOut || !itemId ? (
                          <Link href={`/products/${target.slug}`} className="font-bold underline underline-offset-4 decoration-gray-300 hover:text-[#222]">
                            {label}
                          </Link>
                        ) : (
                          <a
                            href={`/go/base/${itemId}?from=pdp_${p.slug}&c=altpick_${target.slug}`}
                            className="font-bold underline underline-offset-4 decoration-gray-300 hover:text-[#222]"
                          >
                            {label}
                          </a>
                        )}
                        <span className="block text-gray-500">{pick.note}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {/* 2026-09-29 増澤さん指示: 卸売の案内への導線 */}
            <p className="mt-2 text-xs text-gray-500 leading-relaxed">
              <Link href="/wholesale" className="underline underline-offset-4 decoration-gray-300 hover:text-[#222]">
                店舗での取り扱い（卸売）をご検討の方はこちら
              </Link>
            </p>

            {/* 2026-10-20 SEO #11643(EC店長): 上り棒セットの受注5点は全点がリール投稿から24h以内＝「動いている物」を見た人だけ買っている。
                検索で来た人にも同じ体験を渡すため、動画を下の独立セクションから価格・CTAの直下（13%地点）へ引き上げる。
                Instagram の公式埋め込みは第三者Cookie／外部JSが入るので使わず、自社ホストの動画（1.0MB・20秒）＋リールへのリンクで出す。 */}
            {p.howtoVideo && (
              <div className="mt-8 border-t border-gray-100 pt-6">
                <h2 className="text-[13px] font-bold">組み立て方</h2>
                <div className="mt-3 bg-white">
                  <video
                    className="w-full h-auto block"
                    src={p.howtoVideo.src}
                    poster={p.howtoVideo.poster}
                    width={1920}
                    height={1080}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={p.howtoVideo.label}
                  />
                </div>
                {p.reel && (
                  <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                    <a
                      href={p.reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-gray-300 hover:text-[#222]"
                    >
                      {p.reel.label}
                    </a>
                  </p>
                )}
              </div>
            )}

            <dl className="mt-10 border-t border-gray-100 text-[14px]">
              <div className="flex gap-6 py-3 border-b border-gray-100">
                {/* 2026-11-01 広告・SEO 案、増澤さん承認: heightLabel がある商品だけ「高さ」を上書き */}
                <dt className="w-24 shrink-0 text-gray-500">{p.heightLabel ?? "高さ"}</dt><dd>{p.height}</dd>
              </div>
              {p.width && (
                <div className="flex gap-6 py-3 border-b border-gray-100">
                  <dt className="w-24 shrink-0 text-gray-500">幅</dt><dd>{p.width}</dd>
                </div>
              )}
              {p.weight && (
                <div className="flex gap-6 py-3 border-b border-gray-100">
                  <dt className="w-24 shrink-0 text-gray-500">重さ</dt><dd>{p.weight}</dd>
                </div>
              )}
              <div className="flex gap-6 py-3 border-b border-gray-100">
                <dt className="w-24 shrink-0 text-gray-500">素材</dt><dd>{p.material}</dd>
              </div>
              {p.extraSpecs?.map((s) => (
                <div key={s.label} className="flex gap-6 py-3 border-b border-gray-100">
                  <dt className="w-24 shrink-0 text-gray-500">{s.label}</dt><dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {p.sizes && p.sizes.length > 0 && !p.soldOut && (
          <section className="mt-12" aria-label="サイズを選ぶ">
            <h2 className="text-base font-bold">サイズ</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:gap-6">
              {p.sizes.map((s) => (
                <div key={s.name} className="flex h-full flex-col border border-gray-100 px-3 py-4 sm:px-4">
                  <p className="text-[13px] font-bold leading-relaxed">{s.name}</p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-gray-500">{s.label}</p>
                  <p className="mt-2 text-lg font-bold sm:text-xl">{yen(s.price)}<span className="ml-1.5 text-[11px] font-normal text-gray-500">税込</span></p>
                  <ul className="mt-3 flex flex-col gap-1 text-[12px] leading-relaxed text-gray-700 sm:text-[13px]">
                    {s.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4">
                    <a
                      href={withUtm(s.baseUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 bg-[#222] text-white text-[12px] tracking-[0.08em] hover:opacity-85 transition-opacity sm:text-[13px]"
                    >
                      {s.label}を購入する
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-500 leading-relaxed">
              購入は BASE の ZUKE 公式ストアへ移動します。送料は地域・サイズにより {yen(SHIPPING.feeFrom)}〜（ヤマト宅急便）、{yen(SHIPPING.freeOver)}以上のご注文で国内送料無料。
            </p>
          </section>
        )}

        {/* 2026-12-27: HEX POT LEAN / BOLD の新型3D映像。サイズ選択の下・写真欄の上に全幅で出す。
            既存の howtoVideo（右カラム・操作なし）とは別に、一時停止・シーク・拡大ができるよう controls を付ける。 */}
        {p.productVideo && (
          <section className="mt-16" aria-label={p.productVideo.heading}>
            <h2 className="text-base font-bold">{p.productVideo.heading}</h2>
            <figure className="m-0 mt-6 w-full max-w-full">
              <div className="aspect-video w-full max-w-full overflow-hidden bg-[#f4f4f4]">
                <video
                  className="block h-full w-full max-w-full object-contain"
                  src={p.productVideo.src}
                  poster={p.productVideo.poster}
                  width={1920}
                  height={1080}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={p.productVideo.label}
                >
                  お使いのブラウザでは動画を再生できません。
                </video>
              </div>
              <figcaption className="mt-3 text-[13px] leading-relaxed text-gray-500">
                {p.productVideo.caption}
              </figcaption>
            </figure>
          </section>
        )}

        {/* 2026-11-19: 色ボタンで切り替えられない色名（ホワイトマーブル）の商品は、BASE と同じ順で写真を並べる */}
        {/* 2026-12-22: 色イメージ写真を後ろの別グリッドへ分けず、gallery の配列順のまま出す。 */}
        {/* 2026-12-29: 上り棒セットは黒単体 → ほかのカラー → 植物付き → サイズ図 → 6色一覧。 */}
        {p.gallery && p.gallery.length > 0 && (
          <section className="mt-16" aria-label="写真">
            <h2 className="text-base font-bold">写真</h2>
            <ul className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {p.gallery.map((g) => (
                <li key={g.src} className="relative aspect-square bg-[#fbfbfb]">
                  <Image src={g.src} alt={g.alt} fill className="object-contain" sizes="(max-width: 768px) 50vw, 25vw" />
                </li>
              ))}
            </ul>
            {galleryHasColorImages && (
              <p className="mt-3 text-[13px] text-gray-500">写真は色のイメージです</p>
            )}
            {p.colorNames && p.colorNames.length > 0 && (
              <p className="mt-3 text-[13px] text-gray-500">カラー：{p.colorNames.join("、")}</p>
            )}
          </section>
        )}

        {/* 2026-10-10 SEO #7590(EC店長): ヒーローが商品単体カットだと「何に使う物か」がLP上で1枚も分からない。
            ヒーロー直下に使用イメージ1枚＋キャプションで補う（サイズ図と同じく遅延読み込み・LCPには載せない） */}
        {p.usageImage && (
          <section className="mt-20">
            <h2 className="text-base font-bold">使用イメージ</h2>
            <div className="mt-6 max-w-md">
              <Image
                src={p.usageImage.src}
                alt={p.usageImage.alt}
                width={p.usageImage.width}
                height={p.usageImage.height}
                sizes="(min-width: 768px) 28rem, 100vw"
                className="w-full h-auto"
              />
              {p.usageImage.caption && (
                <p className="mt-3 text-[13px] leading-relaxed text-gray-500">{p.usageImage.caption}</p>
              )}
            </div>
          </section>
        )}

        {/* 2026-10-20 SEO #11643: 組み立て動画はヒーロー内（価格・CTA直下）へ移動。ここでの二重掲載はしない */}

        {/* 2026-10-11 増澤さん指示: 中の構造（内側の写真＋説明） */}
        {p.structure && (
          <section className="mt-20">
            <h2 className="text-base font-bold">中の構造</h2>
            <div className="mt-6 max-w-md">
              <Image
                src={p.structure.src}
                alt={p.structure.alt}
                width={p.structure.width}
                height={p.structure.height}
                sizes="(min-width: 768px) 28rem, 100vw"
                className="w-full h-auto"
              />
              <div className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-gray-700">
                {p.structure.lines.map((x) => <p key={x}>{x}</p>)}
              </div>
            </div>
          </section>
        )}

        {/* 2026-10-10 SEO #6730: 数字だけでは大きさが伝わらないので実寸カットでも示す。
            ファーストビューより下なので next/image の既定どおり遅延読み込み（priority は付けない＝LCPに影響させない） */}
        {p.sizeImage && (
          <section className="mt-20">
            <h2 className="text-base font-bold">サイズ</h2>
            <div className="mt-6 max-w-md">
              <Image
                src={p.sizeImage.src}
                alt={p.sizeImage.alt}
                width={p.sizeImage.width}
                height={p.sizeImage.height}
                sizes="(min-width: 768px) 28rem, 100vw"
                className="w-full h-auto"
              />
              {p.sizeImage.caption && (
                <p className="mt-3 text-[13px] leading-relaxed text-gray-500">{p.sizeImage.caption}</p>
              )}
            </div>
          </section>
        )}

        {/* 2026-10-18 SEO: 本文（見出し＋段落）。lead とスペックと箇条書きだけだと本文量が足りず、
            同カテゴリの別商品とページの中身がほぼ同じになる（/products/soilstick がクロール済み-インデックス未登録）。
            products.ts の details を持つ商品だけに出る */}
        {p.details && p.details.length > 0 && (
          <section className="mt-20 max-w-3xl">
            {p.details.map((d) => (
              <div key={d.heading} className="mt-10 first:mt-0">
                <h2 className="text-base font-bold">{d.heading}</h2>
                {d.images && d.images.length > 0 && (
                  <div className={`mt-4 grid gap-4 ${d.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
                    {d.images.map((im) => (
                      <Image
                        key={im.src}
                        src={im.src}
                        alt={im.alt}
                        width={im.width}
                        height={im.height}
                        sizes="(max-width: 640px) 100vw, 360px"
                        className="w-full h-auto"
                      />
                    ))}
                  </div>
                )}
                <div className="mt-4 flex flex-col gap-4 text-[15px] leading-loose text-gray-700">
                  {d.paragraphs.map((x) => <p key={x}>{x}</p>)}
                  {d.link && (
                    <p>
                      {d.link.before}
                      <Link href={d.link.href} className="underline underline-offset-4 decoration-gray-300 hover:text-[#222]">
                        {d.link.label}
                      </Link>
                      {d.link.after}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        <section className="mt-20 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-base font-bold">相性のよい植物</h2>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-gray-700">
              {p.plants.map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-2 w-1 h-1 rounded-full bg-[#222] shrink-0" />{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold">インテリアでの使いどころ</h2>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-gray-700">
              {p.scenes.map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-2 w-1 h-1 rounded-full bg-[#222] shrink-0" />{x}</li>
              ))}
            </ul>
          </div>
        </section>

        {(p.slug === "hexpot-lean" || p.slug === "hexpot-lean-pole2") && !p.soldOut && (
          <section className="mt-16" aria-labelledby="lean-color-cta">
            <h2 id="lean-color-cta" className="text-base font-bold">8色から、お部屋に合う色を選ぶ</h2>
            <p className="mt-4 text-[15px] leading-loose text-gray-700">
              {p.slug === "hexpot-lean-pole2"
                ? "HEX POT LEAN S 支柱セット 2つの六角形（差込口付き）｜1,580円（税込）。ご注文から7日以内に発送します。"
                : "HEX POT LEAN S 支柱セット（差込口付き）｜1,680円（税込）。ご注文から7日以内に発送します。"}
            </p>
            <a
              href={withUtm(p.baseUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center w-full max-w-md py-4 bg-[#222] text-white text-sm tracking-[0.15em] hover:opacity-85 transition-opacity"
            >
              オンラインストアで購入する
            </a>
          </section>
        )}

        {pairings.length > 0 && (
          <section className="mt-20">
            <h2 className="text-base font-bold">組み合わせて使う</h2>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              {pairings.map(({ product: o, note }) => (
                <Link key={o.slug} href={`/products/${o.slug}`} className="block group">
                  <div className="relative aspect-square bg-[#fbfbfb]">
                    <Image src={o.image} alt={o.fullName} fill className="object-contain group-hover:opacity-90 transition-opacity" sizes="(min-width: 768px) 25vw, 50vw" />
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed line-clamp-2">{o.name}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-gray-500">{note}</p>
                  <p className="mt-1 text-[13px] font-bold">{yen(o.price)}</p>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-[12px] text-gray-500">{yen(SHIPPING.freeOver)}以上のご注文で送料無料です。</p>
          </section>
        )}

        {relatedGuides.length > 0 && (
          <section className="mt-20">
            <h2 className="text-base font-bold">この支柱の使い方がわかるガイド</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guide/${g.slug}`} className="text-[15px] text-gray-700 hover:text-[#222] underline underline-offset-4 decoration-gray-300">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-20">
          <h2 className="text-base font-bold">ほかの PLANTS POLE</h2>
          <div className="mt-6 flex flex-col gap-10">
            {otherGroups.map((g) => (
              <div key={g.kind}>
                {otherGroups.length > 1 && (
                  <h3 className="text-[13px] font-bold tracking-[0.1em] text-gray-600">{g.label}</h3>
                )}
                <div className={`${otherGroups.length > 1 ? "mt-4" : ""} grid grid-cols-3 gap-6`}>
                  {g.items.map((o) => (
                    <Link key={o.slug} href={`/products/${o.slug}`} className="block group">
                      {/* 2026-10-27 EC店長: d26d513（SEO）は ProductColorGrid＝/products・/collections だけを直したが、
                          この「ほかの PLANTS POLE」は soldOut を見ておらず、完売品（hex5・hex-set-2pcs）が
                          通常カードのまま並んでいた。実測で商品詳細21ページ＋/about の22ページが素通し。 */}
                      <div className="relative aspect-square bg-[#fbfbfb] overflow-hidden">
                        <Image src={o.image} alt={o.fullName} fill className={`object-contain group-hover:opacity-90 transition-opacity${o.soldOut ? " opacity-40" : ""}`} sizes="33vw" />
                        {o.soldOut && (
                          <span className="absolute top-2 left-2 bg-gray-500 text-white text-[10px] font-bold tracking-[0.15em] px-2 py-0.5">SOLD OUT</span>
                        )}
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed line-clamp-2">{o.name}</p>
                      <p className="mt-1 text-[13px] font-bold">{yen(o.price)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
