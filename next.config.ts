import type { NextConfig } from "next";
import { POLE2PLA_PUBLISHED } from "./app/lib/publish";
import { PRODUCTS } from "./app/lib/products";

// pole2pla が非公開のあいだは 307（一時的）。301 にするとブラウザと検索エンジンが
// 恒久移転として覚え、写真ができて公開に戻したあとも pole3pla へ飛び続ける。
// 307 はメソッドを保つ一時的リダイレクトで、再ビルドでフラグを戻すと元のURLが開く。
// 旧301（hexpot-set2 → pole2pla）は pole2pla を経由させず、直接 pole3pla へ付ける。
const pole2Redirects: { source: string; destination: string; statusCode: 301 | 307 }[] = POLE2PLA_PUBLISHED
  ? [
      { source: "/products/hexpot-set2", destination: "/products/pole2pla", statusCode: 301 },
    ]
  : [
      "/products/pole2pla",
      "/products/hexpot-set2",
      "/pole2pla",
      "/hexpot-set2",
    ].map((source) => ({ source, destination: "/products/pole3pla", statusCode: 307 as const }));

// 樹脂版「1つの六角形」(pole1pla) は廃盤。商品データは以前に削除済み。
// 2連を公開しても行き先を pole2pla に戻さない。今も将来も pole3pla へ1回の301。
const pole1Redirects = ["/products/pole1pla", "/pole1pla"].map((source) => ({
  source,
  destination: "/products/pole3pla",
  statusCode: 301 as const,
}));

// 廃盤商品は商品データ（discontinued）が正。直接開いたら商品一覧へ。301。
// pole2pla は公開中。フラグが false のときだけ上の一時転送に戻る。
const discontinuedRedirects = PRODUCTS.filter((p) => p.discontinued && p.slug !== "hexpot").map((p) => ({
  source: `/products/${p.slug}`,
  destination: "/products",
  statusCode: 301 as const,
}));

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "baseec-img-mng.akamaized.net",
      },
    ],
  },
  async redirects() {
    return [
      // 旧植欲マップ申込フォームのURL。フォームは廃止済みなので植欲マップ本体へ転送。
      {
        source: "/entry",
        destination: "https://shokuyoku-map.com/",
        permanent: true,
      },
      // 2026-10-11 増澤さん指示「六角花瓶は不要」: 花瓶（hexvase）と花瓶カテゴリを廃止。鉢・セットへ転送
      { source: "/products/hexvase", destination: "/collections/pot", permanent: true },
      { source: "/collections/vase", destination: "/collections/pot", permanent: true },
      // 2026-11-20 廃盤5商品。permanent: true は 308 になるため statusCode: 301 を使う。
      // 近い残商品: 丸鉢スタンド→樹脂版3連、2本セット→アイアン「5つの六角形」。
      // 1連樹脂（pole1pla）は下の pole1Redirects で pole3pla へ。2連公開後も変えない。
      // 拡張パーツ・留め具に近い商品は無く、カテゴリ「支柱の拡張」も空になるので商品一覧へ。
      { source: "/products/marupot-stand", destination: "/products/pole3pla", statusCode: 301 },
      { source: "/products/hex-set-2pcs", destination: "/products/hex5", statusCode: 301 },
      { source: "/products/hexparts", destination: "/products", statusCode: 301 },
      { source: "/products/hexclip5", destination: "/products", statusCode: 301 },
      { source: "/collections/extension", destination: "/products", statusCode: 301 },
      // 2026-12-01 廃盤: 六角鉢セット「3つの六角形」「2つの六角形」。画像は残し、近い樹脂版支柱へ。
      // 丸鉢スタンドは以前セットへ転送していたので、連鎖せず pole3pla へ付け替える。
      { source: "/products/hexpot-set", destination: "/products/pole3pla", statusCode: 301 },
      // 2026-12-02 廃盤: PLANTS POLE 六角鉢＋受け皿（hexpot / BASE 159048204）。
      // 近い残商品は HEX POT LEAN / BOLD なので、鉢カテゴリへ 301。
      // discontinuedRedirects より前に置き、商品一覧ではなく /collections/pot へ着地させる。
      { source: "/products/hexpot", destination: "/collections/pot", statusCode: 301 },
      { source: "/hexpot", destination: "/collections/pot", statusCode: 301 },
      // 2026-12-28 販売停止: HEX POT LEAN M / HEX POT BOLD S / HEX POT BOLD M。
      // 近い残商品は HEX POT LEAN S 支柱セットなので、鉢カテゴリへ 301。
      { source: "/products/hexpot-bold", destination: "/collections/pot", statusCode: 301 },
      { source: "/hexpot-bold", destination: "/collections/pot", statusCode: 301 },
      ...pole2Redirects,
      ...pole1Redirects,
      ...discontinuedRedirects,
    ];
  },
};

export default nextConfig;
