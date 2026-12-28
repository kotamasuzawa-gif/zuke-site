// 商品マスタ（単一の正）。スペックは BASE 本店の商品ページ実記載と一致させること。
// 2026-08-22 SEO強化: 商品ごとの内部ページを新設し、ここを共通データ源にした。
import { POLE2PLA_PUBLISHED } from "./publish";
import { PLA_SIX } from "./colors";

const PLA_SIX_SLASH = PLA_SIX.map((c) => c.label).join("／");
const PLA_SIX_COMMA = PLA_SIX.map((c) => c.label).join("、");

export type MaterialKind = "iron" | "pla";
export type CategoryKey = "pole" | "climb" | "hanging" | "pot" | "tool";

export type Product = {
  slug: string;
  /** サイト内表示用の短い名前 */
  name: string;
  /** BASE 上の正式名称（構造化データ・alt に使用） */
  fullName: string;
  price: number;
  /** 素材系統（導線用）: アイアン / 樹脂 */
  kind: MaterialKind;
  /** カテゴリ（導線用）: 支柱 / 鉢・セット / 園芸道具 */
  category: CategoryKey;
  image: string;
  /**
   * 商品ページのメイン画像で、色を選ぶ前に出す写真。未指定なら BASE の1枚目。
   * 一覧・OG・JSON-LD には使わない。
   * 2026-11-01 広告・SEO 案、増澤さん承認（17:04 JST）
   */
  initialImage?: string;
  /** SNS共有カード用の画像（未指定なら image）。白背景で輪郭が消える商品用 */
  ogImage?: string;
  /** ogImage のサイズ（未指定なら1200x1200の正方形扱い）。横長OG画像を使う商品で指定 */
  ogWidth?: number;
  ogHeight?: number;
  /** ogImage が正方形でない場合に、Facebook等向けの正方形版を追加で渡す */
  ogImageSquare?: string;
  baseUrl: string;
  /**
   * 同じ商品ページに並べるサイズ。先頭が今までの大きさ（M）。
   * price と baseUrl は先頭（M）と同じ値のまま。name は BASE の商品名。
   * 2026-11-20 HEX POT LEAN / BOLD に S を追加（増澤さん承認）。
   * 2026-11-22 増澤さん承認: 大きい方の表記を L から M に変更。
   */
  sizes?: {
    /** BASE の商品名。例: HEX POT LEAN M */
    name: string;
    /** 画面上のサイズ名。例: Mサイズ */
    label: string;
    price: number;
    baseUrl: string;
    /** 寸法・土の量・色。確定値だけ */
    lines: string[];
  }[];
  /** titleタグが長すぎる(37字超)商品のみ指定する短縮title。未指定なら name｜TITLE_SUFFIX を使う */
  shortTitle?: string;
  /** 一覧・meta description 用の短い説明 */
  summary: string;
  /** 詳細ページのリード文 */
  lead: string;
  height: string;
  /**
   * スペック表の高さラベル。未指定は「高さ」。
   * 2026-11-01 広告・SEO 案、増澤さん承認: 全商品のラベルは変えず、商品ごとに上書きする。
   */
  heightLabel?: string;
  /**
   * 幅。確定値（実測・サイズ図）がある商品だけ入れる。
   * 2026-10-10 EC店長#6718: 高さの違う3商品に「約8cm（差込部）」が雛形で入っていたため任意化。
   * 写真からの推定値を断定して公開しない（根拠のない記述を出さない）。
   */
  width?: string;
  weight?: string;
  /** スペック表の追加行（挿し込み部・耐熱など）。高さ・幅・重さ・素材のあとに出す */
  extraSpecs?: { label: string; value: string }[];
  material: string;
  /**
   * サイズ図（実寸カット）。文字だけでは伝わらない大きさを図でも示す。
   * 図に入れてよいのは確定値だけ（推定値は入れない＝width と同じ方針）。
   */
  sizeImage?: {
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  };
  /**
   * 使用イメージ（実際に植物を入れて飾った写真）。
   * 2026-10-10 EC店長#7590: ヒーローが商品単体カットになり「何に使う物か」がLP上で分からなくなるため、
   * ヒーロー直下に1枚＋キャプションで補う。白背景の物撮りではなく、暮らしの中のカットだけを入れる。
   */
  // 2026-10-15 増澤さん「説明書をLPに載せる動画用に」: 組み立て方の動画（無音・ループ）
  howtoVideo?: { src: string; poster: string; label: string };
  /**
   * 商品ページのサイズ欄の下に出す横長の紹介動画。
   * 2026-12-27 HEX POT LEAN / BOLD の新型3D映像。既存の写真欄はそのまま残す。
   */
  productVideo?: {
    src: string;
    poster: string;
    label: string;
    heading: string;
    caption: string;
  };
  // 2026-10-20 EC店長#11643: 実際に使っているところのリール（受注5点は全点がリール投稿から24h以内）。
  // 埋め込みではなくリンクで出す（第三者Cookie・外部JSを入れない）
  reel?: { url: string; label: string };
  usageImage?: {
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  };
  /**
   * 中の構造（内側の写真＋説明）。2026-10-11 増澤さん指示: 丸鉢スタンドの内底の六角受けを説明するために新設。
   */
  structure?: {
    src: string;
    alt: string;
    lines: string[];
    width: number;
    height: number;
  };
  /** 新商品バッジ（ホーム・一覧に NEW を出す）。2026-10-11 ミニ土入れスコップ追加時に新設 */
  isNew?: boolean;
  /**
   * 単品ではなく「まとめ買いのセット」。2026-10-16 2本セット（BASE 162185287）追加時に新設。
   * 売り場（一覧・カテゴリ・商品ページ）には出すが、
   * ・卸売ページの商品ラインナップ（1商品1ロット10本単位・樹脂は対象外）には出さない
   * ・「鉄製は◯円から◯円まで◯型」のような型数・価格レンジの集計に混ぜない（セット価格が上限になってしまう）
   */
  isSet?: boolean;
  /**
   * 在庫切れ（BASE の全バリエーション在庫の合計が0）。2026-10-23 EC店長#12795 で新設。
   * Product JSON-LD の offers.availability が全商品 InStock ハードコードで、
   * 在庫0の商品も「在庫あり」として配信していた（Google への不実表示）。true で OutOfStock に切り替える。
   * 在庫が戻ったらこのフラグを外す。判定は BASE が正（/api/base-items の variations.stock 合計）。
   * 2026-10-23 実測: サイト掲載18商品のうち合計0は hex-set-2pcs（162185287）のみ。
   * BASE の visible=1 は「買える」を意味しない（公開のまま在庫0になる）ので visible では判定しない。
   */
  soldOut?: boolean;
  /**
   * soldOut のときに黒ボタンの代わりに出す「いま買える行き先」。2026-10-23 EC店長#12801 で新設。
   * soldOut だけだと表示は「オンラインストアで購入する」のままで、購入ボタンが消えた BASE の
   * ページに送ってしまう（お客様から見れば行き止まり）。href はサイト内の商品ページを指す。
   * 2026-10-26(#13855): BASE を非公開にした商品（404）だけでなく、**visible=1 のまま在庫0** の商品にも使う。
   * 後者のほうが多い（他商品の本文からリンクが来ていると非公開にできないため）。
   * note には「買える色」まで書く（白だけ在庫がある商品へ送って黒を探している人を取りこぼさないため）。
   */
  soldOutAlt?: { href: string; label: string; note?: string };
  /**
   * 在庫の但し書き1行（2026-10-28 EC店長#14595 で新設）。soldOut ではないが「一部の色だけ在庫がある」
   * 商品で、ガイド記事の関連カードに出す。soldOut（全色0）とは別で、購入ボタンは黒のまま＝買える。
   * 理由: hex3(128906974) は BASE で ブラック0・ホワイト2 だが、10月の受注は黒6点・白1点＝
   * 売れているのは黒。但し書きなしでカードを出すと、黒を探している読者が「選べない色」の
   * BASE ページに着地する（880円×6点ぶんの取りこぼし）。
   * 在庫は BASE が正（/api/base-items の variations.stock）。色が戻ったらこの行を外す。
   */
  stockNote?: string;
  /**
   * 商品ページの購入ボタン付近に出す在庫の一言。ガイドカード用の stockNote とは別。
   * soldOut の商品では出さない（表示側で抑止）。
   * 2026-11-01 広告・SEO 案、増澤さん承認
   */
  pageStockNote?: string;
  /**
   * 2026-10-18 SEO: 商品ページ本文（見出し＋段落）。lead・スペック・箇条書きだけでは本文量が足りず、
   * 同カテゴリの別商品とページの中身がほぼ同じになる商品があるため（/products/soilstick が
   * 「クロール済み - インデックス未登録」になった）。入れてよいのは products.ts の確定値と
   * 使い方の説明だけ（推定値・効能の誇張は書かない。width と同じ方針）。
   */
  details?: {
    heading: string;
    paragraphs: string[];
    /**
     * この節の先頭に出す写真。2026-11-20 HEX POT の M/S 寸法写真。
     * 入れてよい寸法は確定値だけ（sizes と同じ）。
     */
    images?: { src: string; alt: string; width: number; height: number }[];
    /**
     * この節の最後に出す文中リンク。BASE 説明文の「商品名＋商品URL」の2行を、
     * サイト内の商品ページへのリンク1つに置き換えるときに使う。
     */
    link?: { before: string; label: string; href: string; after: string };
  }[];
  /** 相性のよい植物 */
  plants: string[];
  /** インテリア文脈での使いどころ */
  scenes: string[];
  /**
   * 期間限定の告知（開始〜終了はJST日付 YYYY-MM-DD。表示側で期間内のみ出す）。
   * 複数指定時は配列の先頭ほど優先（期間が重なる場合は先頭が勝つ）。
   *
   * 2026-10-19 SEO: endDate は「日」までしか持てないので、クーポンが日中に切れる場合は
   * 切れる日の【前日】を入れる。ZUKE2SET の実設定は 2026/10/03 12:00〜2026/10/19 12:00
   * （BASE 管理画面の実読値・Marketing/outbox.md）で、endDate: "2026-10-19" のままだと
   * 12:00〜23:59 の約12時間、失効済みのコードを本番ページで告知し続けていた（10/9 HEX5FREE
   * 事故と同型）。1日ぶん早く消すほうを選ぶ。時刻まで判定したくなったら endAt を足す。
   */
  campaigns?: {
    code: string;
    label: string;
    startDate: string;
    endDate: string;
    note?: string;
  }[];
  /**
   * 2026-10-17 SEO(#10831 EC店長): クーポン期間が終わった日から、同じ位置に出すまとめ買いの理由。
   * クーポン告知を「消して終わり」にすると、その枠のまとめ買い訴求がゼロになる（CVRが落ちる）。
   * 期間限定ではないので日付を持たず、activeCampaign が無い時だけ出す。
   */
  bundleNote?: string;
  /**
   * 2026-10-27 EC店長#14267: 購入ボタンの直下に出す「お好みの色で選びたい／鉢までそろえたい方」への別案。
   * アイアン製は黒・白の2色しかなく、BASE の在庫は色単位で途切れる（hex3 は 10/27 実読でブラック0・
   * ホワイトのみ＝黒目当てのお客様はこのページで行き止まりになる）。下の PAIRINGS は本文を読み進めないと
   * 見えないので、価格・購入ボタンと同じ画面に常設の受け皿を置く。
   * 書いてよいのは選べる色・中身だけ。在庫数や「完売」「残りわずか」は書かない
   *   （サイトは BASE の在庫を自動更新しないので、書いた瞬間から嘘になりうる）。
   * 価格も note に書かない（price から自動で出す。値上げ・値下げでズレないため bundleNote と同じ方針）。
   */
  altPicks?: { lead: string; items: { slug: string; note: string }[] };
  /**
   * 商品ページの「写真」欄に並べる写真（BASE と同じ順）。2026-11-19 HEX POT BOLD 追加時に新設。
   * 色ボタンで切り替える1枚とは別に、角度違いも残す。JSON-LD の image にも使う。
   */
  gallery?: { src: string; alt: string; imageColor?: boolean }[];
  /**
   * 色ボタンでサイズを切り替える（HEX POT の M/S）。2026-12-14。
   * key が "m" の写真は product-{slug}-{color}.webp。
   * それ以外は product-{slug}-{key}-{color}.webp。
   */
  colorSizes?: { key: string; label: string }[];
  /**
   * BASE で選べる色の名前（COLORS に無い色名の商品だけ。JSON-LD の color に使う）。2026-11-19 新設。
   */
  colorNames?: string[];
  /** 卸売ページの樹脂製品一覧に出さない（卸の条件が決まっていない商品）。2026-11-19 新設 */
  notWholesale?: boolean;
  /**
   * 廃盤。true のあいだは一覧・絞り込み・コレクション・ガイドの購入導線・FAQ・
   * トップ・卸・サイトマップ・構造化データに出さない。データは残す。
   * 商品URLは /products へ 301。2026-12-02 増澤さん「絞り込みで廃盤商品が出てくる」。
   */
  discontinued?: boolean;
};

export const SHOP = "https://shop.zukeplants.com";
// 2026-10-07 EC店長依頼(#4631): BASE注文をzukeplants.com経由と切り分けられるよう、
// 購入リンク（クリックして実際にBASEへ出ていくもの）にUTMを付与する。JSON-LD等の正規URLには付けない。
export const withUtm = (url: string, utmContent?: string) => {
  const base = `${url}${url.includes("?") ? "&" : "?"}utm_source=zukeplants_guide`;
  return utmContent ? `${base}&utm_content=${utmContent}` : base;
};
/** 送料（BASE 本店の記載と同期。2026-09-29 BASE に合わせて修正: ヤマト宅急便・地域/サイズ別 ¥940〜¥2,200、¥5,500以上で無料） */
export const SHIPPING = { feeFrom: 940, freeOver: 5500 };
// 2026-12-02: 樹脂版支柱（pole3pla / pole2pla）は4色（ライトブルーは半透明）。pole2pla は高さ約19.5cm。
// 公開は publish.ts の POLE2PLA_PUBLISHED。アイアン製2連（約19.5cm）とは別商品。

