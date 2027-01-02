// 2026-12-13: GA4 測定ID。未設定・空・形式違いではタグを出さない（不正な値をスクリプトへ埋め込まない）。

const MEASUREMENT_ID = /^G-[A-Z0-9]+$/;

/** `G-XXXXXXXXXX` だけを返す。前後の空白は除く。それ以外は null。 */
export function gaMeasurementId(value: string | undefined | null): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  return MEASUREMENT_ID.test(id) ? id : null;
}
// ZUKE 専用アカウント（414279188）のプロパティ「ZUKE」の公開測定ID。
export const DEFAULT_GA_MEASUREMENT_ID = "G-PWR8BP0L3F";

/** 環境変数を優先する。未設定・空のときだけ、ZUKE 本番ドメイン用の既定値を使う。 */
export function resolveGaMeasurementId(value: string | undefined | null): {
  id: string | null;
  onlyProductionHost: boolean;
} {
  if (value != null && value.trim() !== "") {
    return { id: gaMeasurementId(value), onlyProductionHost: false };
  }
  return { id: DEFAULT_GA_MEASUREMENT_ID, onlyProductionHost: true };
}
