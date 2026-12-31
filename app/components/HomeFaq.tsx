import Link from "next/link";
import { PRODUCTS, publicProducts, yen, type Product } from "@/app/lib/products";
import { WHOLESALE_EMAIL } from "@/app/lib/contact";

// 2026-09-29 SEO R4: 価格は products.ts（BASE と同期）から算出する。
// 価格は products.ts（BASE と同期）から算出する。固定文言にすると実売とずれる。
// 括弧内は BASE の商品名からシリーズ名だけ外したもの。
const shortName = (p: Product) => p.name.replace(/^PLANTS POLE\s*/, "");
const priceFrom = (items: Product[]) => {
  const min = Math.min(...items.map((p) => p.price));
  return { price: yen(min), names: items.filter((p) => p.price === min).map(shortName).join("・") };
};
const priceTo = (items: Product[]) => {
  const max = Math.max(...items.map((p) => p.price));
  return { price: yen(max), names: items.filter((p) => p.price === max).map(shortName).join("・") };
};
// 2026-10-16: 「◯円から◯円まで◯型」の集計は単品だけ（セットを入れると上限がセット価格・型数も合わなくなる）
// 2026-12-01: 六角鉢セット（hexpot-set / hexpot-set2）は廃盤のため価格FAQから外す。
// name.includes("六角鉢セット") だと壁掛け六角鉢セット（5,500円）だけが当たり、最安表示を誤る。
// 2026-11-01: hex5 の soldOut を外したので鉄製は4型。価格FAQの鉄製レンジには商品名を括弧で付けない（承認文面）。
const ironPoles = PRODUCTS.filter((p) => p.kind === "iron" && p.category === "pole" && !p.isSet && !p.soldOut);
const plaPoles = publicProducts().filter((p) => p.kind === "pla" && p.category === "pole");
const ironFrom = priceFrom(ironPoles);
const ironTo = priceTo(ironPoles);
const plaFrom = priceFrom(plaPoles);

// 2026-09-20 増澤さん依頼のSEO強化:
//   トップの本文が606字しかなく（BASEクローン化の副作用）、検索で拾える語が不足していた。
//   BASE準拠の見た目を崩さない範囲で、実際に検索される質問に答えるFAQを追加する。
//   同じ内容を FAQPage 構造化データでも出し、リッチリザルト（よくある質問）を狙う。
export const FAQS = [
  {
    q: "園芸支柱はどう選べばいいですか？",
    // 2026-10-26 SEO(#13854 EC店長): JsonLd.tsx が FAQS を import して FAQPage の構造化データに流している。
    // hex5 は 10/29 に完全完売するので「5〜6号なら39cmの5つの六角形」を残すと Google への不実表示になる
    // （10/23 に直した「全商品 InStock」と同じ系統）。号数の対応表に noboribo を押し込まず、別解として書く。
    a: "鉢の大きさと植物の高さで選びます。3〜4号鉢のポトスやシンゴニウムなら高さ約19.5cmの「2つの六角形」、ホヤなど小さめの蔓性植物なら約22cmの「3つの六角形」が目安です。モンステラやフィロデンドロンのように大きく育つ株は、支柱で高さを足すより、水苔に気根を掴ませて登らせる「上り棒セット」が向いています。横に広がってしまった株は、曲線で矯正できる「うねうね」が合います。",
  },
  {
    q: "モンステラの支柱はいつ立てればいいですか？",
    a: "茎が倒れはじめたら立てどきです。葉が大きくなって自重で傾く前に支柱を挿しておくと、茎をまっすぐ上へ誘引できます。植え替えのタイミングで一緒に挿すと根を傷めにくく、株姿も整えやすくなります。",
  },
  {
    q: "支柱は鉢のどこに挿しますか？",
    a: "株元から少し離した鉢のふち寄りに、まっすぐ深く挿します。中心に挿すと主根を傷める可能性があるためです。挿したあと、蔓や茎をやさしく沿わせて誘引してください。",
  },
  {
    q: "プラスチックの支柱と何が違いますか？",
    a: "PLANTS POLE にはアイアンスチール製と3Dプリント（樹脂）製があり、どちらも六角形が連なるデザインそのものをインテリアの一部として設計しています。緑色の細い棒のように「植物に隠れて目立たないようにするもの」ではなく、家具や部屋の景観に馴染みながら見せる支柱です。",
  },
  {
    q: "屋外でも使えますか？",
    a: "室内のインテリアグリーン向けに設計していますが、ベランダなど軒下での使用も可能です。雨ざらしになる環境では、素材の性質上さびが出ることがあります。",
  },
  {
    q: "価格と購入方法を教えてください。",
    a: `鉄製のPLANTS POLEは${ironFrom.price}〜${ironTo.price}の${ironPoles.length}型、3Dプリント製の樹脂版支柱は${plaFrom.price}（${plaFrom.names}）からです。公式オンラインストア（BASE）からご購入いただけます。`,
  },
  {
    q: "割引はありますか？",
    a: "植欲マップのメンバーズ（有料会員）の方は、ZUKEの全商品が5%オフになります。コードは毎月変わり、アプリのメンバーズ画面で確認できます。",
  },
  {
    q: "鉄製と3Dプリント製（樹脂版）の支柱はどう違いますか？",
    a: "鉄製は塗装仕上げで丈夫、屋外の軒下でも使える上位モデルです。樹脂版は3Dプリント製で、3つの六角形は約7gと軽く、ご注文後に1本ずつ製作します。色は10色から選べます。HEX POT LEAN S 支柱セット（差込口付き）は、同色の樹脂版が1本付属し、3つの六角形（1,680円）と2つの六角形（1,580円）から選べます。",
  },
  {
    // 2026-09-29 増澤さん指示: 卸売の案内（掛け率・卸価格は載せない）
    q: "お店で取り扱いたい（卸売・仕入れ）場合はどうすればいいですか？",
    // 2026-12-14 増澤さん: 樹脂の支柱だけ合計30本。鉄製品とその他の樹脂製品は1商品10本のまま。
    a: `園芸店・インテリアショップなどの販売店さま向けに卸売を行っています。鉄製品、上り棒セット、六角形ハンギング鉢、ソイルスティック、ミニ土入れスコップは1商品10本からのお取引です。樹脂の支柱「2つの六角形」「3つの六角形」は1回のご注文で合計30本から（種類・色の組み合わせ自由）。卸価格などの条件はお取引要綱としてメールでお送りします。${WHOLESALE_EMAIL} までお問い合わせください。`,
  },
];

export function HomeFaq() {
  return (
    <section className="px-6 pb-20 max-w-2xl mx-auto" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-[15px] font-bold tracking-[0.1em] text-center">
        よくあるご質問
      </h2>
      <dl className="mt-8 divide-y divide-gray-100 border-t border-gray-100">
        {FAQS.map((f) => (
          <div key={f.q} className="py-5">
            <dt className="text-[14px] font-bold leading-relaxed text-[#222]">{f.q}</dt>
            <dd className="mt-2 text-[13px] leading-loose text-gray-600">{f.a}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-center text-[13px] leading-loose text-gray-600">
        選び方や飾り方は
        <Link href="/guide" className="mx-1 underline underline-offset-4 hover:opacity-60">
          インテリアグリーンのガイド
        </Link>
        でも解説しています。
        <br />
        販売店さま向けの卸売は
        <Link href="/wholesale" className="mx-1 underline underline-offset-4 hover:opacity-60">
          卸売・仕入れのご案内
        </Link>
        をご覧ください。
      </p>
    </section>
  );
}
