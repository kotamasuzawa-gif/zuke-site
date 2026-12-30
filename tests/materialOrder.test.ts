import assert from "node:assert/strict";
import test from "node:test";
import { MATERIAL_LIST_LABEL, groupByMaterial, sortByMaterial } from "../app/lib/materialOrder.ts";

const poles = [
  { slug: "hex5", kind: "iron" as const },
  { slug: "hex3", kind: "iron" as const },
  { slug: "hex2", kind: "iron" as const },
  { slug: "uneune", kind: "iron" as const },
  { slug: "pole3pla", kind: "pla" as const },
  { slug: "pole2pla", kind: "pla" as const },
];

const featured = [
  { slug: "noboribo", kind: "pla" as const },
  { slug: "hex3", kind: "iron" as const },
  { slug: "hex2", kind: "iron" as const },
  { slug: "hexpot-lean", kind: "pla" as const },
  { slug: "hexpot-lean-pole2", kind: "pla" as const },
  { slug: "uneune", kind: "iron" as const },
  { slug: "hexhanging", kind: "pla" as const },
  { slug: "pole3pla", kind: "pla" as const },
  { slug: "scoop", kind: "pla" as const },
];

test("素材見出しはアイアンと樹脂（カラー）で、PETG / PLA を出さない", () => {
  assert.equal(MATERIAL_LIST_LABEL.iron, "アイアン");
  assert.equal(MATERIAL_LIST_LABEL.pla, "樹脂（カラー）");
  assert.equal(Object.values(MATERIAL_LIST_LABEL).some((label) => /PETG|PLA/i.test(label)), false);
});

test("支柱はアイアン4点が先、樹脂版2点が後。各素材の中の並びは元のまま", () => {
  const groups = groupByMaterial(poles);
  assert.deepEqual(groups.map((g) => g.label), ["アイアン", "樹脂（カラー）"]);
  assert.deepEqual(groups[0].items.map((p) => p.slug), ["hex5", "hex3", "hex2", "uneune"]);
  assert.deepEqual(groups[1].items.map((p) => p.slug), ["pole3pla", "pole2pla"]);
});

test("ホームのおすすめはアイアンと樹脂を交互に混ぜない", () => {
  const grouped = sortByMaterial(featured);
  assert.deepEqual(grouped.map((p) => p.slug), [
    "hex3",
    "hex2",
    "uneune",
    "noboribo",
    "hexpot-lean",
    "hexpot-lean-pole2",
    "hexhanging",
    "pole3pla",
    "scoop",
  ]);
  const kinds = grouped.map((p) => p.kind);
  const firstPla = kinds.indexOf("pla");
  assert.ok(firstPla > 0);
  assert.equal(kinds.slice(0, firstPla).every((k) => k === "iron"), true);
  assert.equal(kinds.slice(firstPla).every((k) => k === "pla"), true);
});
