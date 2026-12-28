// 2026-09-26 商品画像のカラー切替（ホーム・商品一覧・カテゴリページで共通）
export type ColorKey =
  | "black"
  | "white"
  | "lightgray"
  | "lightblue"
  | "whitemarble"
  | "translucent-blue"
  | "lilac-purple"
  | "lemon-yellow"
  | "apple-green"
  | "bone-white"
  | "ice-blue"
  | "sakura-pink";
export const COLORS: { key: ColorKey; label: string; swatch: string }[] = [
  { key: "black", label: "ブラック", swatch: "#222" },
  { key: "white", label: "ホワイト", swatch: "#EDEAE3" },
  { key: "lightgray", label: "ライトグレー", swatch: "#C9CACB" },
];
// 2026-12-02: 樹脂版支柱（pole3pla / pole2pla）だけの4色目。半透明。
// 一覧の色ボタン（COLORS）には足さない。他商品にライトブルーの写真が無く、押すと画像が割れるため。
export const LIGHT_BLUE: { key: ColorKey; label: string; swatch: string } = {
  key: "lightblue",
  label: "ライトブルー",
  swatch: "#8EC8E8",
};
export const COLOR_DEFS: { key: ColorKey; label: string; swatch: string }[] = [...COLORS, LIGHT_BLUE];
// 2026-12-14: HEX POT だけの色名。一覧の色ボタン（COLORS / COLOR_DEFS）には足さない。
// ホワイトマーブルはホワイトではなく、半透明ライトブルーはライトブルーではない。
export const HEXPOT_ORIGINAL: { key: ColorKey; label: string; swatch: string }[] = [
  { key: "whitemarble", label: "ホワイトマーブル", swatch: "#d4d2cd" },
  { key: "translucent-blue", label: "半透明ライトブルー", swatch: "#4ea3e6" },
];
// 2026-12-14: 植欲ポットと同じ6色。一覧の色ボタン（COLORS / COLOR_DEFS）には足さない。
// 写真が無い商品（アイアンなど）で押すと画像が割れるため。商品ページの soldColors だけに出す。
export const PLA_SIX: { key: ColorKey; label: string; swatch: string }[] = [
  { key: "lilac-purple", label: "リラキューパープル", swatch: "#b9a3d6" },
  { key: "lemon-yellow", label: "レモンイエロー", swatch: "#f1e14a" },
  { key: "apple-green", label: "アップルグリーン", swatch: "#8fcf5a" },
  { key: "bone-white", label: "ボーンホワイト", swatch: "#efe9dc" },
  { key: "ice-blue", label: "アイスブルー", swatch: "#A3D8E1" },
  { key: "sakura-pink", label: "サクラピンク", swatch: "#E8AFCF" },
];
export const ALL_COLOR_DEFS: { key: ColorKey; label: string; swatch: string }[] = [...COLOR_DEFS, ...HEXPOT_ORIGINAL, ...PLA_SIX];
const PLA_SIX_KEYS = new Set<ColorKey>(PLA_SIX.map((c) => c.key));
export const isPlaSixColor = (color: ColorKey | null): color is ColorKey =>
  color !== null && PLA_SIX_KEYS.has(color);
