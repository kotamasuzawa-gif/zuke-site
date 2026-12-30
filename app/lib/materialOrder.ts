export type MaterialKind = "iron" | "pla";

/** 一覧の素材見出し。画面には PETG / PLA を出さない。 */
export const MATERIAL_LIST_LABEL: Record<MaterialKind, string> = {
  iron: "アイアン",
  pla: "樹脂（カラー）",
};

const MATERIAL_LIST_ORDER: MaterialKind[] = ["iron", "pla"];

/**
 * アイアンと樹脂を交互に混ぜず、各素材の中では渡された並びを保つ。
 * 判定は既存の kind（iron / pla）。
 */
export function groupByMaterial<T extends { kind: MaterialKind }>(
  items: T[],
): { kind: MaterialKind; label: string; items: T[] }[] {
  return MATERIAL_LIST_ORDER.map((kind) => ({
    kind,
    label: MATERIAL_LIST_LABEL[kind],
    items: items.filter((p) => p.kind === kind),
  })).filter((g) => g.items.length > 0);
}

export function sortByMaterial<T extends { kind: MaterialKind }>(items: T[]): T[] {
  return groupByMaterial(items).flatMap((g) => g.items);
}
