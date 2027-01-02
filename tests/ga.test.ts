import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_GA_MEASUREMENT_ID, resolveGaMeasurementId } from "../app/lib/ga.ts";

test("測定IDが未設定なら本番ドメイン用の ZUKE 既定IDを使う", () => {
  for (const value of [undefined, null, "", "   "]) {
    assert.deepEqual(resolveGaMeasurementId(value), {
      id: "G-PWR8BP0L3F",
      onlyProductionHost: true,
    });
  }
  assert.equal(DEFAULT_GA_MEASUREMENT_ID, "G-PWR8BP0L3F");
});

test("環境変数を優先し、不正な値ではタグを出さない", () => {
  assert.deepEqual(resolveGaMeasurementId(" G-ABC123XYZ "), {
    id: "G-ABC123XYZ",
    onlyProductionHost: false,
  });
  for (const value of ["UA-123456", "G-ABC123;alert(1)"]) {
    assert.deepEqual(resolveGaMeasurementId(value), { id: null, onlyProductionHost: false });
  }
});