const PLA_SIX_SLUGS = new Set([
  "scoop",
  "soilstick",
  "noboribo",
  "hexhanging",
  "hexpot-bold",
  "hexpot-lean",
  "pole3pla",
  "pole2pla",
]);
// アイアン支柱はブラック/ホワイトのみ。六角鉢は3色。樹脂版支柱はライトブルーを含む4色（soldColors）
export const FOUR_COLORS = new Set<string>(["pole3pla", "pole2pla"]);
// 2026-09-27 増澤さん指示: 全商品でオレンジ/ライトグレーにも切り替える（アイアン・花瓶もCodexで色替え画像を用意）
export const hasColor = (_slug: string, _color: ColorKey) => true;
// 2026-12-03: 同じファイル名のまま中身を差し替えると /_next/image が古い絵を出す。
// 2026-12-13: 樹脂版2連・3連の色ボタンは白背景（#FFFFFF）で向きと足元の高さを揃えた wb1213。
// 2連のライトブルーは、それまで3連の写真（photo5）だったのを2連の写真に替えた。
const COLOR_IMAGE: Record<string, Partial<Record<ColorKey, string>>> = {
  pole3pla: {
    black: "/products/product-pole3pla-black-wb1213.webp",
    white: "/products/product-pole3pla-white-wb1213.webp",
    lightgray: "/products/product-pole3pla-lightgray-wb1213.webp",
    lightblue: "/products/product-pole3pla-lightblue-wb1213.webp",
  },
  pole2pla: {
    black: "/products/product-pole2pla-black-wb1213.webp",
    white: "/products/product-pole2pla-white-wb1213.webp",
    lightgray: "/products/product-pole2pla-lightgray-wb1213.webp",
    lightblue: "/products/product-pole2pla-lightblue-wb1213.webp",
  },
  // 2026-12-14: HEX POT の従来色。新規の写真は足さず、商品ページに既にあるファイルを使う。
  // 半透明ライトブルーの単色写真は無く、商品の1枚目（半透明ライトブルーとホワイトマーブルの並び）を使う。
  // BOLD の従来色は S でも同じファイルを出す。LEAN S は LEAN_S_COLOR_IMAGE を使う。
  "hexpot-bold": {
    whitemarble: "/products/hexpot-bold/01-whitemarble-front.webp",
    black: "/products/hexpot-bold/05-black-set.webp",
  },
  "hexpot-lean": {
    black: "/products/hexpot-lean/03-black-angle.webp",
    whitemarble: "/products/hexpot-lean/02-whitemarble-front.webp",
    "translucent-blue": "/products/product-hexpot-lean-base.webp",
  },
};
// 2026-12-28: HEX POT LEAN S（差込口付き）の承認写真。M の従来写真は COLOR_IMAGE のまま残す。
// S の白系・グレー系はホワイト／ライトグレー。M のホワイトマーブル／半透明ライトブルーとは別色。
const LEAN_S_COLOR_IMAGE: Partial<Record<ColorKey, string>> = {
  black: "/products/hexpot-lean/s-01-black.webp",
  white: "/products/hexpot-lean/s-02-white.webp",
  lightgray: "/products/hexpot-lean/s-03-light-gray.webp",
  "lilac-purple": "/products/hexpot-lean/s-04-lilac-purple.webp",
  "lemon-yellow": "/products/hexpot-lean/s-05-lemon-yellow.webp",
  "apple-green": "/products/hexpot-lean/s-06-apple-green.webp",
  "bone-white": "/products/hexpot-lean/s-07-bone-white.webp",
  "ice-blue": "/products/hexpot-lean/s-08-ice-blue.webp",
  "sakura-pink": "/products/hexpot-lean/s-09-sakura-pink.webp",
};
export const LEAN_S_COLOR_DEFS: { key: ColorKey; label: string; swatch: string }[] = [
  { key: "black", label: "ブラック", swatch: "#222" },
  { key: "white", label: "ホワイト（白系）", swatch: "#EDEAE3" },
  { key: "lightgray", label: "ライトグレー（グレー系）", swatch: "#C9CACB" },
  ...PLA_SIX,
];
export const LEAN_M_COLORS: ColorKey[] = ["black", "whitemarble", "translucent-blue", ...PLA_SIX.map((c) => c.key)];
export const LEAN_S_COLORS: ColorKey[] = LEAN_S_COLOR_DEFS.map((c) => c.key);
export const soldColorsForSize = (slug: string, sizeKey?: string): ColorKey[] => {
  if (slug === "hexpot-lean" && sizeKey === "s") return LEAN_S_COLORS;
  return soldColors(slug);
};
export const leanSizeColorLabel = (color: ColorKey | null, sizeKey?: string) => {
  if (!color) return "";
  if (sizeKey === "s") return LEAN_S_COLOR_DEFS.find((c) => c.key === color)?.label ?? colorLabel(color);
  return colorLabel(color);
};
export const mapLeanColorForSize = (color: ColorKey, toSize: string): ColorKey => {
  if (toSize === "s") {
    if (color === "whitemarble") return "white";
    if (color === "translucent-blue") return "lightgray";
  }
  if (toSize === "m") {
    if (color === "white") return "whitemarble";
    if (color === "lightgray") return "translucent-blue";
  }
  return color;
};
export const productImage = (slug: string, color: ColorKey) =>
  COLOR_IMAGE[slug]?.[color] ?? `/products/product-${slug}-${hasColor(slug, color) ? color : "black"}.webp`;
