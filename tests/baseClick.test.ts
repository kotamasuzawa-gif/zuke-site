import assert from "node:assert/strict";
import test from "node:test";
import {
  BASE_CLICK_EVENT,
  baseClickParams,
  baseClickPayload,
  isBaseShopHost,
  isPrimaryClick,
} from "../app/lib/baseClick.ts";
import { gaMeasurementId } from "../app/lib/ga.ts";

const PAGE = "https://www.zukeplants.com/guide/monstera";

test("BASE ショップのホストだけを対象にする", () => {
  assert.equal(isBaseShopHost("shop.zukeplants.com"), true);
  assert.equal(isBaseShopHost("ZUKEPLANTS.BASE.SHOP."), true);
  assert.equal(isBaseShopHost("www.zukeplants.com"), false);
  assert.equal(isBaseShopHost("thebase.com"), false);
  assert.equal(isBaseShopHost("shop.zukeplants.com.evil.example"), false);
  assert.equal(isBaseShopHost("notshop.zukeplants.com"), false);
});

test("ショップ直リンクのパラメータを抽出する", () => {
  const params = baseClickParams({
    href: "https://shop.zukeplants.com/items/117375069?utm_source=zukeplants_guide&utm_campaign=hex5",
    linkText: "  購入する \n 支柱 ",
    pagePath: "/guide/monstera",
    base: PAGE,
  });
  assert.ok(params);
  assert.equal(params.link_domain, "shop.zukeplants.com");
  assert.equal(params.link_text, "購入する 支柱");
  assert.equal(params.page_path, "/guide/monstera");
  assert.equal(params.product_slug, "hex5");
  assert.match(params.link_url, /^https:\/\/shop\.zukeplants\.com\/items\/117375069/);

  const payload = baseClickPayload(params);
  assert.equal(payload.transport_type, "beacon");
  assert.equal(payload.product_slug, "hex5");
  assert.equal(BASE_CLICK_EVENT, "base_click");
});

test("zukeplants.base.shop と大文字ホストも対象", () => {
  const params = baseClickParams({
    href: "https://ZUKEPLANTS.BASE.SHOP/items/1",
    linkText: "ストア",
    pagePath: "/",
    base: "https://www.zukeplants.com/",
  });
  assert.equal(params?.link_domain, "zukeplants.base.shop");
});

test("ガイドの /go/base 中継クリックを計測し、商品ページでは slug を付ける", () => {
  const relay = baseClickParams({
    href: "/go/base/162757270?c=guide_sec1&from=monstera",
    linkText: "上り棒セットを見る",
    pagePath: "/guide/monstera",
    base: PAGE,
  });
  assert.equal(relay?.link_domain, "www.zukeplants.com");
  assert.match(relay?.link_url ?? "", /\/go\/base\/162757270\?c=guide_sec1/);
  assert.equal(relay?.product_slug, undefined);

  const fromPdp = baseClickParams({
    href: "/go/base/130117282?from=pdp_hex3&c=altpick_pole3pla",
    linkText: "樹脂版",
    pagePath: "/collections/iron",
    base: "https://www.zukeplants.com/collections/iron",
  });
  assert.equal(fromPdp?.product_slug, "hex3");

  const onProduct = baseClickParams({
    href: "https://shop.zukeplants.com/items/117375069?utm_source=zukeplants_guide",
    linkText: "購入",
    pagePath: "/products/hex5",
    base: "https://www.zukeplants.com/products/hex5",
  });
  assert.equal(onProduct?.product_slug, "hex5");
});

test("表示中ページの utm_campaign を product_slug にする", () => {
  const params = baseClickParams({
    href: "https://shop.zukeplants.com/",
    linkText: "STORE",
    pagePath: "/guide/monstera",
    pageSearch: "?utm_campaign=Hex-Pot",
    base: PAGE,
  });
  assert.equal(params?.product_slug, "hex-pot");
});

test("リンクの utm_campaign はページの商品 slug より優先する", () => {
  const params = baseClickParams({
    href: "https://shop.zukeplants.com/items/1?utm_campaign=pole3pla",
    linkText: "購入",
    pagePath: "/products/hex5",
    base: "https://www.zukeplants.com/products/hex5",
  });
  assert.equal(params?.product_slug, "pole3pla");
});