// 2026-10-05 増澤さん「LPがBASEの写真と一緒じゃない。BASEを正にして」: 一覧・詳細の1枚目(image)は BASE の1枚目と同じ写真にする（product-<slug>-base.webp は BASE から取得）
// 2026-12-27: HEX POT LEAN / BOLD の新型3D映像。両ページで同じファイルを使う。
const HEXPOT_LEAN_BOLD_VIDEO = {
  src: "/video/hexpot-lean-bold-3d.mp4",
  poster: "/video/hexpot-lean-bold-3d-poster.webp",
  label: "HEX POT LEAN と HEX POT BOLD の組み立て、受け皿、六角形の樹脂支柱の差し込み、4サイズ比較の映像",
  heading: "組み立てとサイズ",
  caption:
    "本体、外せる底部、格子、受け皿が組み上がり、受け皿に乗せたあと、内側の差し込み口へ六角形の樹脂支柱を差す様子です。最後に HEX POT BOLD と HEX POT LEAN の S・M、4サイズを並べて比べられます。※動画は組み立てと差し込み構造のイメージです。支柱の差込口は Sサイズ（LEAN S・BOLD S）のみに対応し、Mサイズには差込口はありません。",
} as const;

export const PRODUCTS: Product[] = [
// 2026-10-14 増澤さん「人気なものは上の方に。数もある程度絞る」: 並びは人気順（BASE 販売数ベース）。
// 根拠: マイビジ /api/base-sales（BASE 売上 全期間 2025-11〜2026-10-14・商品×色を合算）
//   5つの六角形 71本 > 3つの六角形 52本 > 2つの六角形 30本 > うねうね 18本 > 六角鉢セット3 2点 > 六角鉢セット2 1点
//   → 新商品（上り棒セット/ソイルスティック/ミニ土入れスコップ）は実績が少ないので NEW 枠として人気商品の直後
//   → 以降は販売0件（六角鉢・丸鉢スタンド・樹脂支柱・拡張パーツ・留め具）。ホームは HOME_FEATURED で8点に絞る
  {
    slug: "hex5",
    kind: "iron",
    category: "pole",
    // 2026-11-01: 手動の soldOut を外した。購入は baseUrl（BASE 117375069）へ。
    // 2026-10-26 に付けていた soldOut と soldOutAlt（上り棒セットへの振り替え）は削除。
    // 価格FAQは hex5 を含めた4型（商品名の括弧なし。HomeFaq.tsx）。stockNote は付けない。price は 1,320 のまま。
    // 2026-11-21: 商品名は BASE 公開ページのタイトル。旧サブタイトル（用途の一文）は lead / summary に残す。
    name: 'PLANTS POLE "5つの六角形" 39cm アイアン',
    fullName: 'PLANTS POLE "5つの六角形" 39cm アイアン',
    // 2026-10-17 SEO(#10850): 販売数1位（全期間71本・L126）なのに shortTitle が無く、title が
    // 商品名＋カテゴリ固定文（"5つの六角形"｜観葉植物の園芸支柱）＝用途も高さも価格も出ていなかった。
    // 入れる言葉はGSCに実在するクエリと products.ts の確定値だけ: /products/hex5 は直近3か月で
    // 10表示・0クリック・平均順位3.5（10/17 GSC実査）で、サイトに来ているモンステラ系クエリは
    // 40表示・0クリック（「モンステラ 自立しない」6 /「垂らす」4 /「倒れる」4 /「支柱」4）。
    // 39cm = height の確定値、モンステラ・ポトス = plants の記載。
    shortTitle: 'PLANTS POLE "5つの六角形" 39cm アイアン {price}｜モンステラ・ポトスを立ち上げる園芸支柱',
    price: 1320,
    // 2026-12-13: 一覧・商品ページの1枚目を白背景の BASE 写真に差し替え。OG の横長は変えない。
    image: "/products/product-hex5-base-wb1213.webp",
    // 2026-10-06 SEO: 1.91:1クロップでトレリス上部が切れる指摘→横長OGに差し替え
    ogImage: "/products/product-hex5-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    baseUrl: `${SHOP}/items/117375069`,
    summary:
      "六角形を5つ連ねた全長約39cmの園芸支柱。アイアン製で6〜8号鉢が目安、モンステラやポトスなど伸びる蔓性の観葉植物をインテリアグリーンとして美しく仕立てられます。",
    lead:
      "シリーズでいちばん背が高い、主役になるサイズ。六角形を5つ連ねた独自のフォルムが、植物を支えながらそのまま部屋のオブジェとして成立します。伸び盛りのモンステラやポトスを、垂れ流しではなく「立ち上げて魅せる」ための一本です。",
    height: "約39cm（全長・差込部含む）",
    // 2026-10-10 EC店長#6733: 旧「約7cm（差込部）」も雛形の使い回しの疑いが濃い（デザイナー#6727 の3型突き合わせ＝
    // 同じ六角形部品を同じ千鳥配置で連ねた構造なのに 2つ=8cm／3つ=8cm／5つ=7cm と型ごとに違う理由がない）。
    // 写真からの実測は不可なので推定値への書き換えはせず、アイアン4商品そろえて幅の記載を外す。
    weight: "約91g",
    material: "アイアンスチール",
    plants: ["モンステラ", "ポトス", "フィロデンドロン", "シンゴニウム"],
    scenes: [
      "リビングの主役グリーンを立ち上げて見せる",
      "棚や家具の上で、高さのアクセントをつくる",
      "伸びすぎて垂れてきた蔓を上方向に誘引し直す",
    ],
    // 2026-10-06 EC店長決定(#4304): 期間で切替。10/8-10/14はHEX5FREE単独(ZUKE2SETと併用不可・先頭優先)。
    // 2026-10-10 SEO: HEX5FREE はBASE側のクーポン本体が未作成のまま（10/9にお客様が「利用できないクーポンです」に遭遇・
    // mistakes.md 2026-10-09 14:4x）。実在しないコードを本番ページで告知し続けないため先頭の1行を削除し、
    // 実在と割引率を実注文で照合済みのZUKE2SET単独に戻した。作成されたら改めて先頭に戻す。
    campaigns: [
      {
        code: "ZUKE2SET",
        label: "支柱2点以上・合計1,600円以上で10%OFF",
        startDate: "2026-10-06",
        endDate: "2026-10-18",
        note: "購入画面でコードを入力",
      },
    ],
    // 2026-10-17 SEO: ZUKE2SET 失効（10/19 23:59）後のこの枠の受け皿。EC店長 #10831 の差し替え方針に揃える
    // 2026-10-26(#13855): 本品が完売するので「3本立て」は組めない。買える2本の案内に書き換え。
    bundleNote:
      '「3つの六角形」（約22cm）と「2つの六角形」（約19.5cm）を組み合わせると、高さに差をつけて株の表情を作れます。一緒にご注文いただくと送料は1配送分です。',
  },
  {
    slug: "hex3",
    kind: "iron",
    category: "pole",
    name: 'PLANTS POLE "3つの六角形" 22cm アイアン',
    fullName: 'PLANTS POLE "3つの六角形" 22cm アイアン',
    // 2026-10-14 SEO(#8901/#8919): 10/15リールのキャプション軸「伸びた蔓が、インテリアの一部に」と検索結果の言葉を揃える
    shortTitle: 'PLANTS POLE "3つの六角形" 22cm アイアン {price}｜伸びた蔓をインテリアの一部にする園芸支柱',
    price: 880,
    // 2026-12-13: 一覧・商品ページの1枚目を白背景の BASE 写真に差し替え。OG の横長は変えない。
    image: "/products/product-hex3-base-wb1213.webp",
    // 2026-10-04 SEO: summary_large_image(1.91:1)で正方形og画像の上下が切れる指摘→横長OGに差し替え
    ogImage: "/products/product-hex3-black-ogwide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hex3-black-1200x1200.jpg",
    baseUrl: `${SHOP}/items/128906974`,
    // 2026-10-28 EC店長(#14595): BASE 実測 ブラック0・ホワイト2（合計2）。黒の補充は増澤さんが見送り済みで
    // 戻る経路が無いため、完売扱い（soldOut）にはせずカードに色の但し書きだけ出す。
    stockNote: "いまホワイトのみ（ブラックは品切れ）",
    summary:
      "伸びた蔓が、インテリアの一部に。六角形を3つ連ねた高さ約22cmのアイアン製園芸支柱。2.5〜5号鉢が目安で、ホヤなど小さめの蔓性植物に。デスクや棚の上にも収まります。",
    lead:
      "小さめの鉢にちょうどいい、高さ約22cmのミドルサイズ。場所を取らないので、デスクや棚の上など、近くで眺めるグリーンに向いています。空間を圧迫せずに、株元からの立ち上がりだけを綺麗に見せられます。",
    height: "約22cm",
    // 2026-10-10 EC店長#6718: 「約8cm（差込部）」は雛形の使い回しだったため削除（確定値なし）
    // 2026-10-10 デザイナー#6729 納品のBASE5枚目と同じ図。幅表記を消したぶんをサイズ図で埋める
    sizeImage: {
      src: "/products/base-128906974-05-size.jpg",
      alt: 'PLANTS POLE "3つの六角形" 22cm アイアンの寸法図。高さ 約22cm。',
      caption: "高さ 約22cm。2.5〜5号前後の鉢が目安です（写真はブラック）。",
      width: 1600,
      height: 1600,
    },
    material: "アイアンスチール",
    plants: ["ホヤ", "小ぶりの蔓性植物", "育ちはじめの若い株"],
    scenes: [
      "デスクや窓辺の小さな鉢に高さを出す",
      "棚の中段など、天井までの余白が少ない場所に",
      "大きく育てる前の、仮の仕立てとして",
    ],
    // 2026-10-06 EC店長承認(#4298): hex2/hex3/hex5まとめ買いクーポン
    // 2026-10-10 SEO: 実条件（合計1,600円以上・コード入力）が欠けていたため追記。3つの六角形2点=1,760円で条件を満たす
    campaigns: [
      {
        code: "ZUKE2SET",
        label: "支柱2点以上・合計1,600円以上で10%OFF",
        startDate: "2026-10-06",
        endDate: "2026-10-18",
        note: "購入画面でコードを入力",
      },
    ],
    // 2026-10-17 SEO: ZUKE2SET 失効後の受け皿。
    // 当初「黒＋白の2本が一番人気」と書いたが誤り（EC店長 #10838 の指摘）。/api/base-orders の全20件を
    // SEO側でも再集計し、支柱2本以上の注文10件のうち黒＋白のミックスは0件（同一商品の複数本は全部同色）、
    // 品種の組み合わせは「3つ＋5つの六角形」4件が最多と確認。実績どおりの文面に差し替える。
    // 2026-10-17 追記: この文から「2,200円」を外した。同じページの PAIRINGS 先頭が同じ2本のセット
    // (hex-set-2pcs・1,980円) なので、単品2点の2,200円を併記すると「220円おトク」のカードと矛盾し、
    // 高い買い方を案内することになる（line 803 の方針「価格は note に書かない」と同じ理由）。
    bundleNote:
      "高さ約19.5cmの「2つの六角形」との2本立てなら、同じ色で小鉢と大きめの鉢を揃えられます。一緒にご注文いただくと送料は1配送分でお届けします。",
    // 2026-10-27 EC店長#14267: 本品はアイアン＝黒・白の2色のみで、BASE の在庫はブラックが0（10/27 実読）。
    // 黒で探しているお客様の行き先がこのページから無く、本文1行目のリンク先（2本セット 162185287）も在庫0。
    // 色で選びたい人＝樹脂版（4色）、鉢までそろえたい人＝HEX POT LEAN へ常設で振る。
    // 上り棒セット3,980円は外した（880円の単品を見ているお客様に4.5倍は飛びすぎ）。
    // 2026-12-01: 六角鉢セットは廃盤。2026-12-02: 旧「六角鉢＋受け皿」も廃盤のため HEX POT LEAN へ差し替え。
    altPicks: {
      lead: "お好みの色で選びたい方・鉢までそろえたい方は、こちらもどうぞ。",
      items: [
        { slug: "pole3pla", note: "同じ3連の樹脂版。ブラック／ホワイト／ライトグレー／ライトブルーの4色" },
        { slug: "hexpot-lean", note: "Sサイズ（LEAN S）の差し込み口に、樹脂版の支柱を差し込めます。Mサイズに差込口はありません" },
      ],
    },
  },
  {
    slug: "hex2",
    kind: "iron",
    category: "pole",
    name: 'PLANTS POLE "2つの六角形" 19.5cm アイアン',
    fullName: 'PLANTS POLE "2つの六角形" 19.5cm アイアン',
    price: 770,
    // 2026-12-13: 一覧・商品ページの1枚目を白背景の BASE 写真に差し替え。OG の横長は変えない。
    image: "/products/product-hex2-base-wb1213.webp",
    // 2026-10-06 SEO: 1.91:1クロップで欠ける指摘→横長OGに差し替え
    ogImage: "/products/product-hex2-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    baseUrl: `${SHOP}/items/124680568`,
    summary:
      "六角形を2つ連ねた高さ約19.5cmの園芸支柱。亀甲竜など背の低い蔓性植物と好相性。アイアン製で最も手に取りやすい¥770。",
    lead:
      "アイアン製のシリーズでいちばん小さく、いちばん手に取りやすい一本。高さ約19.5cmと低いので、亀甲竜のようにこれから蔓を伸ばす植物の「最初の一手」に向いています。まず1つ試してみたい方にもおすすめです。",
    height: "約19.5cm",
    // 2026-10-10 EC店長#6718: 「約8cm（差込部）」は雛形の使い回しだったため削除（確定値なし）
    material: "アイアンスチール",
    plants: ["亀甲竜", "背の低い蔓性植物", "これから蔓を伸ばす株"],
    scenes: [
      "小鉢のワンポイントとして",
      "蔓が伸び始めたばかりの株の誘引スタートに",
      "複数の鉢に並べて、シリーズで揃える",
    ],
    // 2026-10-06 EC店長承認(#4298): hex2/hex3/hex5まとめ買いクーポン
    // 2026-10-10 SEO: 2つの六角形は2点でも1,540円で合計1,600円の条件に届かないため、
    // 「2点以上で10%OFF」だけの表記は誤り（10/9 HEX5FREE と同型）。条件と組み合わせ例を明記する
    campaigns: [
      {
        code: "ZUKE2SET",
        label: "支柱2点以上・合計1,600円以上で10%OFF",
        startDate: "2026-10-06",
        endDate: "2026-10-18",
        note: "購入画面でコードを入力。2つの六角形2点=1,540円は条件未達",
      },
    ],
    // 2026-10-17 SEO: ZUKE2SET 失効後の受け皿。条件未達の注意書きは不要になるので、組み合わせの提案に置き換える
    bundleNote:
      '「3つの六角形」と合わせると高さ19.5cm＋22cmの2本立て（合計1,650円）になります。一緒にご注文いただくと送料は1配送分です。',
  },
  {
    slug: "uneune",
    kind: "iron",
    category: "pole",
    name: 'PLANTS POLE "うねうね" 35cm アイアン',
    // {price} は generateMetadata が price から「1,320円」に置換。末尾の｜ZUKE は layout の title template。
    // 旧サブタイトル「横に広がる観葉植物の支柱」は shortTitle の後半と lead に残す。
    fullName: 'PLANTS POLE "うねうね" 35cm アイアン',
    // 2026-10-17 SEO(#10800): 売上の中心3商品のうち、うねうねだけ shortTitle が無く
    // title が「PLANTS POLE "うねうね"｜観葉植物の園芸支柱」= 価格も用途も出ていなかった。
    // hex3 / noboribo と同じ「商品名＋価格＋中身」の型に揃える（商品名は変えない）
    shortTitle: 'PLANTS POLE "うねうね" 35cm アイアン {price}｜横に広がる観葉植物の支柱',
    price: 1320,
    // 2026-12-13: 一覧と、色を選ぶ前の商品ページ1枚目を同じ白背景の BASE 写真にする。OG の横長は変えない。
    image: "/products/product-uneune-base-wb1213.webp",
    initialImage: "/products/product-uneune-base-wb1213.webp",
    // 2026-10-06 SEO: 共有カードが汎用og.jpgだったので横長画像を追加（デザイナー制作）
    ogImage: "/products/product-uneune-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    baseUrl: `${SHOP}/items/130117282`,
    // 2026-10-28 EC店長(#14599 の handoff): BASE /api/base-items を実読して ブラック0・ホワイト24（合計24）。
    // hex3 と同じ「黒だけ品切れ・白は買える」状態なので、hex3 と同文の但し書きを出す（soldOut にはしない）。
    // 白24点は当面尽きないので soldOut への切り替え予定は無い。黒が戻る経路も無い（declined.md 2026-10-03 / 10-06）。
    stockNote: "いまホワイトのみ（ブラックは品切れ）",
    // 2026-11-01 広告・SEO 案、増澤さん承認: 商品ページだけの在庫一言。stockNote（ガイドカード）は変えない。
    pageStockNote: "いまホワイトのみ（ブラックは2月ごろ再入荷予定）",
    summary:
      "横に広がって姿が乱れた観葉植物を、内側へ寄せて整えるアイアン製の支柱。全長約35cm、幅約12cmで、5〜7号鉢が目安。アロカシアやポトスに。",
    lead:
      "横に広がってしまった観葉植物を、内側へ寄せて整える支柱です。左右にうねる形なので、まっすぐな支柱では止められない横向きの茎も、1本で何か所も押さえられます。アロカシアやポトスに。",
    height: "約35cm",
    // 2026-11-01 広告・SEO 案、増澤さん承認: スペック表のラベルだけ「全長」。height の値は変えない。
    heightLabel: "全長",
    // 2026-10-10 EC店長#6718: 旧「約8cm（差込部）」は雛形。10/10納品のサイズ図の確定値に差し替え
    // 2026-11-01 広告・SEO 案、増澤さん承認: 幅の表示文言。サイズ図のキャプションは変えない。
    width: "約12cm（いちばん広いところ）",
    // 2026-10-10 デザイナー納品のBASE5枚目と同じ図。幅表記を消したぶんをサイズ図で埋める（#6730）
    sizeImage: {
      src: "/products/base-130117282-05-size.jpg",
      alt: 'PLANTS POLE "うねうね" 35cm アイアンの寸法図。全長 約35cm、うねうね部 約12cm。',
      caption: "全長 約35cm／うねうね部 約12cm。5〜7号前後の鉢が目安です（写真はホワイト）。",
      width: 1600,
      height: 1600,
    },
    material: "アイアンスチール",
    plants: ["アロカシア", "モンステラ", "ポトス", "葉が横に広がる観葉植物"],
    scenes: [
      "横に広がった株を、まとまったシルエットに整える",
      "曲線が主役になるので、直線的な家具の上でアクセントに",
      "鉢だけでは物足りない足元に、動きを足す",
    ],
  },

  {
    // 2026-11-19 新商品: HEX POT BOLD（BASE 166371542・11/19 公開）。増澤さん承認（秘書経由「zukeplants.comにHEX POT BOLDを追加して本番に出してよい」）。
    // 説明の最後の2行（縦長の形の商品名と BASE の URL）は、サイト上では /products/hexpot-lean へのリンクにする。
    // 支柱の差込口は無いので、カテゴリ pot の既定 title（支柱が差せる六角鉢）は使わず shortTitle を指定。
    // 2026-11-20 増澤さん承認: 今の大きさを Lサイズ（当時の商品名 HEX POT BOLD L・BASE 166371542・3,780円）と明記し、
    // Sサイズ（HEX POT BOLD S・BASE 166527833・2,480円）を同じページに追加。ページURLは /products/hexpot-bold のまま。
    // 2026-11-22 増澤さん承認: 大きい方の表記を Mサイズ（HEX POT BOLD M）に変更。寸法・価格・BASEのリンク・ページURL・画像ファイルは変えない。表示タイトルは sizes から組み立てる。
    // 2026-12-27: 正規仕様（差し込み口付き）の確定STL計測寸法へ更新。写真・価格・カラーは変えない。
    // 2026-12-28 増澤さん決定: Sサイズのみ差込口付き改良版。Mサイズは前回バージョン（差込口なし）を継続。改良版Mはなし。
    slug: "hexpot-bold",
    kind: "pla",
    category: "pot",
    isNew: true,
    productVideo: HEXPOT_LEAN_BOLD_VIDEO,
    name: "HEX POT BOLD",
    fullName: "HEX POT BOLD M／HEX POT BOLD S",
    shortTitle: "HEX POT BOLD M {price}／HEX POT BOLD S 1,980円｜ぼってりした六角形のスリット鉢",
    price: 2980,
    image: "/products/product-hexpot-bold-base.webp",
    ogImage: "/products/product-hexpot-bold-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hexpot-bold-og.jpg",
    baseUrl: `${SHOP}/items/166371542`,
    sizes: [
      {
        name: "HEX POT BOLD M",
        label: "Mサイズ",
        price: 2980,
        baseUrl: `${SHOP}/items/166371542`,
        lines: [
          "本体：対辺117mm（角から角まで135mm）、高さ77mm",
          "セットの高さ：104mm",
          "受け皿：一辺120mm、高さ16mm",
          "土の量：約650ml（4号鉢弱が目安）",
          "支柱の差込口：なし",
          `カラー：ホワイトマーブル、ブラック、${PLA_SIX_COMMA}`,
        ],
      },
      {
        name: "HEX POT BOLD S",
        label: "Sサイズ",
        price: 1980,
        baseUrl: `${SHOP}/items/166527833`,
        lines: [
          "本体外寸：対辺69.86mm（角から角まで79.92mm）",
          "開口部内寸：対辺65.38mm（角から角まで74.75mm）",
          "内側の深さ目安：72.5mm",
          "本体高さ：61.6mm",
          "セット全高：83.2mm",
          "受け皿外寸：93.82×93.17×12.8mm（LEAN Sとサイズ共通。側面ロゴ「ZUKE」）",
          "差し込み口：深さ30mm・向かい合う2面",
          `カラー：ブラック、ホワイトマーブル、${PLA_SIX_COMMA}`,
        ],
      },
    ],
    summary:
      `3Dプリントで作った、ぼってりした形の六角形スリット鉢。本体・外せる底部・格子・受け皿の4つのセットです。HEX POT BOLD M（Mサイズ）は対辺117mm・高さ77mm・土の量約650ml、2,980円。Mサイズに支柱の差込口はありません。HEX POT BOLD S（Sサイズ）は本体外寸の対辺69.86mm・本体高さ61.6mm・セット全高83.2mm、1,980円。Sサイズの内側の向かい合う2面に、樹脂版「2つの六角形」「3つの六角形」を差し込める差し込み口（深さ30mm）があります。Sサイズの受け皿は HEX POT LEAN S とサイズ共通です。ホワイトマーブル／ブラック／${PLA_SIX_SLASH}。ご注文から7日以内に発送します。`,
    lead:
      "3Dプリントで作った、ぼってりした形の六角形スリット鉢です。本体、外せる底部、格子、受け皿の4つがセットになっています。HEX POT BOLD M（Mサイズ）に支柱の差込口はありません。HEX POT BOLD S（Sサイズ）は内側の向かい合う2面に、樹脂版「2つの六角形」「3つの六角形」をそのまま差し込める差し込み口（深さ30mm）があります。",
    height: "Mサイズ 本体77mm・セット104mm／Sサイズ 本体61.6mm・セット83.2mm",
    width: "Mサイズ 対辺117mm（角から角まで135mm）／Sサイズ 対辺69.86mm（角から角まで79.92mm）",
    material: "3Dプリント",
    extraSpecs: [
      { label: "差し込み口", value: "Sサイズのみ。深さ30mm・向かい合う2面。樹脂版「2つの六角形」「3つの六角形」を差し込めます。Mサイズに差込口はありません" },
      { label: "受け皿", value: "Sサイズは LEAN S とサイズ共通（93.82×93.17×12.8mm）。側面ロゴは「ZUKE」。Mサイズは一辺120mm、高さ16mm" },
    ],
    colorNames: ["ホワイトマーブル", "ブラック", ...PLA_SIX.map((c) => c.label)],
    colorSizes: [
      { key: "m", label: "Mサイズ" },
      { key: "s", label: "Sサイズ" },
    ],
    details: [
      {
        heading: "サイズ",
        images: [
          {
            src: "/products/hexpot-bold/09-bold-l-s-pair-dim-l.webp",
            alt: "HEX POT BOLD のMサイズとSサイズを並べた寸法写真（ホワイトマーブル）",
            width: 1200,
            height: 1200,
          },
          {
            src: "/products/hexpot-bold/10-bold-s-dim.webp",
            alt: "HEX POT BOLD S（Sサイズ・ホワイトマーブル）の寸法写真",
            width: 1200,
            height: 1200,
          },
        ],
        paragraphs: [
          "HEX POT BOLD M（Mサイズ）",
          "本体：対辺117mm（角から角まで135mm）、高さ77mm",
          "受け皿を含むセットの高さ：104mm",
          "受け皿：一辺120mm、高さ16mm",
          "土の量：約650ml（4号鉢弱が目安です）",
          "支柱の差込口はありません。",
          "HEX POT BOLD S（Sサイズ）",
          "本体外寸：対辺69.86mm（角から角まで79.92mm）",
          "開口部内寸：対辺65.38mm（角から角まで74.75mm）",
          "内側の深さ目安：72.5mm",
          "本体高さ：61.6mm",
          "受け皿を含むセット全高：83.2mm",
          "受け皿外寸：93.82×93.17×12.8mm（HEX POT LEAN Sとサイズ共通。側面ロゴ「ZUKE」）",
          "差し込み口：深さ30mm・向かい合う2面",
        ],
      },
      {
        heading: "セット内容",
        paragraphs: [
          "本体、外せる底部、格子、受け皿",
          "底部は本体に差し込み、ひねって留めます。",
          "底のスリットには鉢底ネットを敷いてお使いください。",
          "Sサイズの受け皿は HEX POT LEAN S とサイズ共通です。側面のロゴは「ZUKE」です。Mサイズの受け皿は一辺120mm、高さ16mmです。",
        ],
      },
      {
        heading: "差し込み口",
        paragraphs: [
          "Sサイズ（HEX POT BOLD S）の内側の向かい合う2面に、六角形の樹脂支柱をそのまま差し込める差し込み口があります。深さは30mmです。",
          "差し込めるのは、樹脂版「2つの六角形」と樹脂版「3つの六角形」です。支柱は付属しません。",
          "Mサイズ（HEX POT BOLD M）に支柱の差込口はありません。",
        ],
      },
      {
        heading: "カラー",
        paragraphs: [`ホワイトマーブル、ブラック、${PLA_SIX_COMMA}（Mサイズ・Sサイズとも）`],
      },
      {
        heading: "ご注意",
        paragraphs: [
          "Mサイズは支柱の差込口はありません。",
          "Mサイズは本体の角が受け皿より少し外に出ています。水やりは鉢の内側に向けてください。",
        ],
        // BASE の最後の2行（商品名と https://shop.zukeplants.com/items/166191532）は、サイト内の商品ページへのリンクにする
        link: {
          before: "縦長の形がよい場合は「",
          label: "HEX POT LEAN（Mサイズ・Sサイズ）",
          href: "/products/hexpot-lean",
          after: "」をご覧ください。",
        },
      },
      {
        heading: "在庫と発送",
        paragraphs: ["ご注文から7日以内に発送します。"],
      },
    ],
    gallery: [
      { src: "/products/hexpot-bold/01-whitemarble-front.webp", alt: "HEX POT BOLD（ホワイトマーブル）を正面から見たところ。受け皿に乗せた六角形の鉢" },
      { src: "/products/hexpot-bold/02-whitemarble-angle.webp", alt: "HEX POT BOLD（ホワイトマーブル）を斜めから見たところ" },
      { src: "/products/hexpot-bold/03-whitemarble-top.webp", alt: "HEX POT BOLD（ホワイトマーブル）を真上から見たところ。底の格子が見える" },
      { src: "/products/hexpot-bold/04-whitemarble-bottom.webp", alt: "HEX POT BOLD（ホワイトマーブル）の底面。外せる底部のスリット" },
      { src: "/products/hexpot-bold/05-black-set.webp", alt: "HEX POT BOLD（ブラック）を受け皿に乗せたところ" },
      { src: "/products/hexpot-bold/06-black-pot-front.webp", alt: "HEX POT BOLD（ブラック）の本体を正面から見たところ" },
      { src: "/products/hexpot-bold/07-black-pot-angle.webp", alt: "HEX POT BOLD（ブラック）の本体を斜めから見たところ" },
      { src: "/products/hexpot-bold/08-black-base.webp", alt: "HEX POT BOLD（ブラック）の受け皿と格子" },
      { src: "/products/product-hexpot-bold-6colors.webp", alt: `HEX POT BOLD M の6色（${PLA_SIX_COMMA}）`, imageColor: true },
      { src: "/products/product-hexpot-bold-s-6colors.webp", alt: `HEX POT BOLD S の6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
    plants: ["Mサイズは土の量約650ml（4号鉢弱）", "Sサイズは樹脂版の支柱を差して育てる株", "ホヤ", "小ぶりの蔓性植物"],
    scenes: [
      "ぼってりした六角形の鉢を、受け皿ごと棚やテーブルに置く",
      "Sサイズの内側の差し込み口に、樹脂版「2つの六角形」または「3つの六角形」を差す",
      `ホワイトマーブル、ブラック、${PLA_SIX_COMMA}から選ぶ`,
      "外せる底部と格子で、底のスリットから水を抜く",
    ],
  },
  {
    // 2026-11-19 新商品: HEX POT LEAN（slug hexpot-lean・BASE 166191532）。増澤さん承認（「LEANも出して良い」）。
    // 21:42Z の公開名は「六角スリット鉢セット｜本体・外せる底部・格子付き受け皿」だったが、21:52Z の再確認で
    // 公開名が HEX POT LEAN に変わったので、公開ページを正にする。価格・説明文は変わっていない。
    // 色はブラック／ホワイトマーブル／半透明ライトブルー。ライトグレーとホワイトは無い。
    // 半透明ライトブルーの単色写真は添付に無く、公開ページにも無いので載せない。
    // 写真は公開ページの5枚の前に、増澤さん指定の1枚目（半透明ライトブルーとホワイトマーブルの並び）を置く。合計6枚。
    // 2026-12-27: 新型の3D映像をサイズ欄の下に追加。既存の写真欄は残す。
    // 支柱の差込口は無いので、カテゴリ pot の既定 title は使わず shortTitle を指定。
    // 2026-12-14 オーナー決定: 卸の対象。最小ロットは無し。納期はほかの樹脂製品と同じ受注後10営業日以内。
    // 2026-11-20 増澤さん承認: 今の大きさを Lサイズ（当時の商品名 HEX POT LEAN L・BASE 166191532・3,780円）と明記し、
    // Sサイズ（HEX POT LEAN S・BASE 166527777・2,480円）を同じページに追加。ページURLは /products/hexpot-lean のまま。
    // 2026-11-22 増澤さん承認: 大きい方の表記を Mサイズ（HEX POT LEAN M）に変更。寸法・価格・BASEのリンク・ページURL・画像ファイルは変えない。表示タイトルは sizes から組み立てる。
    // 2026-12-27: 正規仕様（差し込み口付き）の確定STL計測寸法へ更新。写真・価格・カラーは変えない。
    // 2026-12-28 増澤さん決定: Sサイズのみ差込口付き改良版。Mサイズは前回バージョン（差込口なし）を継続。改良版Mはなし。
    slug: "hexpot-lean",
    kind: "pla",
    category: "pot",
    isNew: true,
    productVideo: HEXPOT_LEAN_BOLD_VIDEO,
    name: "HEX POT LEAN",
    fullName: "HEX POT LEAN M／HEX POT LEAN S",
    shortTitle: "HEX POT LEAN M {price}／HEX POT LEAN S 1,980円｜本体・外せる底部・格子付き受け皿",
    price: 2980,
    // 2026-12-28: 一覧・商品ページの1枚目と OG を、承認済み LEAN S のブラック写真に合わせる。M の既存写真ファイルは残す。
    image: "/products/hexpot-lean/s-01-black.webp",
    initialImage: "/products/hexpot-lean/s-01-black.webp",
    ogImage: "/products/product-hexpot-lean-og-wide-s1228.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hexpot-lean-og-s1228.jpg",
    baseUrl: `${SHOP}/items/166191532`,
    sizes: [
      {
        name: "HEX POT LEAN M",
        label: "Mサイズ",
        price: 2980,
        baseUrl: `${SHOP}/items/166191532`,
        lines: [
          "本体：対辺90mm、高さ100mm",
          "セットの高さ：134mm",
          "支柱の差込口：なし",
          `カラー：ブラック、ホワイトマーブル、半透明ライトブルー、${PLA_SIX_COMMA}`,
        ],
      },
      {
        name: "HEX POT LEAN S",
        label: "Sサイズ",
        price: 1980,
        baseUrl: `${SHOP}/items/166527777`,
        lines: [
          "本体外寸：対辺69.86mm（角から角まで79.92mm）",
          "開口部内寸：対辺65.38mm（角から角まで74.75mm）",
          "内側の深さ目安：96.5mm",
          "本体高さ：85.6mm",
          "セット全高：107.2mm",
          "受け皿外寸：93.82×93.17×12.8mm（BOLD Sとサイズ共通。側面ロゴ「ZUKE」）",
          "差し込み口：深さ30mm・向かい合う2面",
          `カラー：ブラック、ホワイト、ライトグレー、${PLA_SIX_COMMA}`,
        ],
      },
    ],
    summary:
      `3Dプリントで作った六角形のスリット鉢。本体・外せる底部・格子・受け皿の4つのセットです。HEX POT LEAN M（Mサイズ）は対辺90mm・高さ100mm・セットの高さ134mm、2,980円。Mサイズに支柱の差込口はありません。HEX POT LEAN S（Sサイズ）は本体外寸の対辺69.86mm・本体高さ85.6mm・セット全高107.2mm、1,980円。Sサイズの内側の向かい合う2面に、樹脂版「2つの六角形」「3つの六角形」を差し込める差し込み口（深さ30mm）があります。Sサイズの受け皿は HEX POT BOLD S とサイズ共通です。Mサイズのカラーはブラック／ホワイトマーブル／半透明ライトブルー／${PLA_SIX_SLASH}。Sサイズのカラーはブラック／ホワイト／ライトグレー／${PLA_SIX_SLASH}。ご注文から7日以内に発送します。`,
    lead:
      "3Dプリントで作った六角形のスリット鉢です。本体、外せる底部、格子、受け皿の4つがセットになっています。HEX POT LEAN M（Mサイズ）に支柱の差込口はありません。HEX POT LEAN S（Sサイズ）は内側の向かい合う2面に、樹脂版「2つの六角形」「3つの六角形」をそのまま差し込める差し込み口（深さ30mm）があります。",
    height: "Mサイズ 本体100mm・セット134mm／Sサイズ 本体85.6mm・セット107.2mm",
    width: "Mサイズ 対辺90mm／Sサイズ 対辺69.86mm（角から角まで79.92mm）",
    material: "3Dプリント",
    extraSpecs: [
      { label: "差し込み口", value: "Sサイズのみ。深さ30mm・向かい合う2面。樹脂版「2つの六角形」「3つの六角形」を差し込めます。Mサイズに差込口はありません" },
      { label: "受け皿", value: "Sサイズは BOLD S とサイズ共通（93.82×93.17×12.8mm）。側面ロゴは「ZUKE」" },
    ],
    colorNames: [
      `Mサイズ：ブラック、ホワイトマーブル、半透明ライトブルー、${PLA_SIX_COMMA}`,
      `Sサイズ：ブラック、ホワイト、ライトグレー、${PLA_SIX_COMMA}`,
    ],
    colorSizes: [
      { key: "m", label: "Mサイズ" },
      { key: "s", label: "Sサイズ" },
    ],
    details: [
      {
        heading: "サイズ",
        images: [
          {
            src: "/products/hexpot-lean/07-lean-l-s-pair-dim-l.webp",
            alt: "HEX POT LEAN のMサイズとSサイズを並べた寸法写真（ホワイトマーブル）",
            width: 1200,
            height: 1200,
          },
        ],
        paragraphs: [
          "HEX POT LEAN M（Mサイズ）",
          "本体：対辺90mm、高さ100mm",
          "受け皿を含むセットの高さ：134mm",
          "支柱の差込口はありません。",
          `カラー：ブラック、ホワイトマーブル、半透明ライトブルー、${PLA_SIX_COMMA}`,
          "HEX POT LEAN S（Sサイズ）",
          "本体外寸：対辺69.86mm（角から角まで79.92mm）",
          "開口部内寸：対辺65.38mm（角から角まで74.75mm）",
          "内側の深さ目安：96.5mm",
          "本体高さ：85.6mm",
          "受け皿を含むセット全高：107.2mm",
          "受け皿外寸：93.82×93.17×12.8mm（HEX POT BOLD Sとサイズ共通。側面ロゴ「ZUKE」）",
          "差し込み口：深さ30mm・向かい合う2面",
          `カラー：ブラック、ホワイト、ライトグレー、${PLA_SIX_COMMA}`,
        ],
      },
      {
        heading: "セット内容",
        paragraphs: [
          "本体、外せる底部、格子、受け皿",
          "Sサイズの受け皿は HEX POT BOLD S とサイズ共通です。側面のロゴは「ZUKE」です。",
        ],
      },
      {
        heading: "差し込み口",
        paragraphs: [
          "Sサイズ（HEX POT LEAN S）の内側の向かい合う2面に、六角形の樹脂支柱をそのまま差し込める差し込み口があります。深さは30mmです。",
          "差し込めるのは、樹脂版「2つの六角形」と樹脂版「3つの六角形」です。支柱は付属しません。",
          "Mサイズ（HEX POT LEAN M）に支柱の差込口はありません。",
        ],
      },
      {
        heading: "ご注意",
        paragraphs: [
          "Mサイズは支柱の差込口はありません。支柱を立てたい場合は、Sサイズか、ほかの六角鉢シリーズをご覧ください。",
          "水やりは鉢の内側に向けてください。",
        ],
        // 公開ページの説明文には無い。増澤さん「LEAN側からもBOLDを案内してよい」のため、ご注意のあとに1行だけ足す。
        link: {
          before: "ぼってりした形がよい場合は「",
          label: "HEX POT BOLD（Mサイズ・Sサイズ）",
          href: "/products/hexpot-bold",
          after: "」をご覧ください。",
        },
      },
      {
        heading: "在庫と発送",
        paragraphs: ["ご注文から7日以内に発送します。"],
      },
    ],
    gallery: [
      { src: "/products/hexpot-lean/s-01-black.webp", alt: "HEX POT LEAN S（ブラック）を受け皿に乗せたところ。内側に差し込み口がある" },
      { src: "/products/hexpot-lean/s-02-white.webp", alt: "HEX POT LEAN S（ホワイト）を受け皿に乗せたところ" },
      { src: "/products/hexpot-lean/s-03-light-gray.webp", alt: "HEX POT LEAN S（ライトグレー）を受け皿に乗せたところ" },
      { src: "/products/hexpot-lean/s-04-lilac-purple.webp", alt: "HEX POT LEAN S（リラキューパープル）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-05-lemon-yellow.webp", alt: "HEX POT LEAN S（レモンイエロー）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-06-apple-green.webp", alt: "HEX POT LEAN S（アップルグリーン）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-07-bone-white.webp", alt: "HEX POT LEAN S（ボーンホワイト）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-08-ice-blue.webp", alt: "HEX POT LEAN S（アイスブルー）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-09-sakura-pink.webp", alt: "HEX POT LEAN S（サクラピンク）を受け皿に乗せたところ。写真は色のイメージです", imageColor: true },
      { src: "/products/hexpot-lean/s-10-with-pole.webp", alt: "HEX POT LEAN S（アップルグリーン）に樹脂版の支柱を差した全体" },
      { src: "/products/hexpot-lean/s-11-angle-slots.webp", alt: "HEX POT LEAN S（アップルグリーン）を斜め上から見たところ。内側の向かい合う2面に差し込み口がある" },
      { src: "/products/hexpot-lean/01-blue-whitemarble.webp", alt: "HEX POT LEAN M の半透明ライトブルーとホワイトマーブルを並べたところ。それぞれ受け皿に乗せている" },
      { src: "/products/hexpot-lean/02-whitemarble-front.webp", alt: "HEX POT LEAN M（ホワイトマーブル）を受け皿に乗せたところ" },
      { src: "/products/hexpot-lean/03-black-angle.webp", alt: "HEX POT LEAN M（ブラック）の本体を斜めから見たところ" },
      { src: "/products/hexpot-lean/04-whitemarble-top.webp", alt: "HEX POT LEAN M（ホワイトマーブル）を真上から見たところ。底の格子が見える" },
      { src: "/products/hexpot-lean/05-whitemarble-saucer.webp", alt: "HEX POT LEAN M（ホワイトマーブル）の格子と受け皿" },
      { src: "/products/hexpot-lean/06-whitemarble-bottom.webp", alt: "HEX POT LEAN M（ホワイトマーブル）の外せる底部" },
      { src: "/products/product-hexpot-lean-6colors.webp", alt: `HEX POT LEAN M の6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
    plants: ["Mサイズは支柱を差さずに育てる株", "Sサイズは樹脂版の支柱を差して育てる株", "ホヤ", "小ぶりの蔓性植物"],
    scenes: [
      "Mサイズ（対辺90mm・高さ100mm）か、Sサイズ（対辺69.86mm・本体高さ85.6mm）を、格子付きの受け皿に乗せる",
      "Sサイズの内側の差し込み口に、樹脂版「2つの六角形」または「3つの六角形」を差す",
      `Mサイズはブラック、ホワイトマーブル、半透明ライトブルー、${PLA_SIX_COMMA}から選ぶ`,
      `Sサイズはブラック、ホワイト、ライトグレー、${PLA_SIX_COMMA}から選ぶ`,
    ],
  },
  {
    // 2026-10-14 新商品: 上り棒セット（BASE 162757270）。説明は BASE 商品ページの記載どおり（受け皿付き・水苔／ネコチップを詰める）。
    // 樹脂製品（2026-10-18 から卸対象・卸はブラック／ライトグレーのみ）。六角鉢＋支柱のセットなので category は「鉢・セット」
    slug: "noboribo",
    howtoVideo: { src: "/products/noboribo-howto.mp4", poster: "/products/noboribo-howto-poster.jpg", label: "上り棒セットの組み立て方" },
    reel: { url: "https://www.instagram.com/reel/DeeaKECSXL_/", label: "実際に使っているところを動画で見る（28秒・Instagram）" },
    kind: "pla",
    category: "climb",
    isNew: true,
    name: 'PLANTS POLE 上り棒セット "3つの六角形"',
    shortTitle: 'PLANTS POLE 上り棒セット "3つの六角形" {price}｜水苔を詰めるモス支柱（登り棒）＋六角鉢・受け皿',
    fullName: 'PLANTS POLE 上り棒セット "3つの六角形"',
    price: 3980,
    // 2026-12-13 ブラック再販。1枚目とOGは販売停止前（29e4a17 の直前）の黒写真へ戻した。
    // 停止中は product-noboribo-white.webp を1枚目・OG（1200×1200）にしていた。画像ファイルは上書きしていない。
    // 2026-12-22: BASE の1枚目は白背景の黒単体。一覧・商品ページ・OG の代表画像も同じ白背景の黒単体のままにする。
    image: "/products/product-noboribo-base.webp",
    ogImage: "/products/product-noboribo-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-noboribo-og.jpg",
    baseUrl: `${SHOP}/items/162757270`,
    summary:
      `水苔やネコチップを詰めて使う、六角形の登り棒（モス支柱）。3つの六角形をつなぎ、専用の六角鉢の差込口に挿せば自立。受け皿付き。モンステラやポトスが気根を伸ばしながら上へ登ります。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイト／${PLA_SIX_SLASH}。`,
    lead:
      "3つの六角形の箱に水苔（ネコチップでも）を詰めて、辺のアリ溝でつなぐだけの水苔ポール。前面は六角格子のシールドで押さえ、脚を専用の六角鉢の差込口に挿せば自立します。水やりは上の六角形の穴から。水苔が湿り気を保ち、モンステラやポトスの気根をしっかり支えます。セット内容は六角形3個（下＝脚付き／中／上）、シールド3枚、登り棒用六角鉢1個、六角受け皿1枚。水苔・植物は付属しません。樹脂でひとつずつ3Dプリントしています。",
    // 2026-10-24 product-dev: 旧「六角鉢 約95mm」は鉢単体の高さで、一覧カードの「高さ」欄に出ると
    // 19.5/35/39cm の支柱より小さく見えていた。BASE 4枚目のサイズ図の確定値（全高 約28.5cm）に差し替え。
    height: "全高 約28.5cm（受け皿の底〜一番上の六角形まで）",
    width: "六角形・鉢 対辺約69mm／受け皿は鉢に合わせた六角形",
    // 2026-10-24 product-dev: BASE 162757270 のサイズ図（全高 約28.5cm）。本番の実バイトを自前ホストに保存。
    // 2026-12-22: BASE ではこの図が3枚目。写真欄にも同じ図を出す。
    sizeImage: {
      src: "/products/base-162757270-04-size.jpg",
      alt: 'PLANTS POLE 上り棒セット "3つの六角形" の寸法図。全高 約28.5cm、六角鉢の高さ 9.5cm、六角形1個の外形 6.9cm。',
      caption:
        "全高 約28.5cm（受け皿の底〜一番上の六角形まで）／六角鉢の高さ 9.5cm／六角形1個の外形 6.9cm・奥行き 1.7cm。水苔・植物は付属しません。",
      width: 1600,
      height: 1600,
    },
    material: "樹脂（3Dプリント・マット仕上げ）",
    plants: ["モンステラ（アダンソニーなど小型種）", "ポトス", "ラフィドフォラなど気根を出す蔓性植物"],
    scenes: [
      "気根を水苔に絡ませて、上へ登らせる",
      "各六角形の穴から水と空気が通り、水苔が蒸れにくい",
      "PLANTS POLEシリーズと同じ六角形で、並べて飾っても統一感",
    ],
    // 2026-10-19 SEO: GSC で /products/noboribo が未登録だったため本文を追記（soilstick と同型の対策）。
    // 事実は BASE 商品ページ（162757270）の記載と上記スペックのみ。効能の誇張・推定寸法は書かない。
    details: [
      {
        heading: "水苔を詰めてつなぐだけ。組み立ては4手順",
        paragraphs: [
          "六角形の箱は3個組です。下の1個だけ脚が付いていて、ここが鉢に挿す側になります。辺のアリ溝にスライドさせて下・中・上と重ね、1本の柱にしてから水苔（ネコチップでも使えます）を詰めます。詰めたら前面に六角格子のシールドを上からスライドして差し込み、水苔を押さえます。最後に脚を登り棒用六角鉢の差込口に挿せば自立します。",
          "セット内容は六角形3個（下＝脚付き／中／上）、シールド3枚、登り棒用六角鉢1個、六角受け皿1枚です。水苔と植物は付属しないので、植え込む分の水苔をあらかじめ用意してください。鉢・受け皿・支柱がそろっているので、植え替えと支柱立てを同じ日にまとめて済ませられます。",
        ],
      },
      {
        heading: "気根が水苔をつかんで、株が自分で立つ",
        paragraphs: [
          "モンステラやポトスは、本来は他の木に気根を絡ませながら上へ登る植物です。乾いた支柱では茎を留めて支えるだけですが、湿り気のある水苔に触れさせると気根がそこへ入り込み、株が自分で柱をつかんで立つようになります。これが「モス支柱」「水苔ポール」と呼ばれる仕立て方です。",
          "水やりは上の六角形の穴から足します。各六角形の穴から水と空気が通るので、水苔が蒸れにくい作りです。水苔が乾いてきたら上の穴から水を足してください。伸びてきた気根は切らずに水苔の面へ向けて沿わせます。",
        ],
      },
      {
        heading: "サイズの目安と、向いている株",
        paragraphs: [
          "六角形1個は外形 約6.9cm・奥行き 約1.7cm、登り棒用六角鉢は高さ 約9.5cm・対辺 約6.9cm です。小ぶりなサイズなので、モンステラ・アダンソニーなどの小型種や、ポトス、ラフィドフォラといった気根を出す蔓性植物を、株分けや挿し木から育て始める段階に向きます。葉がすでに大きく育った株でも、水苔に気根を掴ませながら登らせていく使い方ができます。",
          `六角形は PLANTS POLE シリーズと同じ大きさなので、ほかの支柱と並べて飾っても統一感が出ます。カラーはブラック／ライトグレー／ホワイトと、${PLA_SIX_SLASH}です。セット内のパーツはすべて同じ色でお届けします。`,
          "色で迷ったときはライトグレーが扱いやすい色です。やや青みのあるグレーで鉢まわりが明るく見え、葉の緑と伸びてきた気根の色が素直に出ます。はっきり引き締めたいならブラック、やわらかくまとめたいならホワイト（少し黄みのオフホワイト）を選んでください。",
        ],
      },
      {
        heading: "置き場所とお手入れ",
        paragraphs: [
          "屋内向けです。直射日光が強く当たる窓辺・夏の車内・屋外に置いたままにしないでください（樹脂は約60℃から変形します）。受け皿が付いているので、鉢から流れた水はそのまま受けられます。",
          "樹脂でひとつずつ3Dプリントしているため、表面にわずかな積層の跡や細かな色ムラがあります。汚れたらパーツを外して水で洗い、よく乾かしてから組み直してください。",
        ],
      },
    ],
    // 2026-12-22: BASE と同じ順。白背景の黒単体・白単体・サイズ図などを先に出し、
    // 植物が絡んだ黒の上り棒アップは最後尾。BASE 5枚目の線画は「全高 約21.7cm」で、
    // 商品記載の全高 約28.5cm と食い違うため写真欄には載せない。
    gallery: [
      { src: "/products/product-noboribo-base.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（ブラック）を白背景で正面から見たところ' },
      { src: "/products/product-noboribo-white.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（ホワイト）を白背景で正面から見たところ' },
      { src: "/products/base-162757270-04-size.jpg", alt: 'PLANTS POLE 上り棒セット "3つの六角形" の寸法図。全高 約28.5cm、六角鉢の高さ 9.5cm、六角形1個の外形 6.9cm。' },
      { src: "/products/noboribo/04-lightgray-white.jpg", alt: "上り棒セットのライトグレーとホワイトの違い。ライトグレーはやや青みのあるグレー、ホワイトは少し黄みのオフホワイト" },
      { src: "/products/product-noboribo-6colors.webp", alt: `PLANTS POLE 上り棒セット "3つの六角形" の6色（${PLA_SIX_COMMA}）`, imageColor: true },
      { src: "/products/product-noboribo-lilac-purple.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（リラキューパープル）。写真は色のイメージです', imageColor: true },
      { src: "/products/product-noboribo-lemon-yellow.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（レモンイエロー）。写真は色のイメージです', imageColor: true },
      { src: "/products/product-noboribo-apple-green.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（アップルグリーン）。写真は色のイメージです', imageColor: true },
      { src: "/products/product-noboribo-bone-white.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（ボーンホワイト）。写真は色のイメージです', imageColor: true },
      { src: "/products/product-noboribo-ice-blue.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（アイスブルー）。写真は色のイメージです', imageColor: true },
      { src: "/products/product-noboribo-sakura-pink.webp", alt: 'PLANTS POLE 上り棒セット "3つの六角形"（サクラピンク）。写真は色のイメージです', imageColor: true },
      { src: "/products/noboribo/13-inuse-closeup.jpg", alt: "植物の茎が絡んだブラックの上り棒セットのアップ。六角格子の内側に水苔が見える" },
    ],
  },
  {
    // 2026-10-18 新商品: 六角形ハンギング鉢（BASE 163355667）。増澤さん指示「スタジオ撮影にして、BASE出品」。価格 1,380円。
    // 樹脂製品（卸対象・卸はブラック／ライトグレーのみ）。カテゴリは新設の「ハンギング」
    slug: "hexhanging",
    kind: "pla",
    category: "hanging",
    isNew: true,
    name: "PLANTS POLE 六角形ハンギング鉢",
    shortTitle: "PLANTS POLE 六角形ハンギング鉢 {price}｜S字フックで吊るす着生植物用ポケット",
    fullName: "PLANTS POLE 六角形ハンギング鉢",
    price: 1380,
    image: "/products/product-hexhanging-base.webp",
    ogImage: "/products/product-hexhanging-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    baseUrl: `${SHOP}/items/163355667`,
    summary:
      `S字フックで吊るして飾る、六角形のハンギング鉢。水苔やネコチップを詰めて、ホヤ・リプサリス・ポトスの小苗など垂れ下がる着生植物を育てられます。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイト／${PLA_SIX_SLASH}。`,
    lead:
      "上の頂点の吊り輪（穴 φ8mm）に S字フックを掛けるだけ。正面の下半分はスライド式のシールドで、下から差し込むとカチッと固定され、上半分がポケットの口になります。側面・底・背面の下側に水抜き穴がたくさん開いていて、水苔が蒸れにくい作りです。背面に「ZUKE Plants Pole」の刻印入り。セット内容は本体1個とシールド1枚（S字フック・水苔・植物は付属しません）。屋内向けです（樹脂は約60℃から変形します）。",
    height: "約10.4cm（吊り輪を含む）",
    width: "幅 約7.8cm × 奥行き 約3.5cm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    plants: ["ホヤ", "リプサリス", "ポトスの小苗"],
    scenes: [
      "カーテンレールや壁のフックに S字フックで吊るす",
      "水苔に着生植物を植えて、葉を垂らして育てる",
      "水抜き穴が多く、吊るしたままでも水苔が蒸れにくい",
    ],
    gallery: [
      { src: "/products/product-hexhanging-6colors.webp", alt: `PLANTS POLE 六角形ハンギング鉢の6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
  },
  {
    // 2026-10-24 増澤さん指示「取引要項にプレートがない」→ 壁掛けプレート単品を 2,480円・BASE/LPでも販売
    // 2026-10-27 用語ルール（壁掛け3品 共通）: プレート側の出っ張り=「突起」、壁に打つもの=「ピン」、掛け先=「フック1つ」。
    // 以前は両方「ピン」で「壁に複数ピンを打つ」と読めた（BASE本文も同時に修正。実物は吊り輪1か所の1点吊り）。
    discontinued: true,
    slug: "hexwallplate",
    kind: "pla",
    category: "hanging",
    isNew: true,
    name: "PLANTS POLE 壁掛けプレート（単品）",
    shortTitle: "PLANTS POLE 壁掛けプレート（単品） {price}｜壁掛け六角鉢を7か所に掛けられる",
    fullName: "PLANTS POLE 壁掛けプレート（単品）",
    price: 2480,
    image: "/products/product-hexwallplate-base.webp",
    ogImage: "/products/product-hexwallplate-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hexwallplate-og.jpg",
    baseUrl: `${SHOP}/items/164005125`,
    summary:
      "六角形を7つつないだ、壁掛け六角鉢用のプレート単品。上の吊り輪を壁のフックに掛け、突起に鉢を引っ掛けて壁面緑化に。中央に ZUKE Plants Pole の刻印。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイトの3色。",
    lead:
      "プレート上部の吊り輪（穴 φ8mm）を壁のフック1つに掛け、7つの六角形にある突起に壁掛け六角鉢（別売・1個 1,100円）の背面の鍵穴を引っ掛けます。2枚目のプレートを足して面を広げたり、鉢の数を増やしたりするのに。セット内容はプレート1枚です（鉢・フック・植物は付属しません）。屋内向けです（樹脂は約60℃から変形します）。",
    height: "約25cm（吊り輪を含む）",
    width: "幅 約24cm × 厚さ 約8mm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    howtoVideo: { src: "/video/hexwall.mp4", poster: "/video/hexwall-poster.jpg", label: "壁掛けプレートに六角鉢を3つ掛けていく映像" },
    plants: ["ポトス", "ホヤ", "リプサリス"],
    scenes: [
      "壁掛け六角鉢を最大7か所に掛けて、壁面緑化をつくる",
      "2枚並べて、グリーンの面を広げる",
      "鉢を掛けない位置も、六角形の格子が壁のアクセントに",
    ],
  },
  {
    // 2026-10-24 増澤さん指示「壁掛け六角鉢を単品でも購入できるように。1100円、カラーは4種類」。セット（hexwall-set）の鉢と同じもの
    discontinued: true,
    slug: "hexwallpot",
    kind: "pla",
    category: "hanging",
    isNew: true,
    name: "PLANTS POLE 壁掛け六角鉢（単品）",
    shortTitle: "PLANTS POLE 壁掛け六角鉢（単品） {price}｜壁掛けプレートに足せる単品",
    fullName: "PLANTS POLE 壁掛け六角鉢（単品）",
    price: 1100,
    image: "/products/product-hexwallpot-base.webp",
    ogImage: "/products/product-hexwallpot-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hexwallpot-og.jpg",
    baseUrl: `${SHOP}/items/164004153`,
    summary:
      "壁掛けプレートのセットと同じ、六角形の壁掛け鉢の単品。プレートの空いている突起に鉢を足したり、壁のピンやフックに直接掛けたりできます。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイトの3色。",
    lead:
      "背面の鍵穴を、壁掛けプレートの突起や壁のピン・フックに上から引っ掛けて使います。正面の下半分はシールドで、上半分がポケットの口。背面の下側に水抜き穴があります。セット内容は鉢1個（シールド付き）です（プレート・フック・用土・植物は付属しません）。屋内向けです（樹脂は約60℃から変形します）。",
    height: "約9cm",
    width: "幅 約7.8cm × 奥行き 約3.5cm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    howtoVideo: { src: "/video/hexwall.mp4", poster: "/video/hexwall-poster.jpg", label: "壁掛けプレートに六角鉢を3つ掛けていく映像" },
    structure: {
      src: "/products/product-hexwall-back.webp",
      alt: "壁掛け六角鉢の背面。中央に鍵穴、下側に水抜き穴",
      lines: ["背面中央の鍵穴を、プレートの突起や壁のピンに上から引っ掛けて固定", "背面の下側に水抜き穴（9個）"],
      width: 1200,
      height: 1200,
    },
    plants: ["ポトス", "ホヤ", "リプサリス"],
    scenes: [
      "壁掛けプレートの空いている位置に、鉢を買い足す",
      "壁のピンに直接掛けて、1鉢だけ飾る",
      "色違いを混ぜて、壁のグリーンにアクセントを",
    ],
  },
  {
    // 2026-10-24 新商品: 壁掛け鉢3個＋壁掛けプレートのセット（壁面緑化）。増澤さん指示「壁面緑化にできる、壁掛け用鉢は3つ、壁掛けプレートのセットでbaseに販売」「スタジオ撮影にして」。5,500円・4色。
    discontinued: true,
    slug: "hexwall-set",
    kind: "pla",
    category: "hanging",
    isNew: true,
    name: "PLANTS POLE 壁掛け六角鉢セット",
    shortTitle: "PLANTS POLE 壁掛け六角鉢セット {price}｜壁面緑化",
    fullName: "PLANTS POLE 壁掛け六角鉢セット",
    price: 5500,
    image: "/products/product-hexwall-base.webp",
    ogImage: "/products/product-hexwall-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-hexwall-og.jpg",
    baseUrl: `${SHOP}/items/164000445`,
    summary:
      "壁に掛けるだけで小さな壁面緑化ができる、六角形の壁掛け鉢3個と壁掛けプレートのセット。プレートの突起に鉢を引っ掛け、ポトスやホヤなど垂れる植物を壁のグリーンに。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイトの3色。",
    lead:
      "六角形を7つつないだプレートの吊り輪を、壁のフック1つに掛け、好きな位置の突起に鉢の背面の鍵穴を引っ掛けるだけ。鉢の位置は植物の伸び方に合わせて掛け替えられます。鉢の背面下側に水抜き穴があります。セット内容は鉢3個（シールド付き）とプレート1枚（壁のフック・用土・植物は付属しません）。屋内向けです（樹脂は約60℃から変形します）。",
    height: "プレート 約25cm（吊り輪を含む）／鉢 約9cm",
    width: "プレート 幅 約24cm／鉢 幅 約7.8cm × 奥行き 約3.5cm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    howtoVideo: { src: "/video/hexwall.mp4", poster: "/video/hexwall-poster.jpg", label: "壁掛けプレートに六角鉢を3つ掛けていく映像" },
    isSet: true,
    structure: {
      src: "/products/product-hexwall-back.webp",
      alt: "壁掛け六角鉢の背面。中央に鍵穴、下側に水抜き穴",
      lines: ["背面中央の鍵穴を、プレートの突起に上から引っ掛けて固定", "背面の下側に水抜き穴（9個）"],
      width: 1200,
      height: 1200,
    },
    plants: ["ポトス", "ホヤ", "リプサリス"],
    scenes: [
      "壁のフック1つにプレートを掛け、3つの鉢で小さな壁面緑化に",
      "7つの六角形のうち好きな位置に鉢を掛け替える",
      "垂れる植物を植えて、壁一面のグリーンに育てる",
    ],
  },
  {
    // 2026-10-12 新商品: ソイルスティック（BASE 162230038）。増澤さん指示「スタジオ撮影にして出品して。550円で」。
    // 樹脂製品（2026-10-18 から卸対象・卸はブラック／ライトグレーのみ）。説明は BASE 商品ページの記載どおり
    slug: "soilstick",
    kind: "pla",
    category: "tool",
    isNew: true,
    name: "PLANTS POLE ソイルスティック",
    shortTitle: "PLANTS POLE ソイルスティック {price}｜植え替え用の土入れ棒・ヘラ付き",
    fullName: "PLANTS POLE ソイルスティック",
    price: 550,
    image: "/products/product-soilstick-base.webp",
    ogImage: "/products/product-soilstick-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-soilstick-og.jpg",
    baseUrl: `${SHOP}/items/162230038`,
    summary:
      `植え替えのときに、根のすき間へ土を落とし込むための土入れ棒。片側は先の尖った突き棒、反対側は平たいヘラの両頭タイプ。全長約18cm、六角形の持ち手にZUKE刻印。樹脂・3Dプリント製、ブラック／ライトグレー／${PLA_SIX_SLASH}。`,
    lead:
      "突き棒（長さ約6cm）で鉢の土をつつくと、根と根のすき間や鉢の縁まで土が行き渡り、植え替え後の空洞を減らせます。反対側のヘラ（長さ約5cm・幅約14mm）は、表面の土をならしたり、少しだけすくって足したりするのに便利です。中央は手になじむ六角形の持ち手で、ZUKEの刻印入り。樹脂でひとつずつ3Dプリントしています。",
    height: "全長 約180mm（突き棒 約60mm／持ち手 約70mm／ヘラ 約50mm）",
    width: "持ち手の太さ 約9mm（六角形）・ヘラ幅 約14mm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    plants: ["小さな鉢の植え替え", "六角鉢", "寄せ植え"],
    scenes: [
      "植え替えで、根のすき間に土を落とし込む",
      "六角鉢など、口の小さな鉢の土をつついてならす",
      "ヘラで表面の土をならしたり、少しだけ土を足したりする",
    ],
    details: [
      {
        heading: "植え替えのあとに土が沈むのを減らす",
        paragraphs: [
          "鉢に土を流し込んだだけだと、根と根のあいだや鉢の縁に空洞が残ります。そのまま水をやると土が沈み、株が傾いたり、株元が土から浮いたりします。先の尖った突き棒（長さ約6cm）を土に差して、株のまわりを一周するように数か所つつくと、土が下へ落ちて空洞が埋まります。つついたぶん土が減るので、もう一度足してから水をやってください。",
          "力を入れて深く差し込むと根を傷めます。鉢の縁と株のあいだを、土の表面から2〜3cmの深さで軽く上下させるくらいで十分です。",
        ],
      },
      {
        heading: "スコップとの使い分け",
        paragraphs: [
          "PLANTS POLE ミニ土入れスコップは「土を入れる」道具、PLANTS POLE ソイルスティックは「入れたあとに詰める・ならす」道具です。筒型のスコップで鉢のふちから土を流し込み、ソイルスティックの突き棒ですき間を埋め、最後に反対側のヘラ（長さ約5cm・幅約14mm）で表面をならす、という順番で使うと、口の小さな鉢でも土が偏りません。",
          "ヘラの側は、化粧砂を広げたり、減った土を少しだけ足したりするのにも使えます。全長は約18cmで、口径6〜12cmほどの鉢なら底近くまで届きます。",
        ],
      },
      {
        heading: "持ち手とお手入れ",
        paragraphs: [
          `中央の持ち手は太さ約9mmの六角形で、指で回したときに向きが分かり、机に置いても転がりません。持ち手にはZUKEの刻印が入っています。ブラック／ライトグレーと、${PLA_SIX_SLASH}から選べます。`,
          "使い終わったら水で洗い、よく乾かしてから保管してください。樹脂（3Dプリント・マット仕上げ）なので、熱湯や食器洗い乾燥機、夏の車内など高温になる場所は避けてください（樹脂は約60℃から変形します）。",
        ],
      },
    ],
    gallery: [
      { src: "/products/product-soilstick-6colors.webp", alt: `PLANTS POLE ソイルスティックの6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
  },
  {
    // 2026-10-11 新商品: ミニ土入れスコップ（BASE 162202851）。増澤さん指示「LPの更新も」。
    // 樹脂製品（2026-10-18 から卸対象・卸はブラック／ライトグレーのみ）。説明は BASE 商品ページの記載どおり
    slug: "scoop",
    kind: "pla",
    category: "tool",
    isNew: true,
    name: "PLANTS POLE ミニ土入れスコップ",
    shortTitle: "PLANTS POLE ミニ土入れスコップ {price}｜ふるい穴付き・小鉢の土入れに",
    fullName: "PLANTS POLE ミニ土入れスコップ",
    price: 550,
    image: "/products/product-scoop-base.webp",
    ogImage: "/products/product-scoop-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    ogImageSquare: "/products/product-scoop-og.jpg",
    baseUrl: `${SHOP}/items/162202851`,
    summary:
      `植え替えや寄せ植えのときに、鉢のすき間へ土を少しずつ入れられる小さな土入れスコップ。直径約3cm・長さ約14cm、先端は斜めカットの注ぎ口。裏面と底はふるい穴で微塵を落とせます。樹脂・3Dプリント製、ブラック／ライトグレー／${PLA_SIX_SLASH}。`,
    lead:
      "先端を斜めにカットした注ぎ口で、小さな鉢や六角鉢、寄せ植えのすき間など狭いところにも狙って土を入れられます。裏面と底はφ2.2mmの穴が並んだふるい状になっていて、すくった土の細かな微塵（みじん）を振るい落としながら使えます。下部にZUKEのロゴ入り。樹脂でひとつずつ3Dプリントしています。",
    height: "長さ約140mm（注ぎ口の斜めカット部 約75mm）",
    width: "直径約30mm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    plants: ["小さな鉢の植え替え", "六角鉢", "寄せ植え"],
    scenes: [
      "小さな鉢の植え替えで、根のすき間に土を足す",
      "六角鉢など、口の小さな鉢への土入れに",
      "軽く振って微塵を落とし、水はけのよい用土に",
    ],
    gallery: [
      { src: "/products/product-scoop-6colors.webp", alt: `PLANTS POLE ミニ土入れスコップの6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
  },
  {
    // 2026-09-23 新商品: 鉢＋受け皿のみ（支柱なし）
    discontinued: true,
    slug: "hexpot",
    kind: "pla",
    category: "pot",
    name: "PLANTS POLE 六角鉢＋受け皿",
    fullName: "PLANTS POLE 六角鉢＋受け皿",
    // 2026-10-10 SEO: GSC「六角鉢」3.6位・0click。title 先頭がブランド名で検索語が後ろだったので「六角鉢」を先頭に
    // 2026-10-10 SEO: 価格が無く検索結果で比べられていなかったので {price}（下の price から自動で埋まる）を追加。
    // 価格はEC店長が10/10にBASEライブ値で確認済み（#7524: 1,480円・4色バリエーションも一致）
    shortTitle: "PLANTS POLE 六角鉢＋受け皿 {price}｜支柱が差せる3Dプリント鉢 3色",
    price: 1480,
    image: "/products/product-hexpot-black.webp",
    // 2026-10-06 SEO: 共有カードが汎用og.jpgだったので横長画像を追加（デザイナー制作）
    ogImage: "/products/product-hexpot-og-wide.jpg",
    ogWidth: 1200,
    ogHeight: 630,
    baseUrl: `${SHOP}/items/159048204`,
    // 2026-10-10 SEO: 検索結果で大きさが分からず比べられていなかったので実寸を入れた。
    // 号数表記は使わない（3.5号がそのまま入る丸鉢スタンドセットと混同されるため。EC店長 #7524）
    summary:
      "PLANTS POLEを差し込める六角形の鉢と受け皿（鉢 高さ95mm・対辺69mm／受け皿 対角91mm）。2号前後の小さな株向け。支柱の差込口・タグポケット付き、ブラック／ホワイト／ライトグレーの3色。支柱は付属しません。",
    lead:
      "PLANTS POLEの六角形に合わせてつくった鉢と受け皿のセット。鉢の内側に支柱の差込口があり、鉄製・樹脂版どちらのPLANTS POLEも差し込むだけで固定できます。お手持ちの支柱と組み合わせて。",
    height: "鉢 約95mm／受け皿 約13mm",
    width: "鉢 対辺約69mm／受け皿 対角約91mm",
    material: "樹脂（3Dプリント・マット仕上げ）",
    plants: ["小さな蔓性植物", "伸び始めの若い株", "ホヤ・ラフィドフォラなど"],
    scenes: [
      "すでにPLANTS POLEを持っている方の、専用鉢として",
      "タグポケット（幅20mm・厚み2.5mmまで）で品種管理も一緒に",
      "受け皿の浮かせ台で、水が溜まりにくい",
    ],
  },
  {
    // 2026-12-02 BASE 159046672。
    // 2026-12-13 増澤さん訂正: 価格を660円から330円（税込）へ改定。
    // 2026-12-13: 1枚目・メイン・OGと色ボタンは白背景で向き・足元を揃えた4色。写真欄の先頭4枚もそれ。
    // 黒白を寝かせた写真は色写真ではないので、4色の後ろに残す。
    slug: "pole3pla",
    kind: "pla",
    category: "pole",
    name: 'PLANTS POLE "3つの六角形" 22cm 樹脂版',
    fullName: 'PLANTS POLE "3つの六角形" 22cm 樹脂版',
    shortTitle: 'PLANTS POLE "3つの六角形" 22cm 樹脂版 {price}｜樹脂・10色',
    price: 330,
    image: "/products/product-pole3pla-black-wb1213.webp",
    ogImage: "/products/product-pole3pla-black-wb1213.webp",
    ogWidth: 1200,
    ogHeight: 1200,
    gallery: [
      { src: "/products/product-pole3pla-black-wb1213.webp", alt: 'PLANTS POLE "3つの六角形" 22cm 樹脂版（ブラック）' },
      { src: "/products/product-pole3pla-white-wb1213.webp", alt: 'PLANTS POLE "3つの六角形" 22cm 樹脂版（ホワイト）' },
      { src: "/products/product-pole3pla-lightgray-wb1213.webp", alt: 'PLANTS POLE "3つの六角形" 22cm 樹脂版（ライトグレー）' },
      { src: "/products/product-pole3pla-lightblue-wb1213.webp", alt: 'PLANTS POLE "3つの六角形" 22cm 樹脂版（ライトブルー）' },
      { src: "/products/product-pole3pla-lay.webp", alt: 'PLANTS POLE "3つの六角形" 22cm 樹脂版のブラックとホワイト' },
      { src: "/products/product-pole3pla-6colors.webp", alt: `PLANTS POLE "3つの六角形" 22cm 樹脂版の6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
    baseUrl: `${SHOP}/items/159046672`,
    summary:
      `ホヤや小ぶりの蔓性植物向けの、樹脂を3Dプリントした植物支柱です。全長約22cm、幅約9.4cm、重さ約7g。ブラック／ホワイト／ライトグレー／ライトブルーの4色に、新しい6色（${PLA_SIX_SLASH}）を加えた色です。ご注文後に製作し、発送の目安は5営業日ほどです。`,
    lead:
      "軽くて、これまでの4色と新しい6色から選べる、3Dプリントの樹脂製の植物支柱です（全長約22cm）。ホヤや小ぶりの蔓性植物の支えに使えます。お届けは支柱1本のみです（写真の鉢・受け皿・植物は付属しません）。",
    pageStockNote:
      "ご注文を受けてから1本ずつ3Dプリントで製作します。発送の目安はご注文から5営業日ほどです。",
    height: "約22cm",
    heightLabel: "全長",
    width: "約9.4cm（脚の間隔 約6cm）",
    weight: "約7g",
    material: "樹脂（3Dプリント。ライトブルーは半透明）",
    extraSpecs: [
      { label: "挿し込み部", value: "約63mm（脚先から付け根まで）" },
      { label: "耐熱の目安", value: "これまでの4色は約70℃。新しい6色は約60℃" },
    ],
    plants: ["ホヤ", "小ぶりの蔓性植物", "育ちはじめの若い株"],
    scenes: [
      "軽いので、小さな鉢や吊り鉢まわりでも安心",
      "ホワイト、ライトグレー、ライトブルーで、鉢や部屋の色に合わせる",
      "同じシリーズの支柱の差し替え・追加用に",
    ],
    details: [
      {
        heading: "アイアン製の「3つの六角形」（880円）との違い",
        paragraphs: [
          "素材と重さ：こちらは樹脂、アイアン製はアイアンスチールです。樹脂版は約7gで、アイアン製より軽いので、小さな鉢や吊り鉢まわりでも鉢ごと倒れにくくなります。",
          `選べる色：樹脂版はブラック／ホワイト／ライトグレー／ライトブルーの4色に、新しい6色（${PLA_SIX_SLASH}）を加えた色です。アイアン製はブラック／ホワイトの2色です。`,
          "価格：この樹脂版は330円（税込）。アイアン製880円よりお手頃です。高さはどちらも約22cmです。",
        ],
      },
      {
        heading: "1鉢に何本そろえるか",
        paragraphs: [
          "3〜4号鉢に1本（330円）／5号鉢に2本（660円）／6号鉢以上に3本（990円）。いずれも税込です。",
          `2本・3本ご入用のときは、買い物かごで数量を選んでください。色はブラック／ホワイト／ライトグレー／ライトブルーと、新しい6色（${PLA_SIX_SLASH}）です。同じ色でそろえても、1本だけ差し色にしても構いません。`,
        ],
      },
      {
        heading: "重さ・耐候性・お手入れ",
        paragraphs: [
          "重さは約7gです。屋内向けです。直射日光が強く当たる窓辺・夏の車内・屋外に置いたままにしないでください（耐熱の目安は、これまでの4色が約70℃、新しい6色が約60℃です）。",
          "濡れても傷みません。土に挿したままご使用いただけます。お手入れは乾いた布、または水で湿らせた布で拭いてください。",
          "3Dプリント品のため、表面にわずかな積層の跡や細かな色ムラがあります。",
        ],
      },
      ...(POLE2PLA_PUBLISHED
        ? [
            {
              heading: "樹脂版シリーズの選び方",
              paragraphs: [
                `樹脂版は全2サイズで、どのサイズもブラック／ホワイト／ライトグレー／ライトブルーの4色に、新しい6色（${PLA_SIX_SLASH}）を加えた色です。3つの六角形（330円・税込）は全長約22cm／幅約9.4cm。いまご覧の商品です。`,
                "同じ色の2サイズを1本ずつそろえると、3つの六角形 330円＋2つの六角形 220円＝550円です。",
              ],
              link: {
                before: "2つの六角形（220円・税込・全長約19.5cm）は ",
                label: "PLANTS POLE「2つの六角形」19.5cm 樹脂版",
                href: "/products/pole2pla",
                after: " です。",
              },
            },
          ]
        : []),
    ],
  },
  {
    // 2026-12-02 BASE 159046887。高さ約19.5cm。
    // 2026-12-13 増澤さん指示: 価格を550円から440円（税込）へ改定。
    // 2026-12-13 増澤さん訂正: 税込220円へ改定（3つの六角形は税込330円）。
    // 2026-12-13: 1枚目・メイン・OGは白背景の黒。色ボタンは同じ向き・足元の白・ライトグレー・ライトブルー。
    // ライトブルーに入っていた3連の写真（photo5）は、2連の写真に替えて外した。
    slug: "pole2pla",
    kind: "pla",
    category: "pole",
    name: 'PLANTS POLE "2つの六角形" 19.5cm 樹脂版',
    fullName: 'PLANTS POLE "2つの六角形" 19.5cm 樹脂版',
    shortTitle: 'PLANTS POLE "2つの六角形" 19.5cm 樹脂版 {price}｜樹脂・10色',
    price: 220,
    image: "/products/product-pole2pla-black-wb1213.webp",
    ogImage: "/products/product-pole2pla-black-wb1213.webp",
    ogWidth: 1200,
    ogHeight: 1200,
    baseUrl: `${SHOP}/items/159046887`,
    summary:
      `高さ約19.5cmの、樹脂を3Dプリントした小さな植物支柱です。亀甲竜やこれから蔓を伸ばす株に。幅約9.4cm、重さ約6g。ブラック／ホワイト／ライトグレー／ライトブルーの4色に、新しい6色（${PLA_SIX_SLASH}）を加えた色です。`,
    lead:
      "高さ約19.5cmの、3Dプリントの樹脂製の小さな植物支柱です。亀甲竜やこれから蔓を伸ばす株に、これまでの4色と新しい6色から選べます。お届けは支柱1本のみです（写真の鉢・受け皿・植物は付属しません）。",
    pageStockNote:
      "ご注文を受けてから1本ずつ3Dプリントで製作します。発送の目安はご注文から5営業日ほどです。",
    height: "約19.5cm",
    heightLabel: "高さ",
    width: "約9.4cm（脚の間隔 約6cm）",
    weight: "約6g",
    material: "樹脂（3Dプリント。ライトブルーは半透明）",
    extraSpecs: [
      { label: "挿し込み部", value: "約90mm（脚先から付け根まで）" },
      { label: "耐熱の目安", value: "これまでの4色は約70℃。新しい6色は約60℃" },
    ],
    gallery: [
      { src: "/products/product-pole2pla-6colors.webp", alt: `PLANTS POLE "2つの六角形" 19.5cm 樹脂版の6色（${PLA_SIX_COMMA}）`, imageColor: true },
    ],
    plants: ["亀甲竜", "背の低い蔓性植物", "これから蔓を伸ばす株"],
    scenes: ["小鉢のワンポイントとして", "色違いの支柱として", "複数の鉢に並べて、色でそろえる"],
    details: [
      {
        heading: "樹脂版シリーズの選び方",
        paragraphs: [
          `六角形2連・高さ約19.5cmの樹脂版 PLANTS POLE。樹脂の3Dプリント製で軽く、色が選べます。樹脂版は全2サイズで、どのサイズもブラック／ホワイト／ライトグレー／ライトブルーの4色に、新しい6色（${PLA_SIX_SLASH}）を加えた色です。2つの六角形（220円・税込）は高さ約19.5cm。いまご覧の商品です。`,
        ],
        link: {
          before: "3つの六角形（330円・税込）全長約22cm／幅約9.4cmは ",
          label: "PLANTS POLE「3つの六角形」22cm 樹脂版",
          href: "/products/pole3pla",
          after: " です。",
        },
      },
      {
        heading: "重さ・耐候性・お手入れ",
        paragraphs: [
          "重さは約6gです。屋内向けです（耐熱の目安は、これまでの4色が約70℃、新しい6色が約60℃です）。濡れても傷みません。お手入れは乾いた布か、水で湿らせた布で拭いてください。",
          "3Dプリント品のため、表面にわずかな積層の跡や細かな色ムラがあります。",
        ],
      },
    ],
  },
];

/**
 * 一覧・ガイド・サイトマップに出す商品。
 * 廃盤（discontinued）は出さない。pole2pla は POLE2PLA_PUBLISHED が true のときだけ。
 */
export function isPublicProduct(slug: string): boolean {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p || p.discontinued) return false;
  return POLE2PLA_PUBLISHED || slug !== "pole2pla";
}

export function publicProducts(): Product[] {
  return PRODUCTS.filter((p) => isPublicProduct(p.slug));
}

// 2026-10-14 ホームのおすすめは8点に絞る（人気上位6＋NEW2）。NEW は1段目に入るよう4番目と8番目に置く。
// 全商品は /products（人気順）へ「すべての商品を見る」で誘導
// 2026-10-26 SEO(#13841 EC店長の実読): 先頭だった hex5(117375069) は BASE 黒0・白7で、その白も
// 10/29 の卸引き当て（承認セット169）で明け渡す＝完全完売見込み。先頭カードを SOLD OUT の
// 行き止まりにしないため、直近25注文で売上1位（19,900円）かつ4色25点ある noboribo(162757270) を先頭へ。
// hex5 は外し、同じ「支柱」カテゴリで4色34点の pole3pla(159046672) を8点の枠に入れる。
export const HOME_FEATURED_SLUGS = ["noboribo", "hex3", "hex2", "hexpot-lean", "uneune", "hexpot-bold", "pole3pla", "scoop"];

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

// 2026-09-26 増澤さん指示: 「アイアンで探す／樹脂で探す」の導線と、支柱・鉢・拡張・道具のカテゴリページ（2026-10-11 花瓶は廃止）
export const MATERIALS: { key: MaterialKind; label: string; lead: string; image: string }[] = [
  { key: "iron", label: "アイアン支柱", lead: "職人が曲げるアイアンスチール製。細く、強く、植物の陰になる存在感。", image: "/products/product-hex5-black.webp" },
  { key: "pla", label: "樹脂製品", lead: "3Dプリントの HEX POT LEAN・HEX POT BOLD と樹脂支柱。軽く、色を選べます。樹脂版の支柱は4色です。", image: "/products/product-pole3pla-black.webp" },
];
export const CATEGORIES: { key: CategoryKey; label: string; lead: string }[] = [
  { key: "pole", label: "支柱", lead: "蔓性植物を立ち上げる PLANTS POLE。アイアンと樹脂版。" },
  // 2026-10-16 増澤さん「登り棒というカテゴリも欲しい」
  { key: "climb", label: "登り棒", lead: "水苔やネコチップを詰めて、気根を這わせて育てる六角形の登り棒（モス支柱）。専用の六角鉢に挿して自立します。" },
  // 2026-10-18 増澤さん「LPに新しくハンギングカテゴリを追加」
  { key: "hanging", label: "ハンギング", lead: "S字フックで吊るして、水苔で着生植物を育てる六角形のハンギング鉢。" },
  { key: "pot", label: "鉢・セット", lead: "六角形のスリット鉢「HEX POT LEAN」と「HEX POT BOLD」。受け皿付きです。Sサイズ（LEAN S・BOLD S）は差込口付きで受け皿共通、Mサイズは支柱の差込口なし。" },
  { key: "tool", label: "園芸道具", lead: "小鉢の植え替え・土入れに使う、3Dプリント製の小さな道具。" },
];
export type CollectionKey = MaterialKind | CategoryKey;
// 2026-09-29 SEO R4: カテゴリページの title / meta description。label はナビで使うので変えず、SEO 用に別で持つ。
// title は「支柱｜ZUKE PLANTS POLE｜ZUKE」とブランドが二重になっていた。description は 28〜51字と薄かった。
// 内容は products.ts（BASE と同期）の事実のみ。
const COLLECTION_SEO: Record<CollectionKey, { seoTitle: string; seoDescription: string }> = {
  pole: {
    seoTitle: "おしゃれな観葉植物の支柱｜六角形の園芸支柱 一覧",
    seoDescription: "六角形デザインの園芸支柱 PLANTS POLE の一覧。アイアンスチール製（高さ約19.5〜39cm）と、軽くて色が選べる3Dプリント樹脂版。モンステラ・ポトス・ホヤなど蔓性の観葉植物を、インテリアに馴染むように仕立てられます。",
  },
  iron: {
    // 2026-10-23 SEO週次: GSC 28日「アイアン支柱」4表示・11.2位／「アイアン 支柱」1表示・11.0位・0click。
    // ナビの label と同じ「アイアン支柱」を title 先頭に置き、検索結果で比べられるよう価格帯（hex2〜hex5/uneune の price）を description に追加。
    seoTitle: "アイアン支柱｜観葉植物用 六角形の園芸支柱",
    seoDescription: "アイアン支柱（アイアンスチール製の園芸支柱）PLANTS POLE。六角形を2つ・3つ・5つ連ねた3型と、横に広がる株を整える「うねうね」の全4型。高さ約19.5〜39cm・¥770〜¥1,320。モンステラ・ポトス・アロカシアなどに。",
  },
  pla: {
    seoTitle: "3Dプリントの HEX POT・樹脂支柱",
    seoDescription: "樹脂を3Dプリントでつくる、HEX POT LEAN・HEX POT BOLD と樹脂版支柱。軽く、色を選べます。アイアンの PLANTS POLE と同じ六角形のデザインです。",
  },
  climb: {
    seoTitle: "登り棒（モス支柱）｜水苔を詰める六角形の支柱",
    seoDescription: "水苔やネコチップを詰めて、モンステラやポトスの気根を這わせて育てる六角形の登り棒（モス支柱・水苔ポール）。3つの六角形をつないで専用の六角鉢に挿すだけ。樹脂・3Dプリント製。",
  },
  hanging: {
    seoTitle: "ハンギング鉢｜S字フックで吊るす六角形の鉢",
    seoDescription: "S字フックで吊るして飾る六角形のハンギング鉢。水苔やネコチップを詰めて、ホヤ・リプサリス・ポトスの小苗など着生植物を育てられます。樹脂・3Dプリント製、ブラック／ライトグレー／ホワイトの3色。",
  },
  pot: {
    seoTitle: "HEX POT LEAN・HEX POT BOLD｜六角形のスリット鉢",
    seoDescription: "六角形スリット鉢「HEX POT LEAN」「HEX POT BOLD」。本体・外せる底部・格子・受け皿のセットです。Sサイズ（LEAN S・BOLD S）は差込口付き・受け皿共通、Mサイズは支柱の差込口なし。樹脂・3Dプリント製で、小さな蔓性植物や若い株に。",
  },
  tool: {
    seoTitle: "小鉢用の土入れスコップ・園芸道具",
    seoDescription: "小さな鉢の植え替えや寄せ植えに使う、3Dプリント製の園芸道具。ふるい穴付きのミニ土入れスコップ（直径約3cm・長さ約14cm）は、斜めカットの注ぎ口で狭いすき間にも土を入れられます。",
  },
};
export const COLLECTIONS: { key: CollectionKey; label: string; lead: string; seoTitle: string; seoDescription: string; filter: (p: Product) => boolean }[] = [
  ...MATERIALS.map((m) => ({ key: m.key as CollectionKey, label: m.label, lead: m.lead, ...COLLECTION_SEO[m.key], filter: (p: Product) => p.kind === m.key })),
  ...CATEGORIES.map((c) => ({
    key: c.key as CollectionKey, label: c.label, lead: c.lead, ...COLLECTION_SEO[c.key],
    filter: (p: Product) => p.category === c.key,
  })),
];
export const collectionByKey = (key: string) => COLLECTIONS.find((c) => c.key === key);

// 2026-10-01 営業依頼「六角鉢セット×支柱のバンドル導線」: 商品ページに「組み合わせて使う」を出す。
// 組み合わせの根拠は上の lead / scenes の記載のみ（鉢の差込口は鉄製・樹脂版どちらも可、拡張パーツは樹脂版のみ）
export const PAIRINGS: Record<string, { slug: string; note: string }[]> = {
  "hexwall-set": [{ slug: "hexwallpot", note: "空いている位置に鉢を買い足す（1個 1,100円）" }, { slug: "hexwallplate", note: "プレートを足して面を広げる（2,480円）" }],
  hexwallpot: [{ slug: "hexwall-set", note: "壁掛けプレートと鉢3個のセット（5,500円）" }, { slug: "hexwallplate", note: "鉢を掛ける壁掛けプレート（2,480円）" }],
  hexwallplate: [{ slug: "hexwallpot", note: "プレートに掛ける壁掛け六角鉢（1個 1,100円）" }, { slug: "hexwall-set", note: "プレート＋鉢3個のセット（5,500円）" }],
  // 2026-10-16 EC店長#10314 で (a) 承認: hex3・hex5 の「3つ＋5つ」は 2本セット(1,980円)が単品2点(2,200円)より
  // 220円安い。両ページともセットを先頭に出す。価格はカード側が product.price から出すので note には書かない
  // （値上げ・値下げでズレないため）。在庫数もハードコードしない＝セットが品切れになっても導線が嘘にならない。
  // 2026-10-23 EC店長#12792: その 2本セット hex-set-2pcs(162185287) を hex3・hex5 の両方から外した。
  // 理由は品切れではなく「組めない」: BASE は visible=1 のまま黒白とも在庫0、部材の hex5(117375069) は
  // 台帳が黒 -14／白 -4 の両方マイナスで棚から組成できず、発注とBASE在庫合わせも見送り済み（在庫#12793）。
  // 復活の見込みが無いあいだ、セット先頭＝全導線の一等地を在庫0に使っていた。セットが組めるようになったら戻す。
  hex3: [
    { slug: "pole3pla", note: "同じ3連の樹脂版。軽く、4色から選べます" },
    // 2026-10-10 SEO: BASEの複数点注文は「3つ＋2つ」の組み合わせが最多（9/27・10/9）。相互に導線を出す
    { slug: "hex2", note: "高さ違い（約19.5cm）を隣の小鉢に。2点で合計1,650円" },
  ],
  // 2026-10-16 SEO: hex5 は16商品で唯一 PAIRINGS が空だった（商品ページに「組み合わせて使う」が1件も出ていない）。
  // 相方の hex3 とは単品2点で2,200円になるため、同じ中身で220円安いセットへ送る（EC店長#10314）。
  // 2026-10-23 SEO(#12779 EC店長の裏取り): hex5・hex3・uneune・hex-set-2pcs は BASE のブラックが全部0で、
  // アイアンで黒が買えるのは hex2(124680568) だけ。hex5 の PAIRINGS には hex2 が1件も無く、
  // 黒で揃えたい人の行き先がこのページから消えていた。並びは変えず末尾に足すだけ（在庫数は書かない）。
  hex5: [
    { slug: "hex3", note: "高さ違い（約22cm）。小さめの鉢や子株に" },
    { slug: "uneune", note: "横に広がってしまう株のシルエットを整える曲線タイプ（約35cm）" },
    { slug: "hex2", note: "いちばん低い約19.5cm。大株の隣の小鉢に、もう1本添えるなら" },
  ],
  hex2: [
    { slug: "hex3", note: "高さ違い（約22cm）を並べて。2点で合計1,650円" },
  ],
  // 2026-10-16 SEO: うねうね(1,320円・在庫24)だけ PAIRINGS が無く、商品ページに「組み合わせて使う」が
  // 1件も出ていなかった（16商品中、導線が無いのは uneune と hex5 の2つだけ）。うねうね＝横広がりの矯正、
  // 六角形＝立ち上げ、で役割が違う。うねうね白×3つの六角形黒 は 10/10 に商品開発がセット商品として
  // 起案・EC店長GO（BASE 162058161）＝社内で裏の取れている組み合わせなので、まずこの2点を出す。
  // 価格は書かない: 同じ組み合わせのセット(162058161・2,080円)が非公開で待機しており、公開された
  // 瞬間に「2点で合計◯円」の記載が高い買い方の案内になるため。
  uneune: [
    { slug: "hex3", note: "高さ違い（約22cm）を隣の小鉢に。横に広がる株と立ち上げる株を並べて" },
    { slug: "hex2", note: "さらに低い約19.5cm。小さめの鉢の足元に動きを足す" },
  ],
  pole3pla: [
    { slug: "pole2pla", note: "同じ樹脂版の2連（約19.5cm）。小鉢に" },
    { slug: "hexpot-lean", note: "Sサイズ（LEAN S）の差し込み口に差し込めます。Mサイズに差込口はありません" },
    { slug: "hexpot-bold", note: "Sサイズ（BOLD S）の差し込み口に差し込めます。Mサイズに差込口はありません" },
  ],
  pole2pla: [
    { slug: "pole3pla", note: "同じ樹脂版の3連（約22cm）" },
    { slug: "hexpot-lean", note: "Sサイズ（LEAN S）の差し込み口に差し込めます。Mサイズに差込口はありません" },
    { slug: "hexpot-bold", note: "Sサイズ（BOLD S）の差し込み口に差し込めます。Mサイズに差込口はありません" },
  ],
  "hexpot-lean": [
    { slug: "pole2pla", note: "Sサイズの内側の差し込み口に差し込めます" },
    { slug: "pole3pla", note: "Sサイズの内側の差し込み口に差し込めます" },
    { slug: "hexpot-bold", note: "Sサイズは同じ差し込み口付き・受け皿共通。ぼってりした形のスリット鉢" },
  ],
  "hexpot-bold": [
    { slug: "pole2pla", note: "Sサイズの内側の差し込み口に差し込めます" },
    { slug: "pole3pla", note: "Sサイズの内側の差し込み口に差し込めます" },
    { slug: "hexpot-lean", note: "Sサイズは同じ差し込み口付き・受け皿共通。縦長の形のスリット鉢" },
  ],
  noboribo: [
    { slug: "scoop", note: "六角鉢への土入れに" },
    { slug: "soilstick", note: "六角鉢の植え付けに" },
  ],
  soilstick: [
    { slug: "scoop", note: "土入れはスコップ、仕上げのつつき・ならしはスティックで" },
    { slug: "hexpot-lean", note: "HEX POT LEAN への植え替えに" },
    { slug: "hexpot-bold", note: "HEX POT BOLD への植え替えに" },
  ],
  scoop: [
    { slug: "hexpot-lean", note: "HEX POT LEAN への土入れに" },
    { slug: "hexpot-bold", note: "HEX POT BOLD への土入れに" },
    { slug: "pole3pla", note: "HEX POT に合わせる樹脂版支柱（3連）" },
  ],
};
