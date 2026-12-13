// 2026-12-13: LP から BASE へのクリックを GA4 の base_click にする。
// 記事や商品ページは編集せず、文書上の <a> クリックを1本のリスナーで拾う。
// 判定とパラメータ抽出は DOM を使わないので、ここだけ単体テストする。

/** リポジトリ内の BASE ショップ本体。問い合わせ用 thebase.com は含めない。 */
export const BASE_SHOP_HOSTS = ["shop.zukeplants.com", "zukeplants.base.shop"] as const;

export const BASE_CLICK_EVENT = "base_click";

/** GA4 のイベントパラメータ値は 100 文字まで。 */
const PARAM_MAX = 100;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RELAY_PATH = /^\/go\/base\/\d+\/?$/;
const PRODUCT_PATH = /^\/products\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/;
const PDP_FROM = /^pdp_([a-z0-9]+(?:-[a-z0-9]+)*)$/;
/** `c` は商品 slug のことも、記事内CTAの位置タグ（guide / finder）のこともある。 */
const PLACEMENT_SLUGS = new Set(["guide", "finder"]);

/** /go/base を自社サイト上の中継とみなすホスト（相対URLはクリック時のページと同一ホストでも可）。 */
const SITE_HOSTS = new Set(["zukeplants.com", "www.zukeplants.com"]);

export type BaseClickParams = {
  link_url: string;
  link_domain: string;
  link_text: string;
  page_path: string;
  product_slug?: string;
};

function hostnameOf(url: URL): string {
  return url.hostname.toLowerCase().replace(/\.$/, "");
}

function clip(value: string): string {
  const flat = value.replace(/\s+/g, " ").trim();
  return flat.length <= PARAM_MAX ? flat : flat.slice(0, PARAM_MAX);
}

function slugOf(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const slug = value.trim().toLowerCase();
  if (slug.length > 64 || !SLUG.test(slug)) return undefined;
  return slug;
}

export function isBaseShopHost(hostname: string): boolean {
  return (BASE_SHOP_HOSTS as readonly string[]).includes(hostname.toLowerCase().replace(/\.$/, ""));
}

/** http(s) の URL だけ返す。相対URLは base（ブラウザでは location.href）で解決する。 */
export function resolveHttpUrl(href: string, base?: string): URL | null {
  const raw = href.trim();
  if (!raw || raw.startsWith("#")) return null;
  try {
    const url = base ? new URL(raw, base) : new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url;
  } catch {
    return null;
  }
}

function isOwnBaseRelay(url: URL, base?: string): boolean {
  if (!RELAY_PATH.test(url.pathname)) return false;
  const host = hostnameOf(url);
  if (SITE_HOSTS.has(host)) return true;
  if (!base) return false;
  try {
    return host === hostnameOf(new URL(base));
  } catch {
    return false;
  }
}

function pageCampaignSlug(pagePath: string, pageSearch: string): string | undefined {
  const path = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  const search = pageSearch ? (pageSearch.startsWith("?") ? pageSearch : `?${pageSearch}`) : "";
  try {
    return slugOf(new URL(`https://www.zukeplants.com${path}${search}`).searchParams.get("utm_campaign"));
  } catch {
    return undefined;
  }
}

/**
 * 取れたときだけ product_slug を付ける。
 * 1. リンクの utm_campaign
 * 2. 表示中ページの utm_campaign
 * 3. 表示中ページが /products/<slug> の slug
 * 4. /go/base リンクの from=pdp_<slug>
 * 5. クエリ c が商品 slug のとき（guide / finder のような位置タグは除く）
 */
function productSlug(link: URL, pagePath: string, pageSearch: string): string | undefined {
  const fromLink = slugOf(link.searchParams.get("utm_campaign"));
  if (fromLink) return fromLink;

  const fromPage = pageCampaignSlug(pagePath, pageSearch);
  if (fromPage) return fromPage;

  const onProduct = pagePath.match(PRODUCT_PATH);
  if (onProduct?.[1]) return onProduct[1];

  if (RELAY_PATH.test(link.pathname)) {
    const fromPdp = link.searchParams.get("from")?.match(PDP_FROM);
    if (fromPdp?.[1]) return fromPdp[1];
  }

  const content = slugOf(link.searchParams.get("c"));
  if (content && !PLACEMENT_SLUGS.has(content)) return content;
  return undefined;
}

export function baseClickParams(input: {
  href: string;
  linkText?: string | null;
  ariaLabel?: string | null;
  pagePath: string;
  pageSearch?: string;
  base?: string;
}): BaseClickParams | null {
  const url = resolveHttpUrl(input.href, input.base);
  if (!url) return null;
  if (!isBaseShopHost(hostnameOf(url)) && !isOwnBaseRelay(url, input.base)) return null;

  const visible = (input.linkText ?? "").replace(/\s+/g, " ").trim();
  const label = visible || (input.ariaLabel ?? "").replace(/\s+/g, " ").trim();
  const pagePath = input.pagePath.trim() || "/";

  const params: BaseClickParams = {
    link_url: clip(url.href),
    link_domain: clip(hostnameOf(url)),
    link_text: clip(label),
    page_path: clip(pagePath),
  };
  const slug = productSlug(url, pagePath, input.pageSearch ?? "");
  if (slug) params.product_slug = slug;
  return params;
}

/** gtag に渡すオブジェクト。product_slug が無いときはキー自体を付けない。 */
export function baseClickPayload(params: BaseClickParams): Record<string, string> {
  const payload: Record<string, string> = {
    link_url: params.link_url,
    link_domain: params.link_domain,
    link_text: params.link_text,
    page_path: params.page_path,
    transport_type: "beacon",
  };
  if (params.product_slug) payload.product_slug = params.product_slug;
  return payload;
}

/** 左クリックと中クリック（新しいタブ）だけ。右クリックは計測しない。 */
export function isPrimaryClick(type: string, button: number): boolean {
  if (type === "click") return button === 0;
  if (type === "auxclick") return button === 1;
  return false;
}