test("アイコンリンクは aria-label を link_text にする", () => {
  const params = baseClickParams({
    href: "https://shop.zukeplants.com/?utm_source=zukeplants_guide",
    linkText: "  \n  ",
    ariaLabel: "カート",
    pagePath: "/",
    base: "https://www.zukeplants.com/",
  });
  assert.equal(params?.link_text, "カート");
  assert.equal("product_slug" in (params ?? {}), false);
});

test("ショップ以外・中継以外は計測しない", () => {
  const cases = [
    "https://www.instagram.com/zuke.plantspole/",
    "https://note.com/zuke_plantspole",
    "https://thebase.com/inquiry/zukeplants-base-shop",
    "https://evil.example/go/base/123",
    "mailto:zuke.plantspole@gmail.com",
    "/products/hex5",
    "/go/base/not-a-number",
    "#howto",
    "",
  ];
  for (const href of cases) {
    assert.equal(
      baseClickParams({ href, linkText: "x", pagePath: "/", base: PAGE }),
      null,
      href,
    );
  }
});

test("localhost 上の /go/base は同一ホストなら計測する", () => {
  const params = baseClickParams({
    href: "/go/base/117375069",
    linkText: "購入",
    pagePath: "/products/hex5",
    base: "http://localhost:3000/products/hex5",
  });
  assert.equal(params?.link_domain, "localhost");
  assert.equal(params?.product_slug, "hex5");
});

test("長い link_text と link_url は 100 文字で切る", () => {
  const params = baseClickParams({
    href: `https://shop.zukeplants.com/${"a".repeat(200)}`,
    linkText: "あ".repeat(180),
    pagePath: "/",
    base: PAGE,
  });
  assert.equal(params?.link_text.length, 100);
  assert.equal(params?.link_url.length, 100);
});

test("c が商品 slug のときだけ product_slug にする", () => {
  const iron = baseClickParams({
    href: "/go/base/124680568?from=collections_iron&c=hex2",
    linkText: "買う",
    pagePath: "/collections/iron",
    base: "https://www.zukeplants.com/collections/iron",
  });
  assert.equal(iron?.product_slug, "hex2");

  const placement = baseClickParams({
    href: "/go/base/124680568?c=guide&from=guide-tatekata",
    linkText: "見る",
    pagePath: "/guide/shichu-tatekata",
    base: "https://www.zukeplants.com/guide/shichu-tatekata",
  });
  assert.equal(placement?.product_slug, undefined);

  const section = baseClickParams({
    href: "/go/base/124680568?c=guide_sec2",
    linkText: "見る",
    pagePath: "/guide/shichu-tatekata",
    base: "https://www.zukeplants.com/guide/shichu-tatekata",
  });
  assert.equal(section?.product_slug, undefined);
});

test("slug でない utm_campaign は product_slug にしない", () => {
  const params = baseClickParams({
    href: "https://shop.zukeplants.com/?utm_campaign=guide_sec1",
    linkText: "STORE",
    pagePath: "/about",
    base: "https://www.zukeplants.com/about",
  });
  assert.equal(params?.product_slug, undefined);
  assert.equal(baseClickPayload(params!).product_slug, undefined);
});

test("左クリックと中クリックだけを計測する", () => {
  assert.equal(isPrimaryClick("click", 0), true);
  assert.equal(isPrimaryClick("click", 1), false);
  assert.equal(isPrimaryClick("click", 2), false);
  assert.equal(isPrimaryClick("auxclick", 1), true);
  assert.equal(isPrimaryClick("auxclick", 2), false);
  assert.equal(isPrimaryClick("contextmenu", 2), false);
});

test("測定IDは G- と英数字だけを受け付ける", () => {
  assert.equal(gaMeasurementId("G-ABC123XYZ"), "G-ABC123XYZ");
  assert.equal(gaMeasurementId("  G-ABC123XYZ  "), "G-ABC123XYZ");
  assert.equal(gaMeasurementId(""), null);
  assert.equal(gaMeasurementId("   "), null);
  assert.equal(gaMeasurementId(undefined), null);
  assert.equal(gaMeasurementId(null), null);
  assert.equal(gaMeasurementId("g-abc123"), null);
  assert.equal(gaMeasurementId("UA-123456"), null);
  assert.equal(gaMeasurementId("G-"), null);
  assert.equal(gaMeasurementId("G-ABC123;alert(1)"), null);
  assert.equal(gaMeasurementId("G-ABC_123"), null);
});