// M は product-{slug}-{color}.webp。S など別サイズは product-{slug}-{sizeKey}-{color}.webp。
export const sizedProductImage = (slug: string, color: ColorKey, sizeKey?: string) => {
  if (!sizeKey || sizeKey === "m") return productImage(slug, color);
  // 2026-12-28: LEAN S は承認済みの差込口付き写真へ切り替える。M の従来写真は変えない。
  if (slug === "hexpot-lean" && sizeKey === "s") {
    return LEAN_S_COLOR_IMAGE[color] ?? productImage(slug, color);
  }
  // HEX POT BOLD の従来色は S 用の商品写真が無い。無いパスを作ると画像が割れるので、ある写真のままにする。
  const mapped = COLOR_IMAGE[slug]?.[color];
  if (slug === "hexpot-bold" && mapped) return mapped;
  return `/products/product-${slug}-${sizeKey}-${color}.webp`;
};
// 2026-10-05 増澤さん「LPがBASEの写真と一緒じゃない。BASEを正にして」: 最初に見せる写真は BASE の1枚目（product-<slug>-base.webp）。
// 色のボタンを押したときだけ、その色の写真に切り替える（color が null の間は BASE の写真）
// 2026-12-13 上り棒セットの1枚目を販売停止前の base.webp（黒）に戻した。白写真への差し替えは 2026-12-05 の販売停止に伴うもの。
// 2026-12-22: 上り棒セットの代表画像は白背景の黒単体（product-noboribo-base.webp）。植物が絡んだアップは商品ページ写真欄の最後尾。
// 2026-12-13: アイアン4型の1枚目と、樹脂版2連・3連の1枚目（黒）を白背景の BASE 写真に差し替え。
// 同じファイル名のまま中身を替えると /_next/image が古い絵を出すため、ファイル名を分けた。
const BASE_IMAGE: Record<string, string> = {
  hex5: "/products/product-hex5-base-wb1213.webp",
  hex3: "/products/product-hex3-base-wb1213.webp",
  hex2: "/products/product-hex2-base-wb1213.webp",
  uneune: "/products/product-uneune-base-wb1213.webp",
  pole2pla: "/products/product-pole2pla-black-wb1213.webp",
  pole3pla: "/products/product-pole3pla-black-wb1213.webp",
  // 2026-12-28: 一覧の1枚目は BASE の LEAN S 1枚目（ブラック）に合わせる。
  "hexpot-lean": "/products/hexpot-lean/s-01-black.webp",
};
export const baseImage = (slug: string) => BASE_IMAGE[slug] ?? `/products/product-${slug}-base.webp`;
export const shownImage = (slug: string, color: ColorKey | null) => (color ? productImage(slug, color) : baseImage(slug));
export const colorLabel = (color: ColorKey | null) => ALL_COLOR_DEFS.find((c) => c.key === color)?.label ?? "";
// 2026-09-29 商品詳細ページの色切替。購入ページなので BASE で実際に選べるバリエーションだけ出す
// （BASE の Meta フィードの種類と一致させる。BASE 側で色を増減したらここも更新）
const SOLD_COLORS: Record<string, ColorKey[]> = {
  hex5: ["black", "white"],
  hex3: ["black", "white"],
  hex2: ["black", "white"],
  uneune: ["black", "white"],
  // 2026-11-22 オレンジ終了。ミニ土入れスコップは ブラック／ライトグレー の2色（白なし）
  // 2026-12-14: 植欲ポットと同じ6色を追加（既存2色の写真はそのまま）
  scoop: ["black", "lightgray", ...PLA_SIX.map((c) => c.key)],
  // 2026-11-22 オレンジ終了。ソイルスティックは ブラック／ライトグレー の2色（白なし）
  soilstick: ["black", "lightgray", ...PLA_SIX.map((c) => c.key)],
  // 2026-11-22 オレンジ終了。2026-12-05 にブラックを止め、2026-12-13 増澤さん「登り棒はブラック再販して」で3色に戻した。
  noboribo: ["black", "lightgray", "white", ...PLA_SIX.map((c) => c.key)],
  // 2026-11-22 オレンジ終了。六角形ハンギング鉢はブラック／ライトグレー／ホワイトの3色
  hexhanging: ["black", "lightgray", "white", ...PLA_SIX.map((c) => c.key)],
  // 2026-10-16 2本セット（BASE 162185287）はブラック／ホワイトを選べるが、2本そろいの色違い写真が無い
  // （BASEの5枚もブラックの実写＋カラー説明図）。無い写真を合成して出さないので色ボタンは出さず1枚目のみ
  // 2026-10-24 壁掛け六角鉢セットは4色販売だが実写はブラックのみ。無い写真を合成しないので色ボタンは出さない
  "hexwall-set": [],
  hexwallpot: [],
  hexwallplate: [],
  // 2026-11-19 HEX POT BOLD はホワイトマーブル／ブラック。HEX POT LEAN はブラック／ホワイトマーブル／半透明ライトブルー。
  // 2026-12-14: 従来色を先に、追加の6色をその後ろに出す。ボタンの並びは商品ごとにこの配列の順（ALL_COLOR_DEFS の順ではない）。
  // 追加6色だけ M/S の写真がある。従来色は COLOR_IMAGE の既存写真。
  "hexpot-bold": ["whitemarble", "black", ...PLA_SIX.map((c) => c.key)],
  // M の販売色。S は soldColorsForSize でホワイト／ライトグレーに切り替える。
  "hexpot-lean": ["black", "whitemarble", "translucent-blue", ...PLA_SIX.map((c) => c.key)],
  // 2026-12-02: 樹脂版支柱はブラック／ホワイト／ライトグレー／ライトブルーの4色（ライトブルーは半透明）
  // 2026-12-14: 同じ6色を追加。既存4色の写真はそのまま。素材名はサイトに出さない。
  pole3pla: ["black", "white", "lightgray", "lightblue", ...PLA_SIX.map((c) => c.key)],
  pole2pla: ["black", "white", "lightgray", "lightblue", ...PLA_SIX.map((c) => c.key)],
};
export const soldColors = (slug: string): ColorKey[] => SOLD_COLORS[slug] ?? COLORS.map((c) => c.key);
// 2026-10-10 EC店長#7597: ホーム・商品一覧・カテゴリの色ボタンは全4色固定なので、その商品に存在しない配色を押すと
// 中身は base のままなのに alt だけ「（ホワイト）」になっていた（丸鉢スタンドのホワイト用ファイルは base と同一）。
// 2026-11-22 オレンジは販売色から外した。写真が無い色だけを除外し、base 画像＋色名なしの alt に戻す方針は残す。
const NO_PHOTO_COLORS: Record<string, ColorKey[]> = {
  scoop: ["white"],
  soilstick: ["white"],
  // 2026-10-25 壁掛け六角鉢シリーズは色違い写真が未作成。一覧で色を押すと画像が割れていた
  "hexwall-set": ["black", "white", "lightgray"],
  hexwallpot: ["black", "white", "lightgray"],
  hexwallplate: ["black", "white", "lightgray"],
  // 2026-11-19 HEX POT BOLD / HEX POT LEAN は色別の一覧用写真を作っていない（色名もホワイトマーブルなど）。一覧で色を押しても1枚目のまま
  "hexpot-bold": ["black", "white", "lightgray"],
  "hexpot-lean": ["black", "white", "lightgray"],
};
const LIGHTBLUE_SLUGS = new Set(["pole3pla", "pole2pla"]);
const HEXPOT_ORIGINAL_KEYS = new Set<ColorKey>(HEXPOT_ORIGINAL.map((c) => c.key));
export const hasColorPhoto = (slug: string, color: ColorKey | null): color is ColorKey =>
  color !== null
  && !(NO_PHOTO_COLORS[slug] ?? []).includes(color)
  && (color !== "lightblue" || LIGHTBLUE_SLUGS.has(slug))
  && (!PLA_SIX_KEYS.has(color) || PLA_SIX_SLUGS.has(slug))
  && (!HEXPOT_ORIGINAL_KEYS.has(color) || Boolean(COLOR_IMAGE[slug]?.[color]));
/** そのページにライトブルーの商品があるときだけ4色目のボタンを出す */
export const listingColors = (slugs: string[]) =>
  slugs.some((s) => soldColors(s).includes("lightblue")) ? COLOR_DEFS : COLORS;
export const shownProductAlt = (slug: string, name: string, color: ColorKey | null) => {
  const label = shownColorLabel(slug, color);
  return label ? `${name}（${label}）` : name;
};
/** 一覧系の表示画像。その配色の写真が無い色のときは BASE の1枚目に戻す */
export const shownImageFor = (slug: string, color: ColorKey | null) =>
  shownImage(slug, hasColorPhoto(slug, color) ? color : null);
/** 一覧系の alt に付ける色名。その配色の写真が無い色のときは空（色名を書かない） */
export const shownColorLabel = (slug: string, color: ColorKey | null) =>
  hasColorPhoto(slug, color) ? colorLabel(color) : "";
