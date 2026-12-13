// 2026-12-13: GA4 測定ID。未設定・空・形式違いではタグを出さない（不正な値をスクリプトへ埋め込まない）。

const MEASUREMENT_ID = /^G-[A-Z0-9]+$/;

/** `G-XXXXXXXXXX` だけを返す。前後の空白は除く。それ以外は null。 */
export function gaMeasurementId(value: string | undefined | null): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  return MEASUREMENT_ID.test(id) ? id : null;
}
